import { motion } from "framer-motion";
import { CalendarPlus, MapPin, Clock } from "lucide-react";
import { SectionTitle } from "./SectionTitle";
import { useLang, MAP_DIRECTIONS, calendarLink, EVENT_TIMES } from "@/lib/wedding";

const EventCard = ({ e, i, t, kn }) => (
  <motion.article
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -6 }}
    data-testid={`event-card-${e.key}`}
    className={`group relative flex flex-col overflow-hidden border border-[#C59B27]/50 p-8 sm:p-10 ${i === 1 ? "bg-[#80182A] text-[#FDF8EF]" : "bg-[#FDF8EF] text-[#3D2B1F]"}`}
  >
    <div className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 bg-[#C59B27] transition-[width] duration-500 group-hover:w-40" />
    <div className="flex items-end gap-5">
      <span className={`font-display text-7xl font-black leading-none sm:text-8xl ${i === 1 ? "text-[#E9C766]" : "text-[#80182A]"}`}>{e.date}</span>
      <div className="pb-2">
        <p className="font-label text-sm uppercase tracking-[0.25em] opacity-80">{e.day}</p>
        <p className="font-body text-xl">{e.month}</p>
      </div>
    </div>
    <h3 className={`font-script mt-6 ${kn ? "text-3xl" : "text-5xl"} ${i === 1 ? "text-[#F4E3B5]" : "text-[#80182A]"}`}>{e.name}</h3>
    <p className="font-body mt-3 flex items-center gap-2 text-xl"><Clock className="h-4 w-4 text-[#C59B27]" />{e.time}</p>
    <p className="font-body mt-1 text-lg italic opacity-85">{e.note}</p>
    <p className="font-body mt-3 flex items-start gap-2 text-base opacity-85"><MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C59B27]" />{t.venueName}, {t.venueAddr}</p>
    <div className="mt-8 flex flex-wrap gap-3">
      <a href={MAP_DIRECTIONS} target="_blank" rel="noreferrer" data-testid={`event-directions-${e.key}`} className="font-label rounded-full border border-[#C59B27] px-5 py-2 text-xs uppercase tracking-[0.18em] transition-colors duration-300 hover:bg-[#C59B27] hover:text-[#4A0B17]">{t.directions}</a>
      <a href={calendarLink(`${e.name} · Anil & Mitra`, EVENT_TIMES[e.key].start, EVENT_TIMES[e.key].end)} target="_blank" rel="noreferrer" data-testid={`event-calendar-${e.key}`} className="font-label inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs uppercase tracking-[0.18em] underline-offset-4 hover:underline"><CalendarPlus className="h-4 w-4" />{t.addCal}</a>
    </div>
  </motion.article>
);

export const Events = () => {
  const { t, lang } = useLang();
  return (
    <section className="paper-grain relative bg-[#FAF1E2] px-5 py-24 sm:py-32" data-testid="events-section">
      <SectionTitle kicker={t.eventsKicker} title={t.eventsTitle} testId="events-title" />
      <div className="relative z-10 mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        {t.events.map((e, i) => <EventCard key={e.key} e={e} i={i} t={t} kn={lang === "kn"} />)}
      </div>
    </section>
  );
};
