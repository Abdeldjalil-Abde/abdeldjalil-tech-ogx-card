import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { linkProps } from "../lib/links";
import useCopy from "../lib/useCopy";

export function PortfolioCard({ item }) {
  return (
    <motion.a
      {...linkProps(item)} whileTap={{ scale: 0.98 }}
      className="group relative flex items-center gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-navy via-[#0F3BB5] to-electric p-5 text-white shadow-glow sm:p-6"
    >
      <span aria-hidden className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/15 blur-md transition-transform duration-700 group-hover:translate-x-[420%]" />
      <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/15"><item.Icon size={26} /></span>
      <span className="relative min-w-0">
        <span className="block font-display text-xl font-semibold">{item.label}</span>
        <span className="block text-sm text-white/75">{item.sub}</span>
      </span>
      <ArrowUpRight className="relative ml-auto shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
    </motion.a>
  );
}

export function LinkCard({ item }) {
  const [copied, copy] = useCopy();
  return (
    <div className="group flex items-stretch rounded-2xl border border-electric/15 bg-white transition duration-300 hover:-translate-y-1 hover:border-electric/40 hover:shadow-glow">
      <a {...linkProps(item)} className="flex min-w-0 flex-1 items-center gap-4 rounded-2xl p-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-mist text-electric transition duration-300 group-hover:bg-gradient-to-br group-hover:from-electric group-hover:to-neon group-hover:text-white">
          <item.Icon size={21} />
        </span>
        <span className="min-w-0">
          <span className="block font-display font-semibold">{item.label}</span>
          <span className="block truncate text-sm text-ink/60">{item.sub}</span>
        </span>
        {!item.copy && <ArrowUpRight size={18} className="ml-auto shrink-0 text-ink/30 transition duration-300 group-hover:text-electric" />}
      </a>
      {item.copy && (
        <button
          type="button" onClick={() => copy(item.copy)} aria-label="Copy email address"
          className="m-2 grid w-12 shrink-0 place-items-center rounded-xl text-electric transition hover:bg-mist"
        >
          {copied ? <Check size={18} /> : <Copy size={18} />}
          <span className="sr-only" role="status">{copied ? "Email address copied" : ""}</span>
        </button>
      )}
    </div>
  );
}
