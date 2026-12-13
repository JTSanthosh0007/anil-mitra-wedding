import { MapPin, Navigation } from "lucide-react";
import { Reveal } from "./Ornaments";
import { SectionTitle } from "./SectionTitle";
import { useLang, MAP_EMBED, MAP_DIRECTIONS } from "@/lib/wedding";

export const Venue = () => {
  const { t } = useLang();
  return (
    <section className="paper-grain relative bg-[#FAF1E2] px-5 py-24 sm:py-32" data-testid="venue-section">
      <SectionTitle kicker={t.venueKicker} title={t.venueTitle} testId="venue-title" />
      <div className="relative z-10 mx-auto grid max-w-6xl gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <div className="overflow-hidden rounded-[2rem] border-[3px] border-[#C59B27] bg-[#FDF8EF] p-2 shadow-[0_30px_60px_-30px_rgba(74,11,23,0.45)]">
            <div className="overflow-hidden rounded-[1.6rem]">
              <iframe title="Venue map" src={MAP_EMBED} data-testid="venue-map" className="block h-[340px] w-full border-0 sm:h-[440px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.15} className="flex flex-col justify-center lg:col-span-2">
          <MapPin className="h-8 w-8 text-[#C59B27]" />
          <h3 className="font-display mt-4 text-3xl font-bold text-[#80182A] sm:text-4xl" data-testid="venue-name">{t.venueName}</h3>
          <p className="font-body mt-3 text-xl text-[#3D2B1F]">{t.venueAddr}</p>
          <div className="mt-6 space-y-2 border-l-2 border-[#C59B27] pl-4">
            {t.events.map((e) => (
              <p key={e.key} className="font-body text-lg text-[#3D2B1F]"><span className="font-label text-[#80182A]">{e.name}</span> · {e.day}, {e.date} {e.month} · {e.time}</p>
            ))}
          </div>
          <a href={MAP_DIRECTIONS} target="_blank" rel="noreferrer" data-testid="venue-open-maps" className="font-label mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#80182A] px-7 py-3 text-sm uppercase tracking-[0.18em] text-[#FDF8EF] ring-1 ring-[#E2B84A]/60 transition-colors duration-300 hover:bg-[#4A0B17]">
            <Navigation className="h-4 w-4" />{t.openMaps}
          </a>
        </Reveal>
      </div>
    </section>
  );
};
