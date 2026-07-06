"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import type { Swiper as SwiperType } from "swiper";
import Image from "next/image";
import Heading from "@/components/ui/Heading";

import dummyStudent from "@/assets/images/cbse-achievers/dummy-student.png";
import redBg from "@/assets/images/bg/New-banner-BG.jpg";

// ───────────────────────────────────────────────────────────
// Data
// ───────────────────────────────────────────────────────────

interface AchieverItem {
  id: number;
  name: string;
  score: string;
  school: string;
  class: string;
}

const achievers: AchieverItem[] = [
  {
    id: 1,
    name: "Raveena S.",
    score: "98.8%",
    school: "CBSE Puducherry",
    class: "Class XII",
  },
  {
    id: 2,
    name: "Jenil Gandhi",
    score: "98.6%",
    school: "AIS Pondicherry",
    class: "Class XII",
  },
  {
    id: 3,
    name: "Dhruv Vishal",
    score: "98.4%",
    school: "AIS Chennai",
    class: "Class XII",
  },
  {
    id: 4,
    name: "Harshvardhan A.",
    score: "98.4%",
    school: "ASVM Villupuram",
    class: "Class XII",
  },
  {
    id: 5,
    name: "Ishita Agarwal",
    score: "98.4%",
    school: "AIS Cuddalore",
    class: "Class XII",
  },
  {
    id: 6,
    name: "Priya Ramesh",
    score: "98.2%",
    school: "ACET Campus",
    class: "Class XII",
  },
  {
    id: 7,
    name: "Arjun Naidu",
    score: "98.0%",
    school: "AIS Karikal",
    class: "Class XII",
  },
  {
    id: 8,
    name: "Sneha Kapoor",
    score: "97.8%",
    school: "CBSE Puducherry",
    class: "Class XII",
  },
  {
    id: 9,
    name: "Vikram T.",
    score: "97.6%",
    school: "AIS Pondicherry",
    class: "Class XII",
  },
  {
    id: 10,
    name: "Kavya Menon",
    score: "97.4%",
    school: "AIS Chennai",
    class: "Class XII",
  },
];

// ───────────────────────────────────────────────────────────
// Decorative Mountain
// ───────────────────────────────────────────────────────────

function MountainDecor() {
  return (
    <div className="absolute inset-x-0 bottom-0 pointer-events-none">
      <svg
        viewBox="0 0 300 48"
        preserveAspectRatio="none"
        className="h-12 w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 48 L70 16 L110 32 L160 8 L200 28 L250 12 L300 48 Z"
          fill="rgba(226,26,34,0.08)"
        />
        <path
          d="M0 48 L90 22 L130 36 L185 14 L230 34 L280 18 L300 48 Z"
          fill="rgba(226,26,34,0.05)"
        />
      </svg>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// Card
// ───────────────────────────────────────────────────────────

function AchieverCard({ achiever }: { achiever: AchieverItem }) {
  return (
    <div className="h-full px-1 pt-8 pb-2">
      <div className="relative flex h-full min-h-[220px] w-full overflow-visible rounded-2xl border border-brand-dark/6 bg-white shadow-md dark:border-brand-dark/40 dark:bg-brand-dark/80">
        {/* LEFT IMAGE */}
        <div className="relative w-[42%] flex-shrink-0">
          <div className="absolute inset-x-0 bottom-0 -top-6 overflow-hidden rounded-l-2xl">
            <Image
              src={dummyStudent}
              alt={achiever.name}
              fill
              priority={false}
              sizes="
                (max-width:640px) 80vw,
                (max-width:768px) 45vw,
                (max-width:1024px) 28vw,
                18vw
              "
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex min-w-0 flex-1 flex-col justify-center py-4 pl-3 pr-4">
          <h3 className="truncate font-heading text-sm font-black uppercase leading-snug tracking-tight text-brand-dark dark:text-brand-light/95 md:text-base">
            {achiever.name}
          </h3>

          <p className="mt-0.5 mb-3 truncate font-sans text-[10px] uppercase tracking-wider text-brand-dark/45 dark:text-brand-light/45">
            {achiever.school}
          </p>

          <div className="inline-flex self-start rounded-full bg-brand-red px-3 py-1 text-white shadow-sm">
            <span className="font-heading text-base font-black leading-none tracking-tight md:text-lg">
              {achiever.score}
            </span>
          </div>

          <p className="mt-2 font-mono text-[9px] uppercase tracking-widest text-brand-dark/35 dark:text-brand-light/35">
            {achiever.class}
          </p>
        </div>

        {/* STAR */}
        <div className="absolute right-2.5 top-2.5 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-brand-red shadow">
          <svg
            className="h-3 w-3 text-white"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>

        <MountainDecor />
      </div>
    </div>
  );
}

// ───────────────────────────────────────────────────────────
// Main Section
// ───────────────────────────────────────────────────────────

const CBSEachievers = () => {
  const [swiperRef, setSwiperRef] = useState<SwiperType | null>(null);

  return (
    <section
      style={{
        backgroundImage: `url(${redBg.src})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <section
        id="cbse-achievers"
        className="container mx-auto overflow-x-hidden py-16 md:py-16 scroll-mt-20"
      >
        <div className="container mx-auto px-6">
          <Heading
            smallTag="Academic Excellence"
            title="461 Students Scored Over 90% at CBSE Boards"
            align="center"
            tagColor="text-brand-gold"
            titleColor="text-brand-light"
            subtitleColor="text-white/80"
          />
        </div>

        {/* Carousel */}
        <div className="relative mt-6">
          {/* Previous */}
          <button
            onClick={() => swiperRef?.slidePrev()}
            aria-label="Previous achiever"
            className="absolute left-0 md:left-2 lg:left-3 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-brand-dark/40 text-white shadow-md backdrop-blur-sm transition hover:scale-110"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>

          {/* Next */}
          <button
            onClick={() => swiperRef?.slideNext()}
            aria-label="Next achiever"
            className="absolute right-0 md:right-2 lg:right-3 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-brand-dark/40 text-white shadow-md backdrop-blur-sm transition hover:scale-110"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>

          {/* IMPORTANT:
              - DO NOT use !px-10 on Swiper.
              - Padding belongs to the wrapper.
              - This fixes the horizontal overflow.
          */}
          <div className="px-10 md:px-12 lg:px-14 overflow-hidden">
            <Swiper
              modules={[Autoplay]}
              onSwiper={setSwiperRef}
              loop
              watchOverflow
              centeredSlides={false}
              autoplay={{
                delay: 2800,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              speed={700}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                  spaceBetween: 16,
                },

                640: {
                  slidesPerView: 2,
                  spaceBetween: 18,
                },

                768: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                },

                1024: {
                  slidesPerView: 4,
                  spaceBetween: 20,
                },

                1280: {
                  slidesPerView: 5,
                  spaceBetween: 22,
                },
              }}
              className="w-full overflow-visible pt-3 pb-3"
            >
              {achievers.map((achiever) => (
                <SwiperSlide key={achiever.id} className="!h-auto">
                  <AchieverCard achiever={achiever} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Bottom Badge */}

        {/*
        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-dark/8 bg-white px-6 py-2.5 shadow-sm dark:border-brand-dark/50 dark:bg-brand-dark/80">
            <div className="h-2 w-2 animate-pulse rounded-full bg-brand-red" />

            <span className="font-sans text-sm font-semibold text-brand-dark/70 dark:text-brand-light/70">
              <span className="font-black text-brand-red">461</span> students
              scored above <span className="font-black text-brand-red">90%</span>
              {" "}— CBSE Board 2024
            </span>
          </div>
        </div>
        */}
      </section>
    </section>
  );
};

export default CBSEachievers;
