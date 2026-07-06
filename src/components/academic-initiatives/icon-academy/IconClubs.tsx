"use client";

import React from "react";
import { motion } from "framer-motion";
import Heading from "@/components/ui/Heading";
import { Briefcase, BrainCircuit, Rocket, CheckCircle } from "lucide-react";

const IconClubs = () => {
  return (
    <section className="py-16 md:py-24 container mx-auto px-6">
      <div className="mb-12">
        <Heading
          smallTag="Specialized Integration"
          title="Clubs & Action Groups"
          subtitle="Unique clubs designed to build specific executive functions and real-world skills."
          align="center"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        {/* JAIHO Club Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col p-8 rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 bg-white dark:bg-brand-dark/80 shadow-md hover:shadow-lg transition-shadow duration-300 relative overflow-hidden"
        >
          <div className="absolute top-4 right-4 text-brand-red/10">
            <Briefcase size={120} strokeWidth={1} />
          </div>

          <div className="w-12 h-12 rounded-full bg-brand-red text-white flex items-center justify-center mb-6 shadow-sm">
            <Briefcase size={24} />
          </div>

          <h3 className="text-xl font-heading font-extrabold text-brand-dark dark:text-brand-light uppercase tracking-wide mb-3">
            JAIHO Clubs
          </h3>

          <p className="text-sm md:text-base text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed mb-6 flex-1">
            Integrating entrepreneurship and financial literacy into daily school life. JAIHO clubs present students with weekly challenges, encouraging them to pitch models and solve real market problems.
          </p>

          <div className="space-y-3 pt-4 border-t border-brand-dark/5 dark:border-brand-light/10">
            {[
              "Building raw business acumen early.",
              "Incubation and business model training.",
              "Promoting leadership and financial literacy.",
            ].map((point, index) => (
              <div key={index} className="flex gap-3 items-center text-sm font-sans text-brand-dark/85 dark:text-brand-light/95 font-medium">
                <CheckCircle size={15} className="text-brand-red flex-shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Dasavadhani Club Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col p-8 rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 bg-white dark:bg-brand-dark/80 shadow-md hover:shadow-lg transition-shadow duration-300 relative overflow-hidden"
        >
          <div className="absolute top-4 right-4 text-brand-gold/10">
            <BrainCircuit size={120} strokeWidth={1} />
          </div>

          <div className="w-12 h-12 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center mb-6 shadow-sm">
            <BrainCircuit size={24} />
          </div>

          <h3 className="text-xl font-heading font-extrabold text-brand-dark dark:text-brand-light uppercase tracking-wide mb-3">
            Dasavadhani Clubs
          </h3>

          <p className="text-sm md:text-base text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed mb-6 flex-1">
            Focusing on concentration and multitasking capabilities. Based on traditional Indian concentration drills, students learn to execute multiple complex intellectual tasks simultaneously.
          </p>

          <div className="space-y-3 pt-4 border-t border-brand-dark/5 dark:border-brand-light/10">
            {[
              "Developing memory and concentration skills.",
              "Training the brain to multitask efficiently.",
              "Interactive traditional focus exercises.",
            ].map((point, index) => (
              <div key={index} className="flex gap-3 items-center text-sm font-sans text-brand-dark/85 dark:text-brand-light/95 font-medium">
                <CheckCircle size={15} className="text-brand-gold flex-shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default IconClubs;
