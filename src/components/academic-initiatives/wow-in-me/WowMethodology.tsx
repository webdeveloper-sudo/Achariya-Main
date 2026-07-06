"use client";

import React from "react";
import { motion } from "framer-motion";
import Heading from "@/components/ui/Heading";
import { Award, ShieldCheck, HeartHandshake, Compass } from "lucide-react";

const WowMethodology = () => {
  const steps = [
    {
      title: "Personalized Assessments",
      desc: "Utilizing brain mapping (BMIT) and personality profiling (MBTI) to customize developmental pathways.",
      icon: Compass,
      color: "bg-blue-600 dark:bg-blue-500",
    },
    {
      title: "Trained WOW Educators",
      desc: "Delivered exclusively by certified life-skill teachers who specialize in student counseling and values.",
      icon: ShieldCheck,
      color: "bg-pink-600 dark:bg-pink-500",
    },
    {
      title: "Timetable Integration",
      desc: "Structured as 20 hours of instruction per grade per year, built as a core life curriculum class.",
      icon: Award,
      color: "bg-teal-600 dark:bg-teal-500",
    },
  ];

  return (
    <section className="py-16 md:py-24 container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Overview */}
        <div className="lg:col-span-5 space-y-6">
          <Heading
            smallTag="Academic Pedagogy"
            title="Scientific Methodology"
            align="left"
          />

          <p className="text-base md:text-lg text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed">
            The WOW in Me program is grounded in scientific research. By utilizing psychological profiling tools and dedicated mentors, we ensure that character development is personalized, measurable, and continuous.
          </p>
          
          <div className="flex gap-4 items-center p-6 rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 bg-brand-light/30 dark:bg-brand-dark/60">
            <div className="w-12 h-12 rounded-full bg-brand-red text-white flex items-center justify-center flex-shrink-0 shadow-sm">
              <HeartHandshake size={22} />
            </div>
            <div>
              <h4 className="text-sm font-heading font-extrabold text-brand-dark dark:text-brand-light uppercase tracking-wide">
                MI Theory Alignment
              </h4>
              <p className="text-xs text-brand-dark/60 dark:text-brand-light/60 font-sans mt-0.5">
                Every learning module maps directly to Gardner&rsquo;s Multiple Intelligences profiles.
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Methodology details */}
        <div className="lg:col-span-7 space-y-4">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="relative p-6 flex flex-row items-start gap-5 rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 bg-white dark:bg-brand-dark/80 shadow-md hover:shadow-lg hover:border-brand-red/20 dark:hover:border-brand-yellow/20 transition-all duration-300 overflow-hidden">
                {/* Watermark Icon */}
                <step.icon
                  className="absolute -right-6 -bottom-6 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-300 text-brand-dark dark:text-white"
                  size={120}
                />

                <div
                  className={`w-12 h-12 rounded-full ${step.color} text-white flex items-center justify-center flex-shrink-0 shadow-md transition-transform duration-300 group-hover:scale-105`}
                >
                  <step.icon size={22} />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-heading font-extrabold text-brand-dark dark:text-brand-light mb-1.5 uppercase tracking-wide">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-brand-dark/70 dark:text-brand-light/70 font-sans font-medium">
                    {step.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WowMethodology;
