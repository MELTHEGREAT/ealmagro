import { useMemo } from "react";

function Deco({ k }) {
  const { pts, lines } = useMemo(() => {
    let seed = k * 7 + 3;
    const r = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const pts = [0, 1, 2, 3, 4].map((i) => [16 + i * 52 + r() * 16, 14 + r() * 76, i === 2 ? 5 : 2.5 + r() * 1.5]);
    return { pts, lines: pts.slice(0, 4).map((p, i) => [p, pts[i + 1]]) };
  }, [k]);
  return (
    <svg className="deco" viewBox="0 0 240 104" aria-hidden="true">
      {lines.map(([a, b], i) => <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />)}
      {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={p[2]} />)}
    </svg>
  );
}

export default function Section({ id, k, className, children }) {
  return <section id={id} className={className}>{children}<Deco k={k} /></section>;
}
