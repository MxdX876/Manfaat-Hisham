export function HeroGraphic() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-md"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 400"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="heroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {[80, 160, 240, 320].map((pos) => (
          <g key={pos}>
            <line
              x1={pos}
              y1="40"
              x2={pos}
              y2="360"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
            <line
              x1="40"
              y1={pos}
              x2="360"
              y2={pos}
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
          </g>
        ))}

        {/* Outer ring */}
        <circle
          cx="200"
          cy="200"
          r="140"
          fill="none"
          stroke="url(#heroGrad)"
          strokeWidth="1"
          opacity="0.4"
        />

        {/* Inner shapes */}
        <circle cx="200" cy="200" r="80" fill="url(#heroGrad)" opacity="0.15" />
        <circle
          cx="200"
          cy="200"
          r="50"
          fill="none"
          stroke="url(#lineGrad)"
          strokeWidth="1.5"
          opacity="0.5"
        />

        {/* Connection nodes */}
        {[
          { cx: 200, cy: 60 },
          { cx: 340, cy: 200 },
          { cx: 200, cy: 340 },
          { cx: 60, cy: 200 },
          { cx: 120, cy: 120 },
          { cx: 280, cy: 120 },
          { cx: 280, cy: 280 },
          { cx: 120, cy: 280 },
        ].map((node, i) => (
          <g key={i}>
            <line
              x1="200"
              y1="200"
              x2={node.cx}
              y2={node.cy}
              stroke="url(#lineGrad)"
              strokeWidth="0.75"
              opacity="0.25"
            />
            <circle
              cx={node.cx}
              cy={node.cy}
              r="6"
              fill="#111827"
              stroke="url(#lineGrad)"
              strokeWidth="1.5"
            />
          </g>
        ))}

        {/* Center node */}
        <circle cx="200" cy="200" r="10" fill="url(#lineGrad)" opacity="0.9" />
      </svg>

      <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-accent-from/10 to-accent-to/10 blur-3xl" />
    </div>
  )
}
