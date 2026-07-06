"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import defaultBanner from "@/assets/images/campus/AASC-Build.jpg";

interface BannerAndBreadCrumbProps {
  title?: string;
  img?: any;
}

const BannerAndBreadCrumb = ({ title = "Page Title", img }: BannerAndBreadCrumbProps) => {
  const pathname = usePathname();

  // Safe image handling (imported images are NOT strings)
  const safeImage = img || defaultBanner;

  // Breadcrumb path segments
  const pathnames = pathname.split("/").filter(Boolean);

  return (
    <section
      className="
        w-full 
        h-[260px] md:h-[320px]
        relative flex items-center justify-center text-white overflow-hidden
       font-sans
      "
    >
      {/* Background Image using Next.js Image component for maximum performance */}
      <div className="absolute inset-0 z-0">
        <Image
          src={safeImage}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Modern Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/80 via-brand-dark/45 to-brand-dark/80 z-10" />

      {/* Breadcrumb - Absolute top left */}
      <div
        className="
          absolute top-5 left-6 md:top-6 md:left-10
          text-xs md:text-sm font-semibold tracking-wide
          flex flex-wrap items-center gap-1.5 md:gap-2 z-20
        "
      >
        <Link href="/" className="hover:text-brand-red text-white/60 transition-colors duration-150">
          Home
        </Link>

        {pathnames.length > 0 && <span className="text-white/40">/</span>}

        {pathnames.map((name, index) => {
          const isLast = index === pathnames.length - 1;
          const routePath = "/" + pathnames.slice(0, index + 1).join("/");

          return isLast ? (
            <span key={name} className="capitalize text-brand-light font-bold">
              {name.replace(/-/g, " ")}
            </span>
          ) : (
            <span key={name} className="flex items-center gap-1.5 md:gap-2">
              <Link href={routePath} className="capitalize hover:text-brand-red transition-colors duration-150 text-white/60">
                {name.replace(/-/g, " ")}
              </Link>
              <span className="text-white/40">/</span>
            </span>
          );
        })}
      </div>

      {/* Title Centered */}
      <div className="relative z-20 text-center px-4 max-w-4xl mt-6">
        <h1
          className="
            text-3xl md:text-5xl lg:text-6xl
            font-heading font-black uppercase tracking-tight leading-none drop-shadow-xl
          "
        >
          {title}
        </h1>
        <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-brand-red shadow" />
      </div>
    </section>
  );
};

export default BannerAndBreadCrumb;
