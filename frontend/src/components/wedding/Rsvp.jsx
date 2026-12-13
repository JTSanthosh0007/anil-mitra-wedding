import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Reveal } from "./Ornaments";
import { SectionTitle } from "./SectionTitle";
import { useLang, API, RSVP_WHATSAPP } from "@/lib/wedding";

const field = "font-body w-full border-b border-[#C59B27]/60 bg-transparent py-3 text-xl text-[#3D2B1F] outline-none transition-colors duration-300 placeholder:text-[#8B7765] focus:border-[#80182A]";

export const Rsvp = ({ guest }) => {
  const { t, lang } = useLang();
  const [form, setForm] = useState({ name: guest || "", attending: "yes", guests: 1, message: "" });
  const [state, setState] = useState("idle");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return toast.error(t.nameReq);
    if (RSVP_WHATSAPP) {
      const reply = form.attending === "yes" ? `${t.accept} (${t.guestsL}: ${Number(form.guests) || 1})` : t.decline;
      const text = `${t.rsvpTitle}\n${form.name.trim()} — ${reply}${form.message ? `\n${form.message}` : ""}`;
      window.open(`https://wa.me/${RSVP_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setState("done");
      return;
    }
    if (!API) return toast.error(t.error);
    setState("sending");
    try {
      await axios.post(`${API}/rsvp`, { ...form, guests: Number(form.guests) || 1, lang });
      setState("done");
      toast.success(t.thanks);
    } catch {
      setState("idle");
      toast.error(t.error);
    }
  };

  return (
    <section className="bg-[#FDF8EF] px-5 py-24 sm:py-32" data-testid="rsvp-section">
      <SectionTitle kicker={t.rsvpKicker} title={t.rsvpTitle} testId="rsvp-title" />
      <Reveal className="mx-auto max-w-xl">
        {state === "done" ? (
          <motion.p initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="font-body text-center text-2xl italic text-[#80182A]" data-testid="rsvp-success">{t.thanks}</motion.p>
        ) : (
          <form onSubmit={submit} className="space-y-8" data-testid="rsvp-form">
            <input className={field} placeholder={t.nameL} value={form.name} onChange={set("name")} maxLength={120} data-testid="rsvp-name-input" />
            <div>
              <p className="font-label mb-3 text-xs uppercase tracking-[0.25em] text-[#9A6E12]">{t.attendL}</p>
              <div className="grid grid-cols-2 gap-3">
                {[["yes", t.accept], ["no", t.decline]].map(([v, label]) => (
                  <button type="button" key={v} onClick={() => setForm({ ...form, attending: v })} data-testid={`rsvp-attend-${v}`}
                    className={`font-label rounded-full border px-3 py-3 text-xs uppercase tracking-[0.1em] transition-colors duration-300 sm:text-sm ${form.attending === v ? "border-[#80182A] bg-[#80182A] text-[#FDF8EF]" : "border-[#C59B27]/60 text-[#3D2B1F] hover:border-[#80182A]"}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            {form.attending === "yes" && (
              <label className="block">
                <span className="font-label text-xs uppercase tracking-[0.25em] text-[#9A6E12]">{t.guestsL}</span>
                <input type="number" min={1} max={30} className={field} value={form.guests} onChange={set("guests")} data-testid="rsvp-guests-input" />
              </label>
            )}
            <textarea rows={3} className={`${field} resize-none`} placeholder={t.msgL} value={form.message} onChange={set("message")} maxLength={1000} data-testid="rsvp-message-input" />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={state === "sending"} data-testid="rsvp-submit-button"
              className="font-label w-full rounded-full bg-[#80182A] py-4 text-sm uppercase tracking-[0.25em] text-[#FDF8EF] ring-1 ring-[#E2B84A]/60 transition-colors duration-300 hover:bg-[#4A0B17] disabled:opacity-60">
              {state === "sending" ? t.sending : t.submit}
            </motion.button>
          </form>
        )}
      </Reveal>
    </section>
  );
};
