// A deterministic wireframe keeps prerendered HTML identical during hydration.
const range = (length) => Array.from({ length }, (_, i) => i);

function point(column, row) {
  const depth = (row / 22) ** 1.55;
  const x = 320 + (column - 20) * (16 + depth * 10);
  const ridge = (center, width) => Math.exp(-(((x - center) / width) ** 2));
  const height = 75 * ridge(95 + row * 6, 101) + 98 * ridge(524 - row * 3, 97);
  const y =
    229 +
    depth * 152 -
    height * (0.72 + 0.28 * Math.cos(row * 0.32)) +
    9 * Math.sin(x * 0.031 + row * 0.22);
  return [Math.round(x), Math.round(y)].join(",");
}
const cols = range(41),
  rows = range(23);
const grid = [
  ...rows.map((r) => "M" + cols.map((c) => point(c, r)).join(" ")),
  ...cols.map((c) => "M" + rows.map((r) => point(c, r)).join(" ")),
].join("");
export default function Horizon() {
  return (
    <svg aria-hidden="true" className="horizon" viewBox="0 0 640 380" fill="none">
      <defs>
        <linearGradient id="dawn" x2="0" y2="1">
          <stop stopColor="#ffb257" />
          <stop offset="1" stopColor="#f74908" />
        </linearGradient>
        <linearGradient id="glow" x2="0" y2="1">
          <stop stopColor="#ffb576" />
          <stop offset=".45" stopColor="#ff6927" />
          <stop offset="1" stopColor="#ff6927" stopOpacity=".05" />
        </linearGradient>
        <radialGradient id="sky">
          <stop stopColor="#ff5b14" stopOpacity=".35" />
          <stop offset="1" stopColor="#ff5b14" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="315" cy="173" r="214" fill="url(#sky)" />
      {range(42).map((i) => (
        <circle
          key={i}
          cx={24 + ((i * 247) % 598)}
          cy={10 + ((i * i * 37) % 183)}
          r={i % 3 === 0 ? 1.3 : 0.7}
          fill="#ffc39e"
          opacity=".73"
        />
      ))}
      <circle cx="315" cy="161" r="90" fill="url(#dawn)" />
      <g stroke="#211e1b">
        {range(11).map((i) => (
          <path key={i} d={`M223 ${139 + i * 9}h184`} strokeWidth={1 + i * 0.54} />
        ))}
      </g>
      <path d={"M" + cols.map((c) => point(c, 0)).join(" ") + "V380H0Z"} fill="#1c1b19" />
      <path d={grid} stroke="url(#glow)" strokeWidth="1.15" strokeLinejoin="round" />
    </svg>
  );
}
