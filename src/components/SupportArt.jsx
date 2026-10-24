const rows = [["Connectivity", 88], ["IP configuration", 116], ["Firmware", 144]];

export default function SupportArt() {
  return (
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a network status panel linked to a router and mesh nodes">
      <rect x="24" y="34" width="196" height="136" rx="10" fill="var(--panel)" stroke="var(--line)" strokeWidth="1.5" />
      <text x="40" y="60" fontSize="13" fontWeight="500" fill="var(--ink)">Network status</text>
      <g fontSize="12" fill="var(--mute)">
        {rows.map(([t, y]) => (
          <g key={t} transform={`translate(48 ${y})`}>
            <circle r="7" fill="var(--ok)" />
            <path d="M-3 0l2 2 4-4" stroke="#fff" fill="none" strokeWidth="1.8" />
            <text x="16" y="4">{t}</text>
          </g>
        ))}
      </g>
      <g stroke="var(--sig)" strokeWidth="1.5" opacity=".5">
        <line x1="220" y1="102" x2="276" y2="102" /><line x1="320" y1="120" x2="290" y2="170" />
        <line x1="320" y1="120" x2="350" y2="176" /><line x1="320" y1="120" x2="372" y2="140" />
      </g>
      <rect x="272" y="82" width="96" height="40" rx="9" fill="var(--sig)" />
      <text x="320" y="107" textAnchor="middle" fontSize="13" fontWeight="500" fill="var(--on-sig)">Router</text>
      <g fill="var(--sig)"><circle cx="290" cy="170" r="6" /><circle cx="350" cy="176" r="6" /><circle cx="372" cy="140" r="4" /></g>
    </svg>
  );
}
