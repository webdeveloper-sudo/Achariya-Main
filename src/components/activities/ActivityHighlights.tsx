"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import * as Icons from "lucide-react";
import { Highlight } from "@/data/activitiesData";
import Heading from "../ui/Heading";

interface ActivityHighlightsProps {
  activityName: string;
  highlightsTitle: string;
  highlightsImage: { url: string; caption: string };
  highlights: Highlight[];
}

const getHighlightIcon = (title: string, index: number) => {
  const t = title.toLowerCase();
  if (t.includes("induction") || t.includes("acclimatiz")) return <Icons.Compass className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("management") || t.includes("discipline")) return <Icons.Sliders className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("communicat") || t.includes("relationship")) return <Icons.MessageSquare className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("training") || t.includes("new")) return <Icons.UserPlus className="w-5 h-5 text-white dark:text-brand-dark" />;
  
  const icons = [Icons.BookOpen, Icons.Sparkles, Icons.Award, Icons.CheckCircle];
  const IconComponent = icons[index % icons.length];
  return <IconComponent className="w-5 h-5 text-white dark:text-brand-dark" />;
};

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
};

export default function ActivityHighlights({
  activityName,
  highlightsTitle,
  highlightsImage,
  highlights,
}: ActivityHighlightsProps) {
  return (
    <section className="bg-brand-light/10 dark:bg-[#111] py-20 border-y border-brand-dark/5 dark:border-white/5 relative overflow-hidden">
      <div className="container mx-auto">
        
        {/* Split grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Card List representing Highlights */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            className="lg:col-span-6 space-y-4 mx-auto px-6 flex flex-col justify-center w-full"
          >
            <Heading smallTag="Highlights" align="center" title={highlightsTitle} />

            {(highlights || []).map((highlight, idx) => (
             <div className="bg-white rounded-2xl border border-brand-red/20">
               <motion.div
                key={idx}
                variants={itemVariants}
                className="flex gap-5 p-5 w-full   transition-all duration-200 shadow-xs hover:shadow-md group"
              >
                {/* Red circle with white icon on the left */}
                <div className="w-12 h-12 rounded-full bg-brand-red dark:bg-brand-yellow flex items-center justify-center shrink-0 border border-brand-red/10 dark:border-brand-yellow/10 shadow-xs">
                  {getHighlightIcon(highlight.title, idx)}
                </div>

                {/* Title and Description on the right */}
                <div className="space-y-1 justify-center flex flex-col">
                  <h4 className="font-heading font-semibold text-xl uppercase tracking-wider text-brand-dark dark:text-white leading-snug">
                    {highlight.title}
                  </h4>
                  <p className="text-[14px] text-brand-dark/65 dark:text-brand-light/65 leading-relaxed">
                    {highlight.desc}
                  </p>
                </div>
              </motion.div>
             </div>
            ))}
          </motion.div>

          {/* Right Column: Image with Red Dotted Grid behind top-left */}
          <div className="lg:col-span-6 flex flex-col h-full">
            <div className="relative flex-1 min-h-[300px] md:min-h-[400px] lg:min-h-0">
              {/* Red dotted grid overlay behind top-left corner */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-[radial-gradient(#e21a22_2.5px,transparent_2.5px)] dark:bg-[radial-gradient(#fff200_2.5px,transparent_2.5px)] bg-[size:10px_10px] opacity-40 -z-10" />
              
              {/* Image Frame Container */}
              <div className="absolute inset-0 rounded-xl overflow-hidden border border-brand-dark/10 dark:border-white/10 shadow-lg group">
                <Image
                  src={highlightsImage.url}
                  alt={activityName}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-w-1024px) 100vw, 40vw"
                />
              </div>
            </div>
            
            {/* Caption text below image */}
            <p className="text-[11px] text-brand-dark/50 dark:text-brand-light/50 font-sans italic text-center font-bold px-4 mt-3">
              {highlightsImage.caption}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
