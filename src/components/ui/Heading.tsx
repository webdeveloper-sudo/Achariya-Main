import React from "react";
import Image from "next/image";

// Import Line Divider Elements
import leftLine from "@/assets/images/line-elements/left-line.png";
import rightLine from "@/assets/images/line-elements/right-line.png";
import centerLine from "@/assets/images/line-elements/center-line.png";

export interface HeadingProps {
  smallTag?: string;
  title?: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  
  // Custom styling color classes
  tagColor?: string;
  titleColor?: string;
  subtitleColor?: string;
}

const Heading = ({
  smallTag,
  title,
  subtitle,
  align = "center",
  tagColor = "text-brand-dark/90 dark:text-brand-yellow",
  titleColor = " text-brand-red dark:text-white",
  subtitleColor = "text-brand-dark/60 dark:text-brand-light/60",
}: HeadingProps) => {
  const alignClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  const justifyClasses = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
  };

  const lineImage = {
    left: leftLine,
    center: centerLine,
    right: rightLine,
  }[align];

  // If there's no heading content, render nothing
  if (!smallTag && !title && !subtitle) return null;

  return (
    <div
      className={`flex flex-col ${alignClasses[align]} mb-6 max-w-5xl ${
        align === "center" ? "mx-auto" : align === "right" ? "ml-auto" : "mr-auto"
      }`}
    >
      {smallTag && (
        <span
          className={`text-xs font-bold font-mono tracking-widest uppercase mb-2 ${tagColor}`}
        >
          {smallTag}
        </span>
      )}
      
      {title && (
        <h2
          className={`text-3xl md:text-4xl ${align === "left" || align === "right" ? "max-w-xl" : "max-w-5xl"} font-black font-heading uppercase tracking-tight leading-tight ${titleColor}`}
        >
          {title}
        </h2>
      )}

      {/* Decorative Divider Line */}
      <div className={`flex w-full ${justifyClasses[align]} my-3 h-4`}>
        <Image
          src={lineImage}
          alt="Decorative divider line"
          className="h-full w-auto object-contain"
          height={16}
          unoptimized // ensures line images render pixel-perfect without compression distortions
        />
      </div>

      {subtitle && (
        <p
          className={`text-base md:text-[16px] font-medium leading-relaxed mt-2 ${subtitleColor}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default Heading;
