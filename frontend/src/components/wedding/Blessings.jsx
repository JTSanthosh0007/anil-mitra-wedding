import { Corner, GoldDivider, Reveal } from "./Ornaments";
import { useLang } from "@/lib/wedding";

export const Blessings = () => {
  const { t, lang } = useLang();
  return (
    <section className="paper-grain relative bg-[#FAF1E2] px-5 py-24 sm:py-32" data-testid="blessings-section">
      <Reveal className="relative mx-auto max-w-3xl border border-[#C59B27]/50 bg-[#FDF8EF] px-6 py-14 text-center shadow-[0_30px_60px_-30px_rgba(74,11,23,0.35)] sm:px-14">
        <Corner className="absolute left-2 top-2" />
        <Corner className="absolute right-2 top-2 rotate-90" />
        <Corner className="absolute bottom-2 left-2 -rotate-90" />
        <Corner className="absolute bottom-2 right-2 rotate-180" />
        <div className="font-display flex justify-between gap-2 text-xs font-bold tracking-[0.15em] text-[#9A6E12] sm:text-sm">
          {t.trio.map((w) => <span key={w}>{w}</span>)}
        </div>
        <div className="font-body mt-6 space-y-1 text-base text-[#6B5646] sm:text-lg">
          {t.deities.map((d) => <p key={d}>॥ {d} ॥</p>)}
        </div>
        <div className="mt-6 space-y-1 text-[#80182A]" style={{ fontFamily: lang === "kn" ? "'Noto Serif Kannada', serif" : undefined }}>
          {t.shloka.map((s) => <p key={s} className="font-body text-base italic sm:text-lg">{s}</p>)}
        </div>
        <GoldDivider className="mx-auto my-8" />
        <p className="font-body text-sm italic text-[#6B5646] sm:text-base">{t.panchanga}</p>
        <p className="font-label mt-6 text-xs uppercase tracking-[0.3em] text-[#9A6E12]">{t.blessingsLabel}</p>
        <p className="font-display mt-2 text-lg font-bold text-[#80182A] sm:text-2xl" data-testid="blessings-elders">{t.blessings}</p>
        <p className={`font-body mx-auto mt-8 max-w-xl text-[#3D2B1F] ${lang === "kn" ? "text-lg leading-loose" : "text-xl italic leading-relaxed sm:text-2xl"}`}>{t.solicit}</p>
        <p className="font-body mx-auto mt-6 max-w-md text-base italic text-[#6B5646]">{t.heart}</p>
      </Reveal>
    </section>
  );
};
