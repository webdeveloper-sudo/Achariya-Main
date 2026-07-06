"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Heart, Globe2 } from 'lucide-react';
import Image from "next/image";
import Heading from '@/components/ui/Heading';

// Import custom image for the left side
import whyChooseImage from "@/assets/images/students/Why-achariya.jpg";

interface ParentChooseProps {
  content?: Record<string, string>;
}

const ParentChoose = ({ content = {} }: ParentChooseProps) => {
  const getContent = (key: string, fallback: string = "") => {
    return content[key] || fallback;
  };

  const reasons = [
    { 
      title: getContent("reason1_title", "Neuroscience-Backed"), 
      icon: Brain, 
      desc: getContent("reason1_desc", "Revisiting concepts with progressive complexity for deep cognitive retention."),
      bgColor: "bg-blue-600 dark:bg-blue-500",
      accentColor: "bg-blue-600 dark:bg-blue-400",
    },
    { 
      title: getContent("reason2_title", "Crafted with Love"), 
      icon: Heart, 
      desc: getContent("reason2_desc", "Built by educators who believe every child deserves to experience the joy of truly understanding something."),
      bgColor: "bg-pink-600 dark:bg-pink-500",
      accentColor: "bg-pink-600 dark:bg-pink-400",
    },
    { 
      title: getContent("reason3_title", "Globally Relevant"), 
      icon: Globe2, 
      desc: getContent("reason3_desc", "Designed for the international education market — timeless enough for today, visionary enough for tomorrow."),
      bgColor: "bg-teal-600 dark:bg-teal-500",
      accentColor: "bg-teal-600 dark:bg-teal-400",
    },
  ];

  return (
    <section className="py-16 md:py-24 container mx-auto px-6">
   
      

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-stretch">
        {/* Left Grid: Image stretching to match right side height */}
        <div className="relative p-20 w-full h-full lg:col-span-7 md:col-span-6 min-h-[300px] lg:min-h-full rounded-2xl overflow-hidden shadow-md">
          <Image
            src={whyChooseImage}
            alt="Why Choose MIWAY"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Right Grid: Stacked points */}
        <div className="lg:col-span-5 md:col-span-6 flex flex-col gap-6 justify-center">
            <Heading
          smallTag={getContent("choose_tag", "The MIWAY Difference")}
          title={getContent("choose_title", "Why Parents & Educators Choose MIWAY")}
          // subtitle={getContent("choose_subtitle", "A global standard in education, built to bring out the unique potential of every student.")}
          align="left"
        />
      
          {reasons.map((reason, i) => (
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
                <reason.icon
                  className="absolute -right-6 -bottom-6 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-300 text-brand-dark dark:text-white"
                  size={120}
                />

                <div
                  className={`w-12 h-12 rounded-full ${reason.bgColor} text-white flex items-center justify-center flex-shrink-0 shadow-md transition-transform duration-300 group-hover:scale-105`}
                >
                  <reason.icon size={22} />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-heading font-black text-brand-dark dark:text-brand-light mb-2 uppercase tracking-wide">
                    {reason.title}
                  </h3>

                  <p className="text-sm max-w-md leading-relaxed text-brand-dark/70 dark:text-brand-light/70 font-sans font-medium">
                    {reason.desc}
                  </p>

                  <div className="mt-4">
                    <div
                      className={`h-1 w-0 ${reason.accentColor} group-hover:w-full transition-all duration-700 rounded-full`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ParentChoose;