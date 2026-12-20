import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import CircuitBackground from "./CircuitBackground";

export default function Hero({ config }) {
  return (
    <header className="relative isolate overflow-hidden bg-abyss text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_32%,rgba(31,123,255,.38),transparent_70%)]" />
      <CircuitBackground />

      <div className="relative z-10 mx-auto flex min-h-[88svh] max-w-3xl flex-col items-center justify-center px-6 pb-28 pt-16 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: "easeOut" }} className="relative">
          <span aria-hidden className="absolute -inset-10 rounded-full bg-electric/30 blur-3xl" />
          <span aria-hidden className="absolute -inset-5 rounded-full border border-dashed border-neon/40 motion-safe:animate-[spin_40s_linear_infinite]" />
          <img
            src="/logo.webp" width="512" height="512" alt={`${config.brand} logo`}
            className="relative h-40 w-40 rounded-full ring-1 ring-neon/40 shadow-[0_0_60px_rgba(56,214,255,.35)] sm:h-48 sm:w-48"
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}>
          <h1 className="mt-10 break-words font-display text-[clamp(1.875rem,8vw,3rem)] font-semibold tracking-tight">{config.name}</h1>
          <p className="mt-2 font-display text-lg text-neon sm:text-xl">{config.brand}</p>
          <p className="mx-auto mt-4 max-w-md text-base text-white/70">{config.role} {config.tagline}</p>
          <a
            href="#links"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric to-neon px-7 py-3.5 font-display font-semibold text-abyss shadow-glow transition duration-300 hover:scale-105 active:scale-95"
          >
            Explore My Links <ChevronDown size={18} />
          </a>
        </motion.div>
      </div>

      <svg aria-hidden className="pointer-events-none absolute bottom-0 left-0 h-14 w-full text-mist sm:h-20" viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path fill="currentColor" d="M0 80V40C240 0 480 0 720 24s480 40 720 0v56z" />
      </svg>
    </header>
  );
}
