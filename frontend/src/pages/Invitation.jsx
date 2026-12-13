import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Lenis from "lenis";
import { content } from "@/lib/content";
import { LangContext, asset } from "@/lib/wedding";
import { Gate } from "@/components/wedding/Gate";
import { Hero } from "@/components/wedding/Hero";
import { Marquee } from "@/components/wedding/Marquee";
import { Blessings } from "@/components/wedding/Blessings";
import { Couple } from "@/components/wedding/Couple";
import { Events } from "@/components/wedding/Events";
import { Countdown } from "@/components/wedding/Countdown";
import { Tokyo } from "@/components/wedding/Tokyo";
import { Venue } from "@/components/wedding/Venue";
import { Rsvp } from "@/components/wedding/Rsvp";
import { Footer } from "@/components/wedding/Footer";
import { Controls } from "@/components/wedding/Controls";

export default function Invitation() {
  const [params] = useSearchParams();
  const guest = (params.get("to") || "").trim().slice(0, 60);
  const [lang, setLang] = useState("en");
  const [revealed, setRevealed] = useState(false);
  const [gateGone, setGateGone] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);
  const lenis = useRef(null);
  const ctx = useMemo(() => ({ lang, t: content[lang] }), [lang]);

  useEffect(() => {
    const l = new Lenis({ lerp: 0.085, smoothWheel: true });
    lenis.current = l;
    let id;
    const raf = (time) => { l.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = gateGone ? "" : "hidden";
    if (gateGone) lenis.current?.start(); else lenis.current?.stop();
    return () => { document.body.style.overflow = ""; };
  }, [gateGone]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "kn" ? "ಅನಿಲ್ ಮತ್ತು ಮಿತ್ರ · ವಿವಾಹ ಆಹ್ವಾನ" : "Anil & Mitra · Wedding Invitation";
  }, [lang]);

  const play = () => { audio.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); };
  const toggleMusic = () => {
    if (playing) { audio.current?.pause(); setPlaying(false); } else play();
  };
  const onOpen = () => { setRevealed(true); window.scrollTo(0, 0); play(); };

  return (
    <LangContext.Provider value={ctx}>
      <div data-lang={lang} className="relative">
        <audio ref={audio} src={asset("veena.mp3")} loop preload="none" onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
        {!gateGone && <Gate guest={guest} onOpen={onOpen} onDone={() => setGateGone(true)} />}
        <main>
          <Hero show={revealed} />
          <Marquee />
          <Blessings />
          <Couple />
          <Events />
          <Countdown />
          <Tokyo />
          <Venue />
          <Rsvp guest={guest} />
          <Footer />
        </main>
        <Controls lang={lang} setLang={setLang} playing={playing} toggleMusic={toggleMusic} />
      </div>
    </LangContext.Provider>
  );
}
