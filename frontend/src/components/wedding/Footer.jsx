import { toast } from "sonner";
import { Phone, Link2, MessageCircle } from "lucide-react";
import { GoldDivider, LogoMark, Reveal } from "./Ornaments";
import { useLang, PHONES } from "@/lib/wedding";

export const Footer = () => {
  const { t } = useLang();
  const url = typeof window !== "undefined" ? window.location.origin + window.location.pathname : "";
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success(t.copied);
    } catch {
      toast.error(url);
    }
  };
  const btn = "font-label inline-flex items-center gap-2 rounded-full border border-[#E2B84A]/60 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#F4E3B5] transition-colors duration-300 hover:bg-[#E2B84A] hover:text-[#4A0B17]";
  return (
    <footer className="relative overflow-hidden bg-[#4A0B17] px-5 pb-28 pt-24 text-center text-[#F4E3B5]" data-testid="footer-section">
      <Reveal>
        <p className="font-label text-xs uppercase tracking-[0.3em] text-[#E9C766]">{t.hostsLabel}</p>
        <h3 className="font-display mx-auto mt-3 max-w-3xl text-2xl font-bold text-[#FDF8EF] sm:text-4xl" data-testid="footer-hosts">{t.hosts}</h3>
        <p className="font-body mt-3 text-lg italic text-[#E8D8B5]">{t.hostsAddr}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-4">
          {PHONES.map((p) => (
            <a key={p} href={`tel:+91${p.replace(/\s/g, "")}`} className="font-body inline-flex items-center gap-2 text-lg text-[#F4E3B5] hover:text-[#E9C766]" data-testid={`footer-phone-${p.replace(/\s/g, "")}`}>
              <Phone className="h-4 w-4" />{t.cell}: {p}
            </a>
          ))}
        </div>
        <GoldDivider className="mx-auto my-10" />
        <p className="font-label text-xs uppercase tracking-[0.3em] text-[#E9C766]">{t.complimentsLabel}</p>
        <p className="font-body mt-2 text-xl text-[#FDF8EF]">{t.compliments}</p>
        <p className="font-label mt-12 text-xs uppercase tracking-[0.3em] text-[#E9C766]">{t.shareTitle}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <a className={btn} href={`https://wa.me/?text=${encodeURIComponent(`${t.shareText} ${url}`)}`} target="_blank" rel="noreferrer" data-testid="share-whatsapp"><MessageCircle className="h-4 w-4" />{t.whatsapp}</a>
          <button className={btn} onClick={copy} data-testid="share-copy-link"><Link2 className="h-4 w-4" />{t.copy}</button>
        </div>
        <div className="mt-16 flex items-center justify-center gap-3">
          <LogoMark className="h-9 w-9" />
          <span className="font-script text-3xl text-[#F4E3B5]">Anil &amp; Mitra</span>
        </div>
        <p className="font-label mt-2 text-xs tracking-[0.3em] text-[#E8D8B5]">24 · 01 · 2027 · BALLARI</p>
      </Reveal>
    </footer>
  );
};
