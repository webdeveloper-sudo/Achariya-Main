"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import type { Swiper as SwiperType } from "swiper";
import Image from "next/image";
import Link from "next/link";
import Heading from "@/components/ui/Heading";

// ─── Day School images (campus) ───
import dayImg1 from "@/assets/images/campus/AASC-Build-2.jpg";
import dayImg2 from "@/assets/images/campus/AASC-Build.jpg";
import dayImg3 from "@/assets/images/campus/ACET-build-2.jpg";
import dayImg4 from "@/assets/images/campus/ASM-VL1.jpg";
import dayImg5 from "@/assets/images/campus/TT-Building.jpg";
import dayImg6 from "@/assets/images/campus/campus-small.jpg";
import dayImg7 from "@/assets/images/campus/ssv-build-2.jpg";
import dayImg8 from "@/assets/images/campus/ssv-build.jpg";

// ─── Boarding School images (hostel) ───
import boardImg1 from "@/assets/images/hostel/Hostel-1.jpg";
import boardImg2 from "@/assets/images/hostel/Hostel-2.jpg";
import boardImg3 from "@/assets/images/hostel/Hostel-3.jpg";
import boardImg4 from "@/assets/images/hostel/Hostel-4.jpg";
import boardImg5 from "@/assets/images/hostel/Hostel-5.jpg";
import boardImg6 from "@/assets/images/hostel/Hostel-Banner.jpg";

const dayImages = [
  { src: dayImg1, alt: "Achariya Day School Campus" },
  { src: dayImg2, alt: "AASC Building" },
  { src: dayImg3, alt: "ACET Campus" },
  { src: dayImg4, alt: "ASM Campus" },
  { src: dayImg5, alt: "TT Building" },
  { src: dayImg6, alt: "Achariya Campus" },
  { src: dayImg7, alt: "SSV Campus" },
  { src: dayImg8, alt: "SSV Building" },
];

const boardingImages = [
  { src: boardImg1, alt: "Achariya Boarding School Hostel" },
  { src: boardImg2, alt: "Hostel Facilities" },
  { src: boardImg3, alt: "Boarding School Accommodation" },
  { src: boardImg4, alt: "Hostel Rooms" },
  { src: boardImg5, alt: "Boarding Life" },
  { src: boardImg6, alt: "Hostel Banner" },
];

// ─── Individual School Card ───
interface SchoolCardProps {
  title: string;
  statLabel: string;
  images: { src: any; alt: string }[];
  exploreLabel: string;
  exploreHref: string;
}

function SchoolCard({
  title,
  statLabel,
  images,
  exploreLabel,
  exploreHref,
}: SchoolCardProps) {
  const [swiperRef, setSwiperRef] = useState<SwiperType | null>(null);

  return (
    /* Card is purely the carousel — no separate title bar */
    <div className="relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group min-h-[420px] md:min-h-[500px]">

      {/* ── Carousel fills entire card ── */}
      <Swiper
        modules={[Autoplay, Navigation]}
        onSwiper={setSwiperRef}
        loop={true}
        allowTouchMove={true}
        slidesPerView={1}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        pagination={false}
        navigation={false}
        className="absolute inset-0 w-full h-full"
      >
        {images.map((img, idx) => (
          <SwiperSlide key={idx} className="relative w-full h-full">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority={idx === 0}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ── Top gradient for title readability ── */}
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/70 via-black/40 to-transparent z-10 pointer-events-none" />

      {/* ── Bottom gradient for button readability ── */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10 pointer-events-none" />

      {/* ── Stat + Title — absolute top center ── */}
      <div className="absolute top-0 inset-x-0 z-20 flex flex-col items-center text-center pt-6 px-4">
        {/* Small stat paragraph */}
        <span className="inline-block font-mono font-bold text-[11px] uppercase tracking-[0.2em] text-white/80 bg-black/20 border backdrop-blur-sm px-3 py-1 rounded-full mb-3">
          {statLabel}
        </span>
        {/* Card title */}
        <h3 className="font-heading font-black text-white text-xl md:text-3xl uppercase tracking-tight leading-tight drop-shadow-md">
          {title}
        </h3>
        <div className="mt-2 w-10 h-[2px] rounded-full bg-brand-red" />
      </div>

      {/* ── LEFT Arrow ── */}
      <button
        onClick={() => swiperRef?.slidePrev()}
        aria-label={`Previous ${title} slide`}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/20 text-white shadow-lg hover:scale-110 transition-transform duration-200 cursor-pointer"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      {/* ── RIGHT Arrow ── */}
      <button
        onClick={() => swiperRef?.slideNext()}
        aria-label={`Next ${title} slide`}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/20 text-white shadow-lg hover:scale-110 transition-transform duration-200 cursor-pointer"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/* ── Explore Button — absolute bottom center ── */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20">
        <Link
          href={exploreHref}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-brand-red hover:bg-brand-red-dark text-white font-sans font-bold text-xs md:text-sm uppercase tracking-wider rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
        >
          <span>{exploreLabel}</span>
          <svg
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}

// ─── Main Section Component ───
const DayAndBoardingSchools = () => {
  return (
    <section
      id="day-and-boarding-schools"
      className="py-16 md:py-24 bg-transparent scroll-mt-20"
    >
      <div className="container mx-auto px-6">
        {/* Centre Heading Section */}
        <Heading
          smallTag="Two Unique Experiences"
          title="Day & Boarding Schools"
          subtitle="ACHARIYA offers two distinct educational environments — vibrant day schools for daily learners and fully-equipped boarding schools for residential students. Both are designed to deliver world-class, holistic education."
          align="center"
        />

        {/* Two-Column Grid Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mt-8">
          {/* Day School Card */}
          <SchoolCard
            title="Achariya Day Schools"
            statLabel="110+ Campuses"
            images={dayImages}
            exploreLabel="Explore Day Schools"
            exploreHref="/day-schools"
          />

          {/* Boarding School Card */}
          <SchoolCard
            title="Achariya Boarding School"
            statLabel="Residential Excellence"
            images={boardingImages}
            exploreLabel="Explore Boarding Schools"
            exploreHref="/boarding-schools"
          />
        </div>
      </div>
    </section>
  );
};

export default DayAndBoardingSchools;