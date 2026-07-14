"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import textureBg from "@/assets/images/bg/texture-bg.jpg";

interface BannerAndBreadCrumbWithImageProps {
  logoSrc: any;
  bgSrc?: any;
  logoAlt?: string;
  bannerAlt?: string;
}

const BannerAndBreadCrumbWithImage = ({
  logoSrc,
  bgSrc = textureBg,
  logoAlt = "Logo",
  bannerAlt = "Banner Image",
}: BannerAndBreadCrumbWithImageProps) => {
  const pathname = usePathname();
  const pathnames = pathname.split("/").filter(Boolean);

  return (
    <>
      <section
        className="
          w-full 
          h-[280px] md:h-[370px]
          relative flex items-center justify-center text-white overflow-hidden
          font-sans
        "
      >
        {/* Background Image using Next.js Image component */}
        <div className="absolute inset-0 z-0">
          <Image
            src={bgSrc}
            alt={bannerAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Center Image Logo */}
        <div className="relative z-20 text-center px-4 flex flex-col items-center justify-center">
          <Image
            src={logoSrc}
            alt={logoAlt}
            priority
            className="object-contain max-h-[245px] md:max-h-[290px] w-auto drop-shadow-xl"
          />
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

export default BannerAndBreadCrumbWithImage;
