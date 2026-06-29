"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import type { Swiper as SwiperType } from "swiper";
import Image from "next/image";
import Heading from "@/components/ui/Heading";

import dummyStudent from "@/assets/images/cbse-achievers/dummy-student.png";

// ─── Data ───
interface AchieverItem {
  id: number;
  name: string;
  score: string;
  school: string;
  class: string;
}

const achievers: AchieverItem[] = [
  { id: 1,  name: "Raveena S.",      score: "98.8%", school: "CBSE Puducherry",  class: "Class XII" },
  { id: 2,  name: "Jenil Gandhi",    score: "98.6%", school: "AIS Pondicherry",  class: "Class XII" },
  { id: 3,  name: "Dhruv Vishal",    score: "98.4%", school: "AIS Chennai",      class: "Class XII" },
  { id: 4,  name: "Harshvardhan A.", score: "98.4%", school: "ASVM Villupuram",  class: "Class XII" },
  { id: 5,  name: "Ishita Agarwal",  score: "98.4%", school: "AIS Cuddalore",    class: "Class XII" },
  { id: 6,  name: "Priya Ramesh",    score: "98.2%", school: "ACET Campus",      class: "Class XII" },
  { id: 7,  name: "Arjun Naidu",     score: "98.0%", school: "AIS Karikal",      class: "Class XII" },
  { id: 8,  name: "Sneha Kapoor",    score: "97.8%", school: "CBSE Puducherry",  class: "Class XII" },
  { id: 9,  name: "Vikram T.",       score: "97.6%", school: "AIS Pondicherry",  class: "Class XII" },
  { id: 10, name: "Kavya Menon",     score: "97.4%", school: "AIS Chennai",      class: "Class XII" },
];

// ─── Decorative mountain peaks at card bottom ───
function MountainDecor() {
  return (
    <div className="absolute bottom-0 inset-x-0 pointer-events-none">
      <svg
        viewBox="0 0 300 48"
        preserveAspectRatio="none"
        className="w-full h-12"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Back peaks — lighter */}
        <path d="M0 48 L70 16 L110 32 L160 8 L200 28 L250 12 L300 48 Z" fill="rgba(226,26,34,0.08)" />
        {/* Front peaks — slightly darker */}
        <path d="M0 48 L90 22 L130 36 L185 14 L230 34 L280 18 L300 48 Z" fill="rgba(226,26,34,0.05)" />
      </svg>
    </div>
  );
}

// ─── Card: landscape layout — photo LEFT, text RIGHT ───
function AchieverCard({ achiever }: { achiever: AchieverItem }) {
  return (
    /*
      Outer wrapper adds top padding so the overflowing photo doesn't
      get clipped by the swiper slide container.
    */
    <div className="pt-6 pb-1 px-1 h-full">
      {/* Card — full height of slide */}
      <div className="relative flex flex-row rounded-2xl overflow-visible bg-white dark:bg-brand-dark/80 shadow-md border border-brand-dark/6 dark:border-brand-dark/40 h-full min-h-[220px]">

        {/* ── LEFT: Student photo — overflows top of card ── */}
        <div className="relative flex-shrink-0 w-[44%] self-stretch">
          {/*
            Photo container is slightly taller than the card — it rises
            above using negative top margin to produce the overflow effect.
          */}
          <div className="absolute -top-6 left-0 bottom-0 right-0 rounded-tl-2xl rounded-bl-2xl overflow-hidden">
            <Image
              src={dummyStudent}
              alt={achiever.name}
              fill
              sizes="(max-width: 768px) 40vw, 20vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* ── RIGHT: Text content ── */}
        <div className="flex flex-col justify-center pl-3 pr-4 py-4 flex-1 min-w-0">
          {/* Name */}
          <h3 className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-sm md:text-base uppercase tracking-tight leading-snug truncate">
            {achiever.name}
          </h3>

          {/* School */}
          <p className="font-sans text-[10px] text-brand-dark/45 dark:text-brand-light/45 uppercase tracking-wider mt-0.5 mb-3 truncate">
            {achiever.school}
          </p>

          {/* Score — red pill exactly like reference */}
          <div className="inline-flex items-center self-start bg-brand-red text-white rounded-full px-3 py-1 shadow-sm">
            <span className="font-heading font-black text-base md:text-lg leading-none tracking-tight">
              {achiever.score}
            </span>
          </div>

          {/* Class label */}
          <p className="font-mono text-[9px] uppercase tracking-widest text-brand-dark/35 dark:text-brand-light/35 mt-2">
            {achiever.class}
          </p>
        </div>

        {/* Star badge — top right */}
        <div className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full bg-brand-red shadow flex items-center justify-center">
          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>

        {/* Mountain decoration */}
        <MountainDecor />
      </div>
    </div>
  );
}

// ─── Main section ───
const CBSEachievers = () => {
  const [swiperRef, setSwiperRef] = useState<SwiperType | null>(null);

  return (
    <section
      id="cbse-achievers"
      className="py-16 md:py-24 container mx-auto bg-transparent overflow-hidden scroll-mt-20"
    >
      <div className="container mx-auto px-6">
        <Heading
          smallTag="Academic Excellence"
          title="461 Students Scored Over 90% at CBSE Boards"
          subtitle="Celebrating our students who achieved extraordinary results at the CBSE Board Examinations and brought laurels to the Achariya family."
          align="center"
        />
      </div>

      {/* Carousel wrapper */}
      <div className="relative mt-6">
        {/* Left arrow */}
        <button
          onClick={() => swiperRef?.slidePrev()}
          aria-label="Previous achiever"
          className="absolute left-1 md:left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-brand-red text-white shadow-md hover:scale-110 transition-transform duration-200 cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        {/* Right arrow */}
        <button
          onClick={() => swiperRef?.slideNext()}
          aria-label="Next achiever"
          className="absolute right-1 md:right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-brand-red text-white shadow-md hover:scale-110 transition-transform duration-200 cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        <Swiper
          modules={[Autoplay]}
          onSwiper={setSwiperRef}
          loop={true}
          autoplay={{ delay: 2800, disableOnInteraction: false }}
          pagination={false}
          breakpoints={{
            320:  { slidesPerView: 1,   spaceBetween: 16 },
            768:  { slidesPerView: 3,   spaceBetween: 20 },
            1024: { slidesPerView: 4,   spaceBetween: 20 },
            1280: { slidesPerView: 5,   spaceBetween: 20 },
          }}
          className="w-full !px-10"
        >
          {achievers.map((achiever) => (
            <SwiperSlide key={achiever.id} className="!h-auto">
              <AchieverCard achiever={achiever} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Bottom badge */}
      <div className="flex justify-center mt-8">
        <div className="inline-flex items-center gap-2.5 px-6 py-2.5 bg-white dark:bg-brand-dark/80 border border-brand-dark/8 dark:border-brand-dark/50 rounded-full shadow-sm">
          <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
          <span className="font-sans font-semibold text-sm text-brand-dark/70 dark:text-brand-light/70">
            <span className="font-black text-brand-red">461</span> students scored above{" "}
            <span className="font-black text-brand-red">90%</span> — CBSE Board 2024
          </span>
        </div>
      </div>
    </section>
  );
};

export default CBSEachievers;