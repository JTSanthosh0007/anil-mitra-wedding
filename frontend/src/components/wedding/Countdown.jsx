import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mandala } from "./Ornaments";
import { SectionTitle } from "./SectionTitle";
import { useLang, MUHURTHAM } from "@/lib/wedding";

const diff = () => {
  const ms = Math.max(0, MUHURTHAM.getTime() - Date.now());
  return [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60];
};

export const Countdown = () => {
  const { t } = useLang();
  const [v, setV] = useState(diff);
  useEffect(() => {
    const id = setInterval(() => setV(diff()), 1000);
    return () => clearInterval(id);
  }, []);
  const done = v.every((n) => n === 0);
  return (
    <section className="relative overflow-hidden bg-[#4A0B17] px-5 py-24 sm:py-32" data-testid="countdown-section">
      <Mandala className="spin-slow pointer-events-none absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-[0.12]" color="#E2B84A" />
      <SectionTitle kicker={t.countdownSub} title={t.countdownTitle} light testId="countdown-title" />
      {done ? (
        <p className="font-script text-center text-5xl text-[#F4E3B5]">{t.married}</p>
      ) : (
        <div className="relative mx-auto grid max-w-3xl grid-cols-4 gap-2 sm:gap-6">
          {v.map((n, i) => (
            <div key={i} className="flex flex-col items-center border border-[#E2B84A]/40 bg-[#80182A]/40 px-1 py-5 backdrop-blur-sm sm:py-8" data-testid={`countdown-${["days", "hours", "minutes", "seconds"][i]}`}>
              <div className="h-12 overflow-hidden sm:h-20">
                <motion.span key={n} initial={{ y: "-100%" }} animate={{ y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="font-display block text-4xl font-bold leading-[3rem] text-[#F4E3B5] sm:text-6xl sm:leading-[5rem]">
                  {String(n).padStart(2, "0")}
                </motion.span>
              </div>
              <span className="font-label mt-2 text-[11px] uppercase tracking-[0.15em] text-[#E9C766] sm:text-sm sm:tracking-[0.25em]">{t.units[i]}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
