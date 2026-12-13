import { GoldDivider, Reveal } from "./Ornaments";
import { useLang } from "@/lib/wedding";

export const SectionTitle = ({ kicker, title, light = false, testId }) => {
  const { lang } = useLang();
  return (
    <Reveal className="mb-12 flex flex-col items-center text-center sm:mb-16">
      <p className={`font-label text-xs uppercase tracking-[0.35em] sm:text-sm ${light ? "text-[#E9C766]" : "text-[#9A6E12]"}`}>{kicker}</p>
      <h2
        data-testid={testId}
        className={`font-script mt-3 capitalize ${lang === "kn" ? "text-3xl sm:text-4xl" : "text-5xl sm:text-6xl"} ${light ? "text-[#FDF8EF]" : "text-[#80182A]"}`}
      >
        {title}
      </h2>
      <GoldDivider className="mt-5" />
    </Reveal>
  );
};
