import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mandala, GoldDivider } from "./Ornaments";
import { useLang, asset } from "@/lib/wedding";

const ease = [0.7, 0, 0.2, 1];

const Door = ({ side, open }) => (
  <motion.div
    className="absolute top-0 h-full w-1/2 overflow-hidden bg-[#80182A]"
    style={{ [side]: 0, transformOrigin: side === "left" ? "left center" : "right center", backfaceVisibility: "hidden" }}
    animate={{ rotateY: open ? (side === "left" ? -105 : 105) : 0 }}
    transition={{ duration: 1.8, ease }}
  >
    <div className="absolute inset-3 border border-[#E2B84A]/50 sm:inset-5" />
    <div className="absolute inset-5 border border-[#E2B84A]/25 sm:inset-8" />
    <Mandala
      className={`absolute top-1/2 h-[120vmin] w-[120vmin] -translate-y-1/2 opacity-30 ${side === "left" ? "-right-[60vmin]" : "-left-[60vmin]"}`}
      color="#E2B84A"
    />
    <div className={`absolute top-0 h-full w-2 bg-gradient-to-b from-[#E2B84A] via-[#9A6E12] to-[#E2B84A] ${side === "left" ? "right-0" : "left-0"}`} />
  </motion.div>
);

export const Gate = ({ guest, onOpen, onDone }) => {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const handle = () => {
    if (open) return;
    setOpen(true);
    onOpen();
    setTimeout(onDone, 1900);
  };
  return (
    <div className="fixed inset-0 z-50" style={{ perspective: "2200px" }} data-testid="opening-gate">
      <Door side="left" open={open} />
      <Door side="right" open={open} />
      <AnimatePresence>
        {!open && (
          <motion.div
            key="gate-card"
            className="absolute inset-0 flex items-center justify-center px-5"
            exit={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-md rounded-t-full border border-[#E2B84A]/70 bg-[#FDF8EF] px-6 pb-10 pt-16 text-center shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:px-10"
            >
              <img src={asset("ganesha.webp")} alt="Lord Ganesha" className="mx-auto h-24 w-24 object-contain sm:h-28 sm:w-28" />
              <p className="font-body mt-2 text-sm italic text-[#9A6E12]">{t.ganesha}</p>
              <GoldDivider className="mx-auto mt-3" />
              <p className="font-label mt-5 text-xs uppercase tracking-[0.25em] text-[#6B5646]">{t.invitedTo}</p>
              <h1 className={`font-script mt-2 text-[#80182A] ${lang === "kn" ? "text-3xl" : "text-5xl sm:text-6xl"}`} data-testid="gate-couple-names">
                {t.groomShort} <span className="text-[#C59B27]">&amp;</span> {t.brideShort}
              </h1>
              <p className="font-body mt-5 text-xl text-[#3D2B1F]" data-testid="gate-guest-name">
                {t.dear(guest || t.defaultGuest)}
              </p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={handle}
                data-testid="open-invitation-button"
                className="font-label mt-7 rounded-full bg-[#80182A] px-8 py-3 text-sm uppercase tracking-[0.2em] text-[#FDF8EF] shadow-[0_10px_30px_rgba(128,24,42,0.35)] ring-1 ring-[#E2B84A]/60 transition-colors duration-300 hover:bg-[#4A0B17]"
              >
                {t.open}
              </motion.button>
              <p className="font-body mt-4 text-sm italic text-[#6B5646]">{t.tap}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
