import { useMemo } from "react";

// Seeded RNG so the traces are identical on every load.
const rng = (seed) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Horizontal traces with one 45° jog and a node at the end, like the logo's circuit lines.
function makeTraces(w, h, rows, reach, seed) {
  const r = rng(seed);
  return Array.from({ length: rows }, (_, i) => {
    const y = (h / (rows + 1)) * (i + 1) + (r() - 0.5) * 20;
    const s = i % 2 === 0 ? 1 : -1;
    const x0 = s === 1 ? 0 : w;
    const x1 = x0 + s * w * (0.06 + r() * 0.08);
    const d = 18 + r() * 26;
    const y2 = y + (r() > 0.5 ? d : -d);
    const x2 = x1 + s * d;
    const x3 = x2 + s * w * (0.05 + r() * reach);
    return { d: `M${x0} ${y} H${x1} L${x2} ${y2} H${x3}`, cx: x3, cy: y2, dur: 5 + r() * 4, delay: r() * 6 };
  });
}

function Field({ w, h, traces, className }) {
  return (
    <svg aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" fill="none">
      {traces.map((t, i) => (
        <g key={i}>
          <path d={t.d} stroke="#1F7BFF" strokeOpacity=".35" strokeWidth="2" />
          <circle cx={t.cx} cy={t.cy} r="5" fill="#38D6FF" fillOpacity=".7" />
          <path
            d={t.d} pathLength="100" className="pulse" stroke="#38D6FF" strokeWidth="3" strokeLinecap="round"
            style={{ "--d": `${t.dur}s`, "--delay": `${t.delay}s`, filter: "drop-shadow(0 0 4px #38D6FF)" }}
          />
        </g>
      ))}
    </svg>
  );
}

export default function CircuitBackground() {
  const wide = useMemo(() => makeTraces(1440, 800, 8, 0.12, 7), []);
  const tall = useMemo(() => makeTraces(400, 900, 11, 0.03, 11), []);
  return (
    <>
      <Field w={1440} h={800} traces={wide} className="hidden md:block" />
      <Field w={400} h={900} traces={tall} className="md:hidden" />
    </>
  );
}
