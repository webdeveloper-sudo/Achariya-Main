"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BookText,
  Binary,
  Coins,
  Sparkles,
  Leaf,
  Image as ImageIcon,
  Music,
  Users2,
  UserCircle2,
  Activity,
} from "lucide-react";
import Heading from "@/components/ui/Heading";

interface TenDimensionsProps {
  content?: Record<string, string>;
}

const TenDimensions = ({ content = {} }: TenDimensionsProps) => {
  const getContent = (key: string, fallback: string = "") => {
    return content[key] || fallback;
  };

  const dimensions = [
    {
      name: getContent("dim1_name", "Word Smart"),
      sub: getContent("dim1_sub", "Linguistic Intelligence"),
      icon: <BookText className="w-5 h-5" />,
      bgColor: "bg-blue-600 dark:bg-blue-500",
    },
    {
      name: getContent("dim2_name", "Logic Smart"),
      sub: getContent("dim2_sub", "Logical-Mathematical"),
      icon: <Binary className="w-5 h-5" />,
      bgColor: "bg-purple-600 dark:bg-purple-500",
    },
    {
      name: getContent("dim3_name", "Money Smart"),
      sub: getContent("dim3_sub", "Financial Intelligence"),
      icon: <Coins className="w-5 h-5" />,
      bgColor: "bg-amber-500 dark:bg-amber-400",
    },
    {
      name: getContent("dim4_name", "Life Smart"),
      sub: getContent("dim4_sub", "Spiritual Intelligence"),
      icon: <Sparkles className="w-5 h-5" />,
      bgColor: "bg-emerald-600 dark:bg-emerald-500",
    },
    {
      name: getContent("dim5_name", "Body Smart"),
      sub: getContent("dim5_sub", "Kinesthetic"),
      icon: <Activity className="w-5 h-5" />,
      bgColor: "bg-orange-500 dark:bg-orange-400",
    },
    {
      name: getContent("dim6_name", "Nature Smart"),
      sub: getContent("dim6_sub", "Naturalistic"),
      icon: <Leaf className="w-5 h-5" />,
      bgColor: "bg-teal-600 dark:bg-teal-500",
    },
    {
      name: getContent("dim7_name", "Picture Smart"),
      sub: getContent("dim7_sub", "Spatial Intelligence"),
      icon: <ImageIcon className="w-5 h-5" />,
      bgColor: "bg-rose-600 dark:bg-rose-500",
    },
    {
      name: getContent("dim8_name", "Music Smart"),
      sub: getContent("dim8_sub", "Musical Intelligence"),
      icon: <Music className="w-5 h-5" />,
      bgColor: "bg-pink-600 dark:bg-pink-500",
    },
    {
      name: getContent("dim9_name", "People Smart"),
      sub: getContent("dim9_sub", "Interpersonal"),
      icon: <Users2 className="w-5 h-5" />,
      bgColor: "bg-indigo-600 dark:bg-indigo-500",
    },
    {
      name: getContent("dim10_name", "Self Smart"),
      sub: getContent("dim10_sub", "Intrapersonal"),
      icon: <UserCircle2 className="w-5 h-5" />,
      bgColor: "bg-violet-600 dark:bg-violet-500",
    },
  ];

  const leftDimensions = dimensions.slice(0, 5);
  const rightDimensions = dimensions.slice(5, 10);

  return (
    <section
      className="py-16 md:py-24 bg-white dark:bg-brand-dark/20 relative overflow-hidden"
      id="intelligence"
    >
      {/* Decorative dots background */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
        <div
          className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_2px_2px,currentColor_1px,transparent_0)] bg-[size:40px_40px] text-brand-dark dark:text-brand-light"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-12">
          <Heading
            smallTag={getContent("dim_tag", "The Intelligence Wheel")}
            title={getContent("dim_title", "Ten Dimensions of Human Genius")}
            subtitle={getContent("dim_subtitle", "MIWAY cultivates holistic development across all 10 core dimensions of intelligence.")}
            align="center"
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Side Items */}
          <div className="lg:col-span-3 space-y-4">
            {leftDimensions.map((dim, i) => (
              <div key={i}>
                <div className="p-5 rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 bg-brand-light/40 dark:bg-brand-dark/60 hover:bg-white dark:hover:bg-brand-dark hover:border-brand-red/20 dark:hover:border-brand-yellow/20 hover:shadow-md transition-all duration-300 group">
                  <div className="flex items-center justify-start lg:justify-end flex-row-reverse lg:flex-row gap-4 text-left lg:text-right">
                    <div>
                      <div className="text-sm font-bold uppercase tracking-wider font-heading text-brand-dark dark:text-brand-light">
                        {dim.name}
                      </div>
                      <div className="text-[10px] text-brand-dark/50 dark:text-brand-light/50 uppercase tracking-widest font-semibold">
                        {dim.sub}
                      </div>
                    </div>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${dim.bgColor} text-white flex-shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105`}>
                      {dim.icon}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Center Wheel */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-square mx-auto max-w-[550px]">
              <svg viewBox="0 0 520 520" className="w-full h-full text-brand-dark/15 dark:text-brand-light/15">
                <circle
                  cx="260"
                  cy="260"
                  r="240"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle
                  cx="260"
                  cy="260"
                  r="180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle
                  cx="260"
                  cy="260"
                  r="120"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />

                <g stroke="currentColor" strokeWidth="1.2">
                  {[...Array(10)].map((_, i) => (
                    <line
                      key={i}
                      x1="260"
                      y1="260"
                      x2={
                        260 + 240 * Math.cos(((i * 36 - 90) * Math.PI) / 180)
                      }
                      y2={
                        260 + 240 * Math.sin(((i * 36 - 90) * Math.PI) / 180)
                      }
                    />
                  ))}
                </g>

                {dimensions.map((dim, i) => {
                  const angle = ((i * 36 - 90) * Math.PI) / 180;
                  const x = 260 + 210 * Math.cos(angle);
                  const y = 260 + 210 * Math.sin(angle);
                  return (
                    <g key={i} className="group cursor-pointer">
                      <motion.circle
                        cx={x}
                        cy={y}
                        r="32"
                        className="fill-white dark:fill-brand-dark stroke-brand-dark/20 dark:stroke-brand-light/20 group-hover:stroke-brand-red dark:group-hover:stroke-brand-yellow transition-colors duration-300"
                        strokeWidth="1.5"
                        whileHover={{ r: 35, strokeWidth: 2 }}
                      />
                      <text
                        x={x}
                        y={y - 2}
                        textAnchor="middle"
                        fill="currentColor"
                        className="text-brand-dark dark:text-brand-light text-[8px] font-sans font-bold uppercase tracking-tighter pointer-events-none"
                      >
                        {dim.name.split(" ")[0]}
                      </text>
                      <text
                        x={x}
                        y={y + 8}
                        textAnchor="middle"
                        fill="currentColor"
                        className="text-brand-dark dark:text-brand-light text-[8px] font-sans font-bold uppercase tracking-tighter pointer-events-none"
                      >
                        {dim.name.split(" ")[1]}
                      </text>
                    </g>
                  );
                })}

                <circle
                  cx="260"
                  cy="260"
                  r="78"
                  fill="rgba(0,0,0,0.04)"
                  className="blur-md"
                />
                <circle
                  cx="260"
                  cy="260"
                  r="75"
                  className="fill-white dark:fill-brand-dark stroke-brand-dark/25 dark:stroke-brand-light/25"
                  strokeWidth="2.5"
                />
                <text
                  x="260"
                  y="250"
                  textAnchor="middle"
                  fill="currentColor"
                  className="text-sm font-sans font-semibold text-brand-red dark:text-brand-yellow"
                >
                  Every Child
                </text>
                <text
                  x="260"
                  y="275"
                  textAnchor="middle"
                  fill="currentColor"
                  className="text-md font-bold tracking-[0.1em] font-heading text-brand-dark dark:text-white"
                >
                  IS GENIUS
                </text>
              </svg>
            </div>
          </div>

          {/* Right Side Items */}
          <div className="lg:col-span-3 space-y-4">
            {rightDimensions.map((dim, i) => (
              <div key={i} >
                <div className="p-5 rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 bg-brand-light/40 dark:bg-brand-dark/60 hover:bg-white dark:hover:bg-brand-dark hover:border-brand-red/20 dark:hover:border-brand-yellow/20 hover:shadow-md transition-all duration-300 group">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${dim.bgColor} text-white flex-shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105`}>
                      {dim.icon}
                    </div>
                    <div>
                      <div className="text-sm font-bold uppercase tracking-wider font-heading text-brand-dark dark:text-brand-light">
                        {dim.name}
                      </div>
                      <div className="text-[10px] text-brand-dark/50 dark:text-brand-light/50 uppercase tracking-widest font-semibold">
                        {dim.sub}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TenDimensions;
