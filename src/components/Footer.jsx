import { linkProps } from "../lib/links";

export default function Footer({ config, items }) {
  const social = items.filter((i) => ["facebook", "instagram", "whatsapp", "email"].includes(i.id));
  return (
    <footer className="bg-abyss px-6 py-12 text-center text-white">
      <img src="/logo.webp" width="64" height="64" loading="lazy" alt="" className="mx-auto h-16 w-16 rounded-full ring-1 ring-neon/30" />
      <p className="mt-4 font-display text-lg font-semibold">{config.brand}</p>
      <p className="mt-1 text-sm text-white/65">{config.slogan}</p>
      <ul className="mt-6 flex justify-center gap-3">
        {social.map((i) => (
          <li key={i.id}>
            <a {...linkProps(i)} aria-label={i.label} className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-neon hover:text-neon">
              <i.Icon size={18} />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-xs text-white/45">© {new Date().getFullYear()} {config.brand}. All rights reserved.</p>
    </footer>
  );
}
