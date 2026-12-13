import { createContext, useContext } from "react";

export const asset = (p) => `${process.env.PUBLIC_URL || ""}/assets/${p}`;
export const RSVP_WHATSAPP = process.env.REACT_APP_RSVP_WHATSAPP || "";
export const API = process.env.REACT_APP_BACKEND_URL ? `${process.env.REACT_APP_BACKEND_URL}/api` : null;
export const MUHURTHAM = new Date("2027-01-24T09:00:00+05:30");
export const VENUE_QUERY = "M.R.K. A/C Function Hall, Radio Park, Hospet Road, Ballari, Karnataka";
export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(VENUE_QUERY)}&output=embed`;
export const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(VENUE_QUERY)}`;
export const PHONES = ["88613 12616", "63664 56516"];

export const calendarLink = (title, start, end) =>
  `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start}/${end}&location=${encodeURIComponent(VENUE_QUERY)}`;

export const EVENT_TIMES = {
  haldi: { start: "20270123T013000Z", end: "20270123T043000Z" }, // 7 AM - 10 AM IST
  reception: { start: "20270123T133000Z", end: "20270123T170000Z" },
  muhurtham: { start: "20270124T033000Z", end: "20270124T041500Z" },
};

export const LangContext = createContext({ lang: "en", t: {} });
export const useLang = () => useContext(LangContext);
