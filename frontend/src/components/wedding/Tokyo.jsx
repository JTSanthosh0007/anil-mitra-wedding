import { motion } from "framer-motion";
import { PawPrint } from "lucide-react";
import { Reveal } from "./Ornaments";
import { useLang } from "@/lib/wedding";

export const Tokyo = () => {
  const { t, lang } = useLang();
  return (
    <section className="bg-[#FDF8EF] px-5 py-20" data-testid="tokyo-section">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-full border border-dashed border-[#C59B27] px-8 py-8 text-center sm:flex-row sm:text-left">
        <motion.div whileHover={{ rotate: -12, scale: 1.1 }} className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#80182A] text-[#E9C766]">
          <PawPrint className="h-9 w-9" />
        </motion.div>
        <div>
          <p className="font-label text-xs uppercase tracking-[0.25em] text-[#9A6E12]">{t.tokyoKicker}</p>
          <p className={`mt-2 text-[#80182A] ${lang === "kn" ? "font-kn text-xl font-semibold" : "font-script text-3xl sm:text-4xl"}`} data-testid="tokyo-quote">“{t.tokyoQuote}”</p>
          <p className="font-display mt-1 text-base font-bold text-[#3D2B1F]">— {t.tokyoName} <PawPrint className="inline h-4 w-4 text-[#C59B27]" /></p>
        </div>
      </Reveal>
    </section>
  );
};
