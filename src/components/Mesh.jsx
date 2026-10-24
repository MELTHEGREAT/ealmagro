import { NODES } from "../data.js";

export default function Mesh({ active, read, onPick }) {
  return (
    <div className="mesh">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {NODES.map((n, i) => {
          const m = NODES[(i + 1) % NODES.length];
          return (
            <g key={n[0]}>
              <line className={"draw spoke" + (active === n[0] ? " hot" : "")} x1="50" y1="50" x2={n[1]} y2={n[2]} style={{ animationDelay: i * 0.18 + "s" }} />
              <line className="ring" x1={n[1]} y1={n[2]} x2={m[1]} y2={m[2]} />
            </g>
          );
        })}
        {NODES.map((n, i) => (
          <circle key={n[0]} className="pkt" r="1">
            <animateMotion dur={2.6 + i * 0.4 + "s"} begin={1.2 + i * 0.5 + "s"} repeatCount="indefinite" path={`M50,50 L${n[1]},${n[2]}`} />
          </circle>
        ))}
      </svg>
      <div className="core" aria-hidden="true">NA</div>
      {NODES.map((n) => (
        <button key={n[0]} type="button" className="node" aria-pressed={active === n[0]} style={{ left: n[1] + "%", top: n[2] + "%" }} onClick={() => onPick(n[0])}>{n[0]}</button>
      ))}
      <p className="read" role="status" aria-live="polite">{read}</p>
    </div>
  );
}
