import { motion } from "framer-motion";
import { Music2, VolumeX } from "lucide-react";

export const Controls = ({ lang, setLang, playing, toggleMusic }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.6 }}
    className="fixed bottom-4 right-4 z-[60] flex items-center gap-2 rounded-full border border-[#E2B84A]/60 bg-[#FDF8EF]/85 p-1.5 shadow-[0_10px_30px_rgba(74,11,23,0.25)] backdrop-blur-md"
  >
    <div className="flex rounded-full bg-[#FAF1E2]" data-testid="language-toggle">
      {[["en", "EN"], ["kn", "ಕನ್ನಡ"], ["te", "తెలుగు"]].map(([v, l]) => (
        <button key={v} onClick={() => setLang(v)} data-testid={`lang-${v}-button`}
          className={`rounded-full px-3 py-1.5 text-xs transition-colors duration-300 ${lang === v ? "bg-[#80182A] text-[#FDF8EF]" : "text-[#3D2B1F] hover:text-[#80182A]"}`}
          style={{ fontFamily: v === "kn" ? "'Noto Serif Kannada', serif" : v === "te" ? "'Noto Serif Telugu', serif" : "'Marcellus', serif" }}>
          {l}
        </button>
      ))}
    </div>
    <button onClick={toggleMusic} data-testid="music-toggle-button" aria-label={playing ? "Pause music" : "Play music"}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#80182A] text-[#E9C766] transition-transform duration-300 hover:scale-105">
      {playing ? <span className="eq flex h-4 items-end"><span /><span /><span /><span /></span> : <span className="relative"><Music2 className="h-4 w-4" /><VolumeX className="sr-only" /></span>}
    </button>
  </motion.div>
);
