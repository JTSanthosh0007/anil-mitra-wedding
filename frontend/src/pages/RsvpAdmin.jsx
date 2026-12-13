import { useState } from "react";
import axios from "axios";
import { API } from "@/lib/wedding";

export default function RsvpAdmin() {
  const [key, setKey] = useState("");
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");
  const load = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await axios.get(`${API}/rsvp`, { headers: { "X-Admin-Key": key } });
      setData(res.data);
    } catch {
      setErr("Wrong key or server unavailable.");
    }
  };
  const items = Array.isArray(data?.items) ? data.items : [];
  return (
    <div className="min-h-screen bg-[#FDF8EF] px-5 py-16 text-[#3D2B1F]">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-script text-5xl text-[#80182A]">RSVP Replies</h1>
        <form onSubmit={load} className="mt-6 flex gap-3">
          <input type="password" value={key} onChange={(e) => setKey(e.target.value)} placeholder="Family key" data-testid="admin-key-input" className="font-body flex-1 border-b border-[#C59B27] bg-transparent py-2 text-lg outline-none" />
          <button data-testid="admin-load-button" className="font-label rounded-full bg-[#80182A] px-6 py-2 text-sm uppercase tracking-widest text-[#FDF8EF]">View</button>
        </form>
        {err && <p className="mt-4 text-[#80182A]" data-testid="admin-error">{err}</p>}
        {data && (
          <div className="mt-10" data-testid="admin-results">
            <p className="font-display text-lg">Replies: {data?.total_replies ?? 0} · Attending: {data?.attending ?? 0} · Guests: {data?.guests ?? 0}</p>
            <ul className="mt-6 divide-y divide-[#C59B27]/40">
              {items.map((r) => (
                <li key={r.id} className="font-body py-4 text-lg">
                  <b>{r.name}</b> — {r.attending === "yes" ? `Coming (${r.guests})` : "Not coming"}
                  {r.message && <p className="italic text-[#6B5646]">“{r.message}”</p>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
