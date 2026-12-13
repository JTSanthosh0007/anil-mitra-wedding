import { motion } from "framer-motion";

export const GoldDivider = ({ className = "" }) => (
  <svg viewBox="0 0 240 24" className={`h-5 w-52 ${className}`} fill="none" stroke="#C59B27" strokeWidth="1.2" aria-hidden>
    <path d="M4 12h86M150 12h86" />
    <path d="M90 12c8-9 18-9 22 0-4 9-14 9-22 0zM150 12c-8-9-18-9-22 0 4 9 14 9 22 0z" />
    <circle cx="120" cy="12" r="4" fill="#C59B27" />
    <circle cx="4" cy="12" r="2" fill="#C59B27" /><circle cx="236" cy="12" r="2" fill="#C59B27" />
  </svg>
);

export const Mandala = ({ className = "", color = "#C59B27" }) => (
  <svg viewBox="0 0 200 200" className={className} fill="none" stroke={color} strokeWidth="0.6" aria-hidden>
    {[90, 72, 54, 36, 20].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}
    {Array.from({ length: 24 }).map((_, i) => (
      <path key={i} transform={`rotate(${i * 15} 100 100)`} d="M100 10c8 14 8 26 0 36-8-10-8-22 0-36zM100 46c5 8 5 14 0 18-5-4-5-10 0-18z" />
    ))}
    {Array.from({ length: 12 }).map((_, i) => (
      <circle key={`d${i}`} transform={`rotate(${i * 30} 100 100)`} cx="100" cy="28" r="2" fill={color} />
    ))}
  </svg>
);

export const Corner = ({ className = "" }) => (
  <svg viewBox="0 0 80 80" className={`h-14 w-14 ${className}`} fill="none" stroke="#C59B27" strokeWidth="1.2" aria-hidden>
    <path d="M4 76V20C4 11 11 4 20 4h56" />
    <path d="M12 76V26c0-8 6-14 14-14h50" opacity=".6" />
    <path d="M22 22c10 0 16 6 16 16-10 0-16-6-16-16z" fill="#C59B27" fillOpacity=".15" />
    <circle cx="22" cy="22" r="3" fill="#C59B27" />
  </svg>
);

export const LogoMark = ({ className = "h-10 w-10" }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden>
    <circle cx="32" cy="32" r="30" fill="#80182A" />
    <g fill="none" stroke="#E2B84A" strokeWidth="1.6">
      <circle cx="32" cy="32" r="22" />
      <path d="M32 8c5 6 5 12 0 16-5-4-5-10 0-16zM32 56c5-6 5-12 0-16-5 4-5 10 0 16zM8 32c6-5 12-5 16 0-4 5-10 5-16 0zM56 32c-6-5-12-5-16 0 4 5 10 5 16 0z" />
    </g>
    <circle cx="32" cy="32" r="4" fill="#E2B84A" />
  </svg>
);

export const Reveal = ({ children, delay = 0, y = 28, className = "", ...rest }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    {...rest}
  >
    {children}
  </motion.div>
);
