"use client";

import React from "react";
import { motion } from "framer-motion";
import Heading from "@/components/ui/Heading";
import Image from "next/image";
import { Brain, Star, CheckCircle } from "lucide-react";
import academyOverviewImg from "@/assets/images/students/Why-achariya.jpg";

const IconOverview = () => {
  return (
    <section className="py-16 md:py-24 container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Text */}
        <div className="lg:col-span-7 space-y-6">
          <Heading
            smallTag="Flagship Intelligence Program"
            title="Developing Diverse Intelligences"
            align="left"
          />

          <p className="text-base md:text-lg text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed">
            ICON Academy is Achariya&rsquo;s flagship program designed to identify, nurture, and develop diverse forms of human intelligence. Rather than relying on standard academic assessments, we base our curriculum on Howard Gardner&rsquo;s renowned Multiple Intelligences theory.
          </p>

          <p className="text-base text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed">
            By offering specialized pathways and targeted training for each intelligence type, ICON Academy fosters the unique strengths of every child. Our goal is to develop well-rounded, confident individuals who are prepared for multi-dimensional, global futures.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="flex gap-3 items-start">
              <div className="w-6 h-6 rounded-full bg-brand-red text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle size={14} className="text-white" />
              </div>
              <div>
                <h4 className="text-sm font-heading font-bold text-brand-dark dark:text-brand-light uppercase tracking-wide">
                  Gardner&rsquo;s Framework
                </h4>
                <p className="text-xs text-brand-dark/60 dark:text-brand-light/60 font-sans mt-0.5">
                  Eight distinct intelligence pathways mapped for every child.
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="w-6 h-6 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle size={14} className="text-brand-dark" />
              </div>
              <div>
                <h4 className="text-sm font-heading font-bold text-brand-dark dark:text-brand-light uppercase tracking-wide">
                  Targeted Nurturing
                </h4>
                <p className="text-xs text-brand-dark/60 dark:text-brand-light/60 font-sans mt-0.5">
                  Personalized courses designed to help unique talents flourish.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Stretched image card */}
        <div className="lg:col-span-5 relative w-full h-full min-h-[320px] lg:min-h-full rounded-2xl overflow-hidden shadow-md">
          <Image
            src={academyOverviewImg}
            alt="Flagship Intelligence Training"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
};

export default IconOverview;
