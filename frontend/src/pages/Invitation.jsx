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
import { PreWedding } from "@/components/wedding/PreWedding";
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
    const titles = {
      kn: "ಅನಿಲ್ ಮತ್ತು ಮಿತ್ರ · ವಿವಾಹ ಆಹ್ವಾನ",
      te: "అనిల్ మరియు మిత్ర · వివాహ ఆహ్వాన",
      en: "Anil & Mitra · Wedding Invitation"
    };
    document.title = titles[lang] || titles.en;
  }, [lang]);

  const play = () => { 
    if (audio.current) {
      audio.current.currentTime = 4; // Start from 4 seconds
      audio.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };
  
  // Set start time when audio is loaded
  useEffect(() => {
    const audioElement = audio.current;
    if (audioElement) {
      const handleLoadedMetadata = () => {
        audioElement.currentTime = 4;
      };
      audioElement.addEventListener('loadedmetadata', handleLoadedMetadata);
      return () => audioElement.removeEventListener('loadedmetadata', handleLoadedMetadata);
    }
  }, []);
  const toggleMusic = () => {
    if (playing) { audio.current?.pause(); setPlaying(false); } else play();
  };
  const onOpen = () => { setRevealed(true); window.scrollTo(0, 0); play(); };

  return (
    <LangContext.Provider value={ctx}>
      <div data-lang={lang} className="relative">
        <audio ref={audio} src={asset("inkem-kaavaale.webm")} loop preload="none" onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
        {!gateGone && <Gate guest={guest} onOpen={onOpen} onDone={() => setGateGone(true)} />}
        <main>
          <Hero show={revealed} />
          <Marquee />
          <Blessings />
          <Couple />
          <PreWedding />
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
