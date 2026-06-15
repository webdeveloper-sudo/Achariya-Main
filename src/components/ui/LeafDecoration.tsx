"use client";

import React from "react";

interface LeafDecorationProps {
  variant?: "green" | "orange" | "blue" | "yellow";
}

export default function LeafDecoration({
  variant = "green",
}: LeafDecorationProps) {
  const configs = {
    green: {
      path: "M10 30 C80 100, 170 10, 260 80 C300 120, 220 180, 260 250",
      solid: "M20 55 C100 120, 180 20, 280 80",
      planeClass: "right-4 bottom-10 rotate-[15deg]",
      planeColor: "#8AA61A",
      dottedColor: "#7EA92F",
      solidColor: "#7EBB45",
    },

    orange: {
      path: "M260 20 C200 90, 300 120, 260 260 C220 280,120 250,60 220",
      solid: "M40 130 C90 40, 180 20, 260 100",
      planeClass: "right-5 top-5",
      planeColor: "#E96D1D",
      dottedColor: "#D95E18",
      solidColor: "#F07321",
    },

    blue: {
      path: "M20 260 C80 180, 20 100, 100 40 C180 20, 280 80, 260 220",
      solid: "M20 70 C100 20, 200 40, 260 140",
      planeClass: "right-8 bottom-8 rotate-180",
      planeColor: "#0D8390",
      dottedColor: "#117D89",
      solidColor: "#0A7D8A",
    },

    yellow: {
      path: "M40 260 C120 180, 250 250, 260 120 C270 60, 220 30, 160 40",
      solid: "M40 220 C100 120, 200 80, 280 120",
      planeClass: "right-5 top-8",
      planeColor: "#F0AA00",
      dottedColor: "#E29A00",
      solidColor: "#F5B300",
    },
  };

  const config = configs[variant];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Dotted Flight Path */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 300 300"
        fill="none"
      >
        <path
          d={config.path}
          stroke={config.dottedColor}
          strokeWidth="3"
          strokeDasharray="10 8"
          strokeLinecap="round"
          opacity="0.45"
        />
      </svg>

      {/* Curved Solid Line */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 300 300"
        fill="none"
      >
        <path
          d={config.solid}
          stroke={config.solidColor}
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>

      {/* Airplane */}
      <div className={`absolute ${config.planeClass} opacity-80`}>
        <svg
          width="85"
          height="60"
          viewBox="0 0 85 60"
          fill="none"
        >
          <path
            d="M0 0L85 10L42 28L85 60L0 0Z"
            fill={config.planeColor}
            opacity="0.45"
          />
        </svg>
      </div>
    </div>
  );
}