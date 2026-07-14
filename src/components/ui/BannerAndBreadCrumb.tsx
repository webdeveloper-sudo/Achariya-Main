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
    <>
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

        {/* Title Centered */}
        <div className="relative z-20 text-center px-4 max-w-4xl">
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

      {/* Breadcrumbs Bar below the Banner */}
      <div className="w-full bg-brand-light/30 dark:bg-[#121212] border-b border-brand-dark/5 dark:border-white/5 py-4 px-6 md:px-10 font-sans">
        <div className="container mx-auto flex flex-wrap items-center gap-1.5 md:gap-2 text-xs md:text-sm font-bold tracking-wide text-brand-dark/65 dark:text-white/60">
          <Link href="/" className="hover:text-brand-red transition-colors duration-150">
            Home
          </Link>

          {pathnames.length > 0 && <span className="text-brand-dark/30 dark:text-white/30">/</span>}

          {pathnames.map((name, index) => {
            const isLast = index === pathnames.length - 1;
            const routePath = "/" + pathnames.slice(0, index + 1).join("/");
            const label = name.replace(/-/g, " ");

            return isLast ? (
              <span key={name} className="capitalize text-brand-red font-black">
                {label}
              </span>
            ) : (
              <span key={name} className="flex items-center gap-1.5 md:gap-2">
                <Link href={routePath} className="capitalize hover:text-brand-red transition-colors duration-150">
                  {label}
                </Link>
                <span className="text-brand-dark/30 dark:text-white/30">/</span>
              </span>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default BannerAndBreadCrumb;
