"use client";

import React from "react";
import Heading from "@/components/ui/Heading";
import Image from "next/image";
import { CheckCircle } from "lucide-react";
import wowOverviewImg from "@/assets/images/students/Why-achariya.jpg";

const WowOverview = () => {
  return (
    <section className="py-16 md:py-24 container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Content */}
        <div className="lg:col-span-7 space-y-6">
          <Heading
            smallTag="Life Skills Curriculum"
            title="WOW in Me Program"
            align="left"
          />

          <p className="text-base md:text-lg text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed">
            &ldquo;WOW in Me&rdquo; is Achariya&rsquo;s signature life-skills curriculum designed for students from Grades 1 to 12. Developed in collaboration with MiWay Teaching Aids, this structured program goes far beyond traditional academics to build core capabilities.
          </p>

          <p className="text-base text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed">
            The curriculum is fully embedded into the regular school timetable, ensuring life skills are taught as an integral part of everyday education, rather than as an extra-curricular afterthought.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex gap-2 items-center text-sm font-sans text-brand-dark/85 dark:text-brand-light/95 font-semibold">
              <CheckCircle size={16} className="text-brand-red flex-shrink-0" />
              <span>Character & Value Building</span>
            </div>
            <div className="flex gap-2 items-center text-sm font-sans text-brand-dark/85 dark:text-brand-light/95 font-semibold">
              <CheckCircle size={16} className="text-brand-red flex-shrink-0" />
              <span>Critical Thinking Skills</span>
            </div>
            <div className="flex gap-2 items-center text-sm font-sans text-brand-dark/85 dark:text-brand-light/95 font-semibold">
              <CheckCircle size={16} className="text-brand-red flex-shrink-0" />
              <span>Financial Literacy training</span>
            </div>
            <div className="flex gap-2 items-center text-sm font-sans text-brand-dark/85 dark:text-brand-light/95 font-semibold">
              <CheckCircle size={16} className="text-brand-red flex-shrink-0" />
              <span>Communication Mechanics</span>
            </div>
          </div>
        </div>

        {/* Right Side: Stretched Image */}
        <div className="lg:col-span-5 relative w-full h-full min-h-[320px] lg:min-h-full rounded-2xl overflow-hidden shadow-md">
          <Image
            src={wowOverviewImg}
            alt="Life Skills Activities"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
};

export default WowOverview;
