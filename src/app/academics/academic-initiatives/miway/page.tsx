"use client";

import React from "react";
import Image from "next/image";

// Import custom background banner and logo image
import technologyBanner from "@/assets/images/bg/texture-bg.jpg";
import miwayLogo from "@/assets/images/assosiates-logo/Miway.png";
import redBg from "@/assets/images/bg/New-banner-BG.jpg";

// Import reusable banner component
import BannerAndBreadCrumbWithImage from "@/components/ui/BannerAndBreadCrumbWithImage";

import OurPhilosophy from "@/components/academic-initiatives/miway/OurPhilosophy";
import EightPillars from "@/components/academic-initiatives/miway/EightPillars";
import ParentChoose from "@/components/academic-initiatives/miway/ParentChoose";
import TenDimensions from "@/components/academic-initiatives/miway/TenDimensions";
import OurEnvironment from "@/components/academic-initiatives/miway/OurEnvironment";
import Testimonials from "@/components/academic-initiatives/miway/Testimonials";
import Link from "next/link";
import Button from "@/components/ui/Button";

import ctaImage from "@/assets/images/cbse-achievers/dummy-student.png"

const Page = () => {
  return (
    <div className="min-h-screen bg-brand-light dark:bg-brand-dark/95">
      {/* Reusable Banner & Breadcrumb Component */}
      <BannerAndBreadCrumbWithImage
        logoSrc={miwayLogo}
        bgSrc={technologyBanner}
        logoAlt="MIWAY Logo"
      />

      {/* Philosophy Section */}
      <div className="bg-white dark:bg-brand-dark/60">
        <OurPhilosophy />
      </div>

      {/* Eight Pillars Section */}
      <div>
        <EightPillars />
      </div>

      {/* Why Choose MIWAY Section */}
      <div className="bg-white dark:bg-brand-dark/60">
        <ParentChoose />
      </div>

      {/* Ten Dimensions Wheel Section */}
      <div>
        <TenDimensions />
      </div>

      {/* Environment Section */}
      <div className="bg-white dark:bg-brand-dark/60">
        <OurEnvironment />
      </div>

      {/* Testimonials Section */}
      <div>
        <Testimonials />
      </div>

      <hr className="container border-gray-200 mx-auto"/>

      {/* CTA Section */}
      <section className="pt-20 pb-12 md:pt-36 md:pb-16 container mx-auto px-6 overflow-visible">
        <div className="max-w-5xl mx-auto relative border border-white/10 rounded-3xl shadow-2xl overflow-visible">
          {/* Rounded clipped background and overlay container */}
          <div
            className="absolute inset-0 rounded-3xl overflow-hidden z-0"
            style={{
              backgroundImage: `url(${redBg.src})`,
              backgroundPosition: "center",
              backgroundSize: "cover",
            }}
          >
            {/* Subtle red tint overlay for premium contrast */}
            <div className="absolute inset-0 bg-brand-red-dark/20 z-0" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch p-8 md:p-12 relative z-10 overflow-visible">
            {/* Left side: Content (Col span 8) */}
            <div className="md:col-span-8 space-y-5 text-left relative z-10 py-6 md:py-8">
              <h3 className="text-2xl md:text-3.5xl font-heading font-extrabold text-white leading-tight uppercase tracking-wider">
                Get to Know More About MIWAY
              </h3>
              <p className="text-sm md:text-base text-white/95 font-sans font-medium max-w-xl leading-relaxed">
                Discover how the neuroscience-backed MIWAY curriculum and intelligent tools shape young minds into innovative, well-rounded leaders.
              </p>
              <div className="pt-2">
                <Link
                  href="https://miway.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-[#FCED09] hover:bg-[#e6d808] text-brand-dark font-sans font-extrabold text-xs md:text-sm uppercase tracking-widest rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
                >
                  Visit Official Website
                </Link>
              </div>
            </div>

            {/* Right side: PNG Image (Col span 4) overflowing top/bottom with circled bg layers */}
            <div className="md:col-span-4 flex justify-center md:justify-end overflow-visible relative min-h-[300px] md:min-h-0">
              {/* Concentric circled bg layers */}
              <div className="absolute top-1/2 left-1/2 md:left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-white/5 pointer-events-none z-0" />
              <div className="absolute top-1/2 left-1/2 md:left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full bg-white/8 pointer-events-none z-0" />
              <div className="absolute top-1/2 left-1/2 md:left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] rounded-full bg-white/12 pointer-events-none z-0" />

              {/* Student Image container positioned absolutely at the bottom edge */}
              <div className="md:absolute md:bottom-0 md:right-4 w-[280px] md:w-[520px] h-[380px] md:h-[450px] z-10 overflow-visible flex items-end">
                <Image
                  src={ctaImage}
                  alt="Student Image"
                  className="object-contain object-bottom w-full h-full drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;
