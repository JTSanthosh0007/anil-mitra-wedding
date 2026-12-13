import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./Ornaments";
import { SectionTitle } from "./SectionTitle";
import { useLang, asset } from "@/lib/wedding";

const Person = ({ p, initial, relAfter, testId, align }) => (
  <Reveal className={`text-center ${align}`} data-testid={testId}>
    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#C59B27] bg-[#FDF8EF] shadow-[0_0_0_6px_#FAF1E2,0_0_0_7px_rgba(197,155,39,0.4)] lg:mx-0 lg:inline-flex">
      <span className="font-display text-3xl font-bold text-[#80182A]">{initial}</span>
    </div>
    <p className="font-label mt-6 text-sm tracking-[0.2em] text-[#9A6E12]">{p.title}</p>
    <h3 className="font-display mt-1 text-3xl font-bold text-[#80182A] sm:text-4xl">{p.name}</h3>
    <p className="font-body mt-1 text-lg italic text-[#6B5646]">{p.quals}</p>
    <div className="mx-auto my-5 h-px w-16 bg-[#C59B27] lg:mx-0 lg:inline-block" />
    {!relAfter && <p className="font-label text-xs uppercase tracking-[0.3em] text-[#9A6E12]">{p.rel}</p>}
    <p className="font-body mt-1 text-lg text-[#3D2B1F] sm:text-xl">{p.parents}</p>
    {relAfter && <p className="font-label mt-1 text-sm text-[#9A6E12]">{p.rel}</p>}
    <p className="font-body mt-2 text-base italic text-[#6B5646]">{p.addr}</p>
  </Reveal>
);

export const Couple = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section ref={ref} className="relative overflow-hidden bg-[#FDF8EF] px-5 py-24 sm:py-32" data-testid="couple-section">
      <SectionTitle kicker={t.coupleKicker} title={t.coupleTitle} testId="couple-title" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_auto_1fr] lg:gap-10">
        <Person p={t.groom} initial="A" relAfter={t.relAfter} testId="groom-card" align="order-2 lg:order-1 lg:text-right [&_.lg\:inline-flex]:lg:ml-auto" />
        <Reveal className="relative order-1 mx-auto lg:order-2">
          <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(226,184,74,0.45),transparent_65%)] blur-2xl" />
          <div className="relative h-[440px] w-[300px] overflow-hidden rounded-t-full border-[3px] border-[#C59B27] bg-[#FAF1E2] p-2 sm:h-[520px] sm:w-[360px]">
            <div className="h-full w-full overflow-hidden rounded-t-full bg-[radial-gradient(ellipse_at_50%_30%,#FFF6E0,#F3DFC0)]">
              <motion.img style={{ y: imgY }} src={asset("couple.webp")} alt="Illustrated bride and groom" className="h-[112%] w-full object-contain object-bottom" />
            </div>
          </div>
        </Reveal>
        <Person p={t.bride} initial="M" relAfter={t.relAfter} testId="bride-card" align="order-3 lg:text-left" />
      </div>
      <Reveal className="mt-20 flex justify-center">
        <img src={asset("elephants.webp")} alt="" className="w-64 opacity-90 sm:w-80" />
      </Reveal>
    </section>
  );
};
