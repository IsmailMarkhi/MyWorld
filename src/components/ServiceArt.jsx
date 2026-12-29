export default function ServiceArt({ kind }) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {kind === "launch" && (
        <g transform="translate(24 22) skewY(-7)">
          <rect x="14" y="12" width="113" height="77" rx="4" fill="#1d1c19" />
          <rect width="113" height="77" rx="4" fill="var(--paper)" />
          <path d="M0 16H113M10 8h4m5 0h4m5 0h4M12 33h34m-34 7h27m-27 18h17" />
          <path d="M57 27h44v37H57z" fill="var(--accent)" />
          <path d="m57 64 22-23 22 23M79 41v23" />
        </g>
      )}
      {kind === "apps" && (
        <g>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={"translate(0 " + (38 - i * 19) + ")"}>
              <path
                d="M27 37 90 7l63 30v8L90 75 27 45Z"
                fill={i === 2 ? "var(--accent)" : "var(--paper)"}
              />
              <path d="m27 37 63 30 63-30M90 67v8" />
              {i === 2 && <path d="m59 37 31-15 31 15-31 15Z" fill="var(--paper)" />}
            </g>
          ))}
        </g>
      )}
      {kind === "content" && (
        <g transform="rotate(-7 90 60)">
          <rect x="40" y="28" width="113" height="78" fill="currentColor" rx="7" />
          <rect x="30" y="17" width="113" height="78" fill="var(--paper)" rx="7" />
          <path d="M30 31h113M30 81h113M43 24h8m8 0h8m8 0h8m8 0h8m8 0h8m8 0h8M43 88h8m8 0h8m8 0h8m8 0h8m8 0h8m8 0h8" />
          <path d="M76 40v32l27-16z" fill="var(--accent)" />
        </g>
      )}
    </svg>
  );
}
