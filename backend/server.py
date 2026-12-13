import asyncio
from contextlib import suppress
from fastapi import FastAPI, APIRouter, Header, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import DESCENDING, IndexModel
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, BeforeValidator
from typing import Annotated, Literal, Optional, List
from bson import ObjectId
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]

INDEXES: dict[str, list[IndexModel]] = {
    "rsvps": [IndexModel([("created_at", DESCENDING)], name="created_at_desc")],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


PyObjectId = Annotated[str, BeforeValidator(lambda v: str(v) if isinstance(v, ObjectId) else v)]


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True)
    id: Optional[PyObjectId] = Field(default=None, alias="_id")

    def to_mongo(self) -> dict:
        return self.model_dump(by_alias=True, exclude={"id"})

    @classmethod
    def from_mongo(cls, doc: dict):
        return cls(**doc)


class RsvpIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    attending: Literal["yes", "no"]
    guests: int = Field(default=1, ge=0, le=30)
    message: str = Field(default="", max_length=1000)
    lang: Literal["en", "kn"] = "en"


class Rsvp(BaseDocument):
    name: str
    attending: str
    guests: int
    message: str = ""
    lang: str = "en"
    created_at: str


app = FastAPI()
api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def root():
    return {"message": "Anil weds Mitra"}


@api_router.post("/rsvp")
async def create_rsvp(payload: RsvpIn):
    rsvp = Rsvp(**payload.model_dump(), created_at=datetime.now(timezone.utc).isoformat())
    rsvp.name = rsvp.name.strip()
    if rsvp.attending == "no":
        rsvp.guests = 0
    result = await db.rsvps.insert_one(rsvp.to_mongo())
    rsvp.id = str(result.inserted_id)
    return rsvp.model_dump()


@api_router.get("/rsvp")
async def list_rsvps(x_admin_key: str = Header(default="")):
    if x_admin_key != os.environ['RSVP_ADMIN_KEY']:
        raise HTTPException(status_code=401, detail="Invalid key")
    docs = await db.rsvps.find().sort("created_at", -1).to_list(2000)
    items: List[dict] = [Rsvp.from_mongo(d).model_dump() for d in docs]
    coming = [i for i in items if i["attending"] == "yes"]
    return {"items": items, "total_replies": len(items), "attending": len(coming), "guests": sum(i["guests"] for i in coming)}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
