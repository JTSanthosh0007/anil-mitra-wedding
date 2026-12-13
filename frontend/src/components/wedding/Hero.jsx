import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Mandala, GoldDivider } from "./Ornaments";
import { useLang, asset } from "@/lib/wedding";

const ease = [0.22, 1, 0.36, 1];

const Line = ({ children, delay, show, className = "" }) => (
  <span className="block overflow-hidden px-[0.5em] py-[0.15em]">
    <motion.span
      className={`block ${className}`}
      initial={{ y: "110%", rotate: 3 }}
      animate={show ? { y: "0%", rotate: 0 } : { y: "110%", rotate: 3 }}
      transition={{ duration: 1.3, delay, ease }}
    >
      {children}
    </motion.span>
  </span>
);

const Garland = () => (
  <div
    className="sway pointer-events-none absolute inset-x-0 top-0 z-20 h-24 sm:h-32 lg:h-36"
    style={{ backgroundImage: `url(${asset("garland.webp")})`, backgroundRepeat: "repeat-x", backgroundSize: "auto 100%", backgroundPosition: "center top" }}
  />
);

export const Hero = ({ show }) => {
  const { t, lang } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const gopuramY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 80, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 80, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const kn = lang === "kn";
  const d = (n) => (show ? n : 0);

  return (
    <section ref={ref} onMouseMove={onMove} data-testid="hero-section" className="paper-grain relative flex min-h-[100svh] flex-col items-center overflow-hidden bg-[#FDF8EF] pb-[34vh] pt-32 sm:pt-40" style={{ perspective: "1200px" }}>
      <Garland />
      <Mandala className="spin-slow pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] opacity-[0.18]" />
      <Mandala className="spin-slow pointer-events-none absolute -left-48 top-1/3 h-[420px] w-[420px] opacity-[0.12]" />
      <motion.div style={{ y: textY, rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative z-10 flex flex-col items-center px-5 text-center">
        <motion.img
          src={asset("ganesha.webp")} alt="Lord Ganesha"
          initial={{ opacity: 0, scale: 0.7 }} animate={show ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1.2, delay: d(0.1), ease }}
          style={{ translateZ: 60 }}
          className="h-24 w-24 object-contain drop-shadow-[0_12px_20px_rgba(154,110,18,0.25)] sm:h-32 sm:w-32"
        />
        <motion.p initial={{ opacity: 0 }} animate={show ? { opacity: 1 } : {}} transition={{ delay: d(0.5), duration: 1 }} className="font-body mt-2 text-base italic text-[#9A6E12]">{t.ganesha}</motion.p>
        <Line show={show} delay={d(0.6)} className="font-label mt-5 text-xs uppercase tracking-[0.35em] text-[#6B5646] sm:text-sm">{t.family}</Line>
        <Line show={show} delay={d(0.75)} className={`font-display font-bold text-[#80182A] ${kn ? "text-xl sm:text-3xl" : "text-2xl tracking-[0.12em] sm:text-4xl"}`}>{t.weddingInvitation}</Line>
        <GoldDivider className="my-4" />
        <h1 data-testid="hero-couple-names" className="flex flex-col items-center overflow-visible py-4">
          <Line show={show} delay={d(0.95)} className={`font-script leading-[1.3] text-[#80182A] ${kn ? "text-5xl sm:text-6xl lg:text-7xl" : "text-7xl sm:text-8xl lg:text-[9rem]"}`}>{t.groomShort}</Line>
          <Line show={show} delay={d(1.15)} className="font-label text-sm uppercase tracking-[0.5em] text-[#C59B27]">{t.weds}</Line>
          <Line show={show} delay={d(1.3)} className={`font-script leading-[1.3] text-[#80182A] ${kn ? "text-5xl sm:text-6xl lg:text-7xl" : "text-7xl sm:text-8xl lg:text-[9rem]"}`}>{t.brideShort}</Line>
        </h1>
        <Line show={show} delay={d(1.55)} className="font-display mt-6 text-sm font-bold tracking-[0.2em] sm:text-lg"><span className="gold-text" data-testid="hero-date">{t.heroDate}</span></Line>
        <Line show={show} delay={d(1.7)} className="font-body mt-1 text-lg italic text-[#6B5646]">{t.heroPlace}</Line>
      </motion.div>
      <motion.div style={{ y: gopuramY }} className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[42vh] sm:h-[48vh]">
        <img src={asset("gopuram.webp")} alt="Temple gopuram" className="h-full w-full object-cover object-[50%_35%]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDF8EF] via-[#FDF8EF]/10 to-transparent" />
      </motion.div>
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.2 }} className="absolute bottom-6 z-10 flex flex-col items-center text-[#FDF8EF]">
        <span className="font-label text-xs uppercase tracking-[0.3em] drop-shadow">{t.scroll}</span>
        <ChevronDown className="h-5 w-5" />
      </motion.div>
    </section>
  );
};
