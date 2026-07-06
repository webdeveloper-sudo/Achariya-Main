"use client";

import React from "react";
import { motion } from "framer-motion";
import Heading from "@/components/ui/Heading";
import { Target, Lightbulb, Compass, Award } from "lucide-react";

const JaihoOverview = () => {
  const acronymItems = [
    { letter: "J", word: "Journey", desc: "A continuous learning pathway of growth.", icon: Compass, color: "bg-brand-red" },
    { letter: "A", word: "Achieve", desc: "Setting high goals and reaching milestones.", icon: Target, color: "bg-brand-gold text-brand-dark" },
    { letter: "I", word: "Inspire", desc: "Leading others by example and vision.", icon: Award, color: "bg-brand-red" },
    { letter: "H", word: "Harness", desc: "Utilizing resources and inner potentials.", icon: Lightbulb, color: "bg-brand-gold text-brand-dark" },
    { letter: "O", word: "Opportunities", desc: "Creating and seizing business avenues.", icon: Target, color: "bg-brand-red" },
  ];

  return (
    <section className="py-16 md:py-24 container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Title and Intro */}
        <div className="lg:col-span-6 space-y-6">
          <Heading
            smallTag="Entrepreneurship & Financial Literacy"
            title="JAIHO Academic Initiative"
            align="left"
          />
          <p className="text-base md:text-lg text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed">
            JAIHO (&ldquo;Journey to Achieve, Inspire, Harness Opportunities&rdquo;) is Achariya&rsquo;s premier entrepreneurship and financial-literacy initiative. The program is designed to cultivate a culture where students do not just aim to be job seekers, but become innovators, creators, and entrepreneurs of tomorrow.
          </p>
          <div className="p-6 rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 bg-brand-light/30 dark:bg-brand-dark/60">
            <h4 className="text-lg font-heading font-extrabold text-brand-red dark:text-brand-yellow uppercase mb-2">
              Our Primary Objective
            </h4>
            <p className="text-sm md:text-base text-brand-dark/80 dark:text-brand-light/95 font-sans font-medium">
              We empower young minds by providing them with the necessary mentorship, incubation support, and practical training to turn raw ideas into viable startup models.
            </p>
          </div>
        </div>

        {/* Right column: Acronym Breakdown */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-xl font-heading font-extrabold text-brand-dark dark:text-white uppercase tracking-wider mb-6">
            Deconstruction of JAIHO
          </h3>
          <div className="space-y-3">
            {acronymItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl border border-brand-dark/5 dark:border-brand-dark/30 bg-white dark:bg-brand-dark/80 shadow-xs hover:border-brand-red/20 dark:hover:border-brand-yellow/20 transition-all duration-300"
              >
                <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-heading font-extrabold text-lg text-white ${item.color}`}>
                  {item.letter}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-heading font-bold text-brand-dark dark:text-brand-light text-sm uppercase tracking-wide">
                    {item.word}
                  </h4>
                  <p className="text-xs text-brand-dark/60 dark:text-brand-light/60 truncate font-sans">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JaihoOverview;
