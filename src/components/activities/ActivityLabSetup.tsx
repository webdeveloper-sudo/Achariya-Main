"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";
import { LabSetupItem } from "@/data/activitiesData";
import Heading from "../ui/Heading";

interface ActivityLabSetupProps {
  activityName: string;
  labSetupImage: { url: string; caption: string };
  labSetupIntro: string;
  labSetupItems: LabSetupItem[];
  labSetupOutro: string;
}

const getLabIcon = (title: string, index: number) => {
  const t = title.toLowerCase();
  if (t.includes("coach") || t.includes("mentor") || t.includes("expert")) {
    return <Icons.GraduationCap className="w-5 h-5 text-brand-red dark:text-brand-yellow" />;
  }
  if (
    t.includes("infra") ||
    t.includes("field") ||
    t.includes("studio") ||
    t.includes("setup") ||
    t.includes("stage") ||
    t.includes("room")
  ) {
    return <Icons.Building className="w-5 h-5 text-brand-red dark:text-brand-yellow" />;
  }
  if (t.includes("tournament") || t.includes("competitive") || t.includes("expo") || t.includes("particip")) {
    return <Icons.Trophy className="w-5 h-5 text-brand-red dark:text-brand-yellow" />;
  }
  if (t.includes("team") || t.includes("sportsman") || t.includes("collaborat") || t.includes("respect")) {
    return <Icons.Users className="w-5 h-5 text-brand-red dark:text-brand-yellow" />;
  }
  if (t.includes("sound") || t.includes("acoustic") || t.includes("audio") || t.includes("mic")) {
    return <Icons.Volume2 className="w-5 h-5 text-brand-red dark:text-brand-yellow" />;
  }
  if (t.includes("light") || t.includes("console") || t.includes("spotlight")) {
    return <Icons.Lightbulb className="w-5 h-5 text-brand-red dark:text-brand-yellow" />;
  }
  if (t.includes("loom") || t.includes("dye") || t.includes("embroid") || t.includes("wash") || t.includes("pattern")) {
    return <Icons.Scissors className="w-5 h-5 text-brand-red dark:text-brand-yellow" />;
  }

  const icons = [Icons.ShieldCheck, Icons.Sliders, Icons.Sparkles, Icons.Target];
  const IconComponent = icons[index % icons.length];
  return <IconComponent className="w-5 h-5 text-brand-red dark:text-brand-yellow" />;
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
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
};

export default function ActivityLabSetup({
  activityName,
  labSetupImage,
  labSetupIntro,
  labSetupItems,
  labSetupOutro,
}: ActivityLabSetupProps) {
  return (
    <section className="bg-brand-light/10 dark:bg-[#111] py-12 border-t border-brand-dark/5 dark:border-white/5 relative overflow-hidden">
      <div className="container mx-auto ">

        {/* Centered subtitle, title and red bar underline */}
       <Heading smallTag="Facility Setup" title={`Our ${activityName} Lab Setup`}/>

        {/* Split grid columns (checklist and image side-by-side) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: List of items with red outline/soft containers */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-4"
            >
              {labSetupItems.map((item, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="flex gap-4 px-4 py-2 max-w-2xl bg-white dark:bg-[#131313] border border-brand-dark/5 dark:border-white/5 rounded-2xl transition-all duration-200 group"
                >
                  {/* Icon container with border/outline matching the template */}
                  <div className="w-10 h-10 rounded-xl bg-brand-red/5 dark:bg-brand-yellow/5 border border-brand-red/10 dark:border-brand-yellow/10 flex items-center justify-center shrink-0">
                    {getLabIcon(item.title, idx)}
                  </div>
                  <div className="space-y-1 flex flex-col justify-center">
                    <h4 className="font-heading font-semibold text-xl uppercase tracking-wider text-brand-dark dark:text-white leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-[14px] text-brand-dark/70 leading-relaxed ">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Classroom setup image with overlay details */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="relative">
              {/* Image Container with rounded corners */}
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-brand-dark/10 dark:border-white/10 shadow-lg">
                <Image
                  src={labSetupImage.url}
                  alt={`${activityName} Setup`}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-103"
                  sizes="(max-w-1024px) 100vw, 30vw"
                />
              </div>
            </div>

            {/* Caption Text below image */}
            <p className="text-[11px] text-brand-dark/50 dark:text-white/50 font-sans italic text-center font-bold px-4 leading-relaxed">
              {labSetupImage.caption}
            </p>
          </motion.div>
        </div>

        {/* Bottom Centered Outro and Pill CTA Button */}
        {/* <div className="max-w-3xl mx-auto text-center mt-12 space-y-8">
          <p className="text-xs text-brand-dark/70 dark:text-white/60 leading-relaxed font-semibold max-w-2xl mx-auto">
            {labSetupOutro}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="flex justify-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-3.5 bg-brand-red hover:bg-brand-red-dark text-white text-xs uppercase font-sans font-black tracking-widest rounded-full transition-all duration-300 hover:scale-[1.03] shadow-md shadow-brand-red/10 group cursor-pointer"
            >
              <span>Explore the {activityName} Activity</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div> */}

      </div>
    </section>
  );
}
