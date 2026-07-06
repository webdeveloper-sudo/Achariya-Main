"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";
import defaultBanner from "@/assets/images/campus/AASC-Build.jpg";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbBannerProps {
  title: string;
  backgroundImage?: string | any;
  breadcrumbs: BreadcrumbItem[];
  subtitle?: string;
}

export default function BreadcrumbBanner({
  title,
  backgroundImage,
  breadcrumbs,
  subtitle,
}: BreadcrumbBannerProps) {
  const safeImage = backgroundImage || defaultBanner;

  return (
    <section className="relative w-full h-[360px] md:h-[460px] lg:h-[500px] flex items-center justify-start text-white overflow-hidden font-sans">
      {/* Background Image using Next.js Image component */}
      <div className="absolute inset-0 z-0">
        <Image
          src={safeImage}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105"
        />
        {/* Dark radial and linear overlays for premium visual depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/60 z-10" />
        <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,_transparent_40%,_rgba(0,0,0,0.7)_100%) z-10" />
      </div>

      {/* Decorative Grid Overlay for modern aesthetic */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px] z-10 pointer-events-none" />

      {/* Content Container */}
      <div className="container mx-auto px-6 md:px-12 relative z-20 flex flex-col justify-center h-full max-w-7xl pt-8">
        <div className="space-y-4 max-w-3xl">
          {/* Animated Category / Tag decoration */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-flex items-center gap-2"
          >
            <span className="w-8 h-[2px] bg-brand-yellow rounded-full" />
            <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-brand-yellow font-sans">
              Achariya Initiatives
            </span>
          </motion.div>

          {/* Large Page Title */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-black uppercase tracking-tight leading-none drop-shadow-xl text-white"
          >
            {title}
          </motion.h1>

          {/* Subtitle */}
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-sm md:text-base lg:text-lg text-white/80 font-sans max-w-2xl leading-relaxed font-medium"
            >
              {subtitle}
            </motion.p>
          )}

          {/* Breadcrumb Navigation */}
          <motion.nav
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 md:gap-2 text-[11px] md:text-xs font-semibold tracking-wide text-white/70 pt-2"
          >
            <Link
              href="/"
              className="flex items-center gap-1 text-white/80 hover:text-brand-yellow transition-colors duration-200"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>

            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <div key={idx} className="flex items-center gap-1.5 md:gap-2">
                  <ChevronRight className="w-3 h-3 text-white/40 shrink-0" />
                  {isLast || !crumb.href ? (
                    <span className="text-brand-yellow font-bold uppercase truncate max-w-[200px] md:max-w-none">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="hover:text-brand-yellow transition-colors duration-200 text-white/80 truncate max-w-[200px] md:max-w-none"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </motion.nav>
        </div>
      </div>

      {/* SVG Wave Separator at bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] z-20 pointer-events-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="relative block w-[calc(100%+1.3px)] h-[40px] md:h-[60px] lg:h-[80px]"
        >
          <path
            d="M0,60 C480,125 960,5 1440,60 L1440,120 L0,120 Z"
            className="fill-brand-light/20 dark:fill-[#0c0c0c] transition-colors duration-300"
          />
        </svg>
      </div>
    </section>
  );
}
