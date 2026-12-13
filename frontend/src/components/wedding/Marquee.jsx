import { useLang } from "@/lib/wedding";

export const Marquee = () => {
  const { t } = useLang();
  const items = [...t.marquee, ...t.marquee];
  return (
    <div className="relative overflow-hidden border-y border-[#E2B84A]/50 bg-[#80182A] py-5" data-testid="marquee-band">
      <div className="marquee-track flex w-max items-center whitespace-nowrap">
        {items.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className={`px-8 text-2xl text-[#F4E3B5] sm:text-4xl ${/[\u0C80-\u0CFF]/.test(w) ? "font-kn font-semibold" : "font-script"}`} style={/[\u0C80-\u0CFF]/.test(w) ? { fontFamily: "'Noto Serif Kannada', serif" } : undefined}>{w}</span>
            <span className="text-[#E2B84A]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};
