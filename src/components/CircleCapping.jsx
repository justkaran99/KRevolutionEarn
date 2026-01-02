import React, { useMemo } from "react";

/**
 * CircleCapping
 * Props:
 *  - current (number) : current value (e.g. earned)
 *  - limit (number)   : cap / max value
 *  - size (number)    : diameter in px (default 120)
 *  - stroke (number)  : thickness of ring (default 12)
 *  - showPercent (bool) : show percent text
 *  - title (string)   : small label shown below
 *  - variant ("solid" | "gradient")
 *  - className (string)
 */
const CircleCapping = ({
  current = 0,
  limit = 100,
  size = 300,
  stroke = 20,
  showPercent = true,
  title = "Capping",
  variant = "gradient",
  className = "",
}) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const safeLimit = limit > 0 ? limit : 1;
  const percent = Math.min(100, Math.round((current / safeLimit) * 100));

  // stroke-dashoffset to represent percent
  const offset = useMemo(
    () => circumference - (percent / 100) * circumference,
    [circumference, percent]
  );

  // color choices
  const primary = variant === "solid" ? "#4f46e5" : null; // indigo
  const bgStroke = "#e6e6e6";

  const textColor =
    percent >= 100 ? "#059669" : percent >= 70 ? "#f59e0b" : "#111827"; // green/orange/dark

  return (
    <div
      className={`circle-capping-wrapper ${className}`}
      style={{
        width: size,
        height: size,
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        fontFamily: "Inter, system-ui, Arial",
      }}
      aria-label={`${title} ${percent}%`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-hidden="false"
      >
        <defs>
          {variant === "gradient" && (
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" /> {/* teal */}
              <stop offset="50%" stopColor="#7c3aed" /> {/* purple */}
              <stop offset="100%" stopColor="#f97316" /> {/* orange */}
            </linearGradient>
          )}
        </defs>

        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={bgStroke}
          strokeWidth={stroke}
        />

        {/* Foreground circle (progress) */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#16b4e6"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transform: "rotate(-90deg)",
            transformOrigin: "50% 50%",
            transition: "stroke-dashoffset 800ms cubic-bezier(.25,.9,.35,1)",
            filter: percent >= 100 ? "drop-shadow(0 4px 8px rgba(5,150,105,0.18))" : "",
          }}
        />
        {/* optional inner stroke for contrast */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius - stroke / 2}
          fill="transparent"
          stroke="rgba(0,0,0,0.02)"
          strokeWidth={1}
        />

        {/* Center text */}
        <g>
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            style={{
              fontSize: size * 0.18,
              fontWeight: 700,
              fill: textColor,
            }}
          >
            {showPercent ? `${percent}%` : `${current}`}
          </text>

          <text
            x="50%"
            y={size / 2 + size * 0.18}
            textAnchor="middle"
            dominantBaseline="middle"
            style={{
              fontSize: size * 0.095,
              fill: "#6b7280",
              fontWeight: 600,
            }}
          >
            {current}/{limit}
          </text>
        </g>
      </svg>

      {/* Label */}
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 16, color: "#374151", fontWeight: 700 }}>
          {title}
        </div>
        <div style={{ fontSize: 14, color: "#6b7280" }}>
          {percent >= 100 ? "Capped" : "Remaining " + (limit - current)}%
        </div>
      </div>
    </div>
  );
};

export default CircleCapping;
