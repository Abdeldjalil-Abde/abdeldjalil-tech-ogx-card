import { motion } from "framer-motion";
import { LinkCard, PortfolioCard } from "./LinkCard";

const list = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const rise = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function LinksSection({ items }) {
  const [portfolio, ...rest] = items;
  return (
    <section id="links" className="scroll-mt-4 px-5 pb-8 pt-10 sm:pt-14">
      <motion.div className="mx-auto max-w-3xl" variants={list} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
        <motion.h2 variants={rise} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Find me here</motion.h2>
        <motion.p variants={rise} className="mt-2 max-w-prose text-ink/70">
          Tap a button. On a phone it opens the app, or the website if the app isn't installed.
        </motion.p>
        <motion.div variants={rise} className="mt-8"><PortfolioCard item={portfolio} /></motion.div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {rest.map((item) => <motion.div key={item.id} variants={rise} className="min-w-0"><LinkCard item={item} /></motion.div>)}
        </div>
      </motion.div>
    </section>
  );
}
