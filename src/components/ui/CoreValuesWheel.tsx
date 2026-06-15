"use client";

import {
  Trophy,
  UserCheck,
  ClipboardCheck,
  HandFist,
  HandHeart,
  Lightbulb,
  Zap,
  Users,
  Handshake,
  Globe,
  Flower2,
  Brain,
} from "lucide-react";

const values = [
  {
    title: "Assertiveness",
    color: "#ED1C24",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: UserCheck,
    angle: -90,
  },
  {
    title: "Accountability",
    color: "#A7D9E8",
    textColor: "#1E3A8A",
    iconColor: "#1E3A8A",
    Icon: ClipboardCheck,
    angle: -60,
  },
  {
    title: "Boldness",
    color: "#F57C20",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: HandFist,
    angle: -30,
  },
  {
    title: "Commitment",
    color: "#8BC53F",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: HandHeart,
    angle: 0,
  },
  {
    title: "Creativity",
    color: "#7C3EA1",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: Lightbulb,
    angle: 30,
  },
  {
    title: "Energy",
    color: "#F58220",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: Zap,
    angle: 60,
  },
  {
    title: "Individuality",
    color: "#9CCB3B",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: Users,
    angle: 90,
  },
  {
    title: "Integrity",
    color: "#ED1C24",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: Handshake,
    angle: 120,
  },
  {
    title: "Responsibility",
    color: "#A8D8E8",
    textColor: "#1E3A8A",
    iconColor: "#1E3A8A",
    Icon: Globe,
    angle: 150,
  },
  {
    title: "Spirituality",
    color: "#EC267C",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: Flower2,
    angle: 180,
  },
  {
    title: "Skillfulness",
    color: "#F6E600",
    textColor: "#ED1C24",
    iconColor: "#ED1C24",
    Icon: Brain,
    angle: 210,
  },
  {
    title: "Mastery",
    color: "#4F80C7",
    textColor: "#FFFFFF",
    iconColor: "#FFFFFF",
    Icon: Trophy,
    angle: 240,
  },
];

export default function CoreValuesWheel() {
  const REF = 600; // reference square size in px
  const R = 230;   // ring radius (center-to-center of circles)
  const D = 116;   // circle diameter

  return (
    <div
      className="relative w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] md:w-[520px] md:h-[520px] lg:w-[600px] lg:h-[600px]"
    >
      {/*
        Inner wrapper keeps everything in the 600×600 reference space,
        then scales uniformly to the outer container via CSS scale.
      */}
      <div
        className="absolute inset-0 origin-top-left"
        style={{
          width: REF,
          height: REF,
          transform: "scale(var(--wheel-scale, 0.5))",
        }}
      >
        {/* CSS custom property driven by media queries via a style tag */}
        <style>{`
          :root { --wheel-scale: 0.5; }
          @media (min-width: 640px)  { :root { --wheel-scale: 0.7; } }
          @media (min-width: 768px)  { :root { --wheel-scale: 0.867; } }
          @media (min-width: 1024px) { :root { --wheel-scale: 1.0; } }
        `}</style>

        {/* ── Center label ── */}
        <div
          className="absolute z-20 text-center pointer-events-none"
          style={{
            left: `${REF / 2}px`,
            top: `${REF / 2}px`,
            transform: "translate(-50%, -50%)",
            width: `${REF * 0.45}px`,
          }}
        >
          <h3
            className="text-brand-dark font-bold border border-brand-red border-6 py-18 py-4"
            style={{
              borderRadius: "100%",
              fontSize: "34px",
              lineHeight: 1.1,
              textTransform: "uppercase",
              letterSpacing: "-0.5px",
            }}
          >
            ACHARIYA
            <br />
            CORE
            <br />
            VALUES
          </h3>
        </div>

        {/* ── Circles ── */}
        {values.map((item) => {
          const rad = (item.angle * Math.PI) / 180;
          const cx = REF / 2 + Math.cos(rad) * R;
          const cy = REF / 2 + Math.sin(rad) * R;

          return (
            <div
              key={item.title}
              className="absolute flex flex-col items-center justify-center text-center rounded-full shadow-md transition-all duration-300 hover:scale-110 hover:shadow-xl z-10 hover:z-30 cursor-pointer"
              style={{
                left: `${Math.round(cx - D / 2)}px`,
                top: `${Math.round(cy - D / 2)}px`,
                width: `${D}px`,
                height: `${D}px`,
                backgroundColor: item.color,
              }}
            >
              <item.Icon
                color={item.iconColor}
                style={{ width: "34px", height: "34px", color: item.iconColor }}
                strokeWidth={1.8}
              />
              <span
                style={{
                  marginTop: "6px",
                  color: item.textColor,
                  fontWeight: 900,
                  fontSize: "10px",
                  textTransform: "uppercase",
                  lineHeight: 1.1,
                  letterSpacing: "0.02em",
                  maxWidth: `${D * 0.9}px`,
                  whiteSpace: "nowrap",
                }}
              >
                {item.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}