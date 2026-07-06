"use client";

import React from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import * as Icons from "lucide-react";
import { Benefit } from "@/data/activitiesData";
import Heading from "../ui/Heading";

interface ActivityOverviewProps {
  category: string;
  iconName: string;
  heroTitle: string;
  whyBeneficial: Benefit[];
}

const getBenefitIcon = (title: string, index: number) => {
  const t = title.toLowerCase();
  if (t.includes("team") || t.includes("social") || t.includes("collaborat") || t.includes("friend")) {
    return <Icons.Users className="w-5 h-5" />;
  }
  if (
    t.includes("health") ||
    t.includes("somatic") ||
    t.includes("physical") ||
    t.includes("motor") ||
    t.includes("stamina")
  ) {
    return <Icons.Activity className="w-5 h-5" />;
  }
  if (t.includes("focus") || t.includes("discipline") || t.includes("patience") || t.includes("target")) {
    return <Icons.Target className="w-5 h-5" />;
  }
  if (t.includes("cognitive") || t.includes("brain") || t.includes("mind") || t.includes("think") || t.includes("understanding")) {
    return <Icons.Brain className="w-5 h-5" />;
  }
  if (t.includes("express") || t.includes("speak") || t.includes("public") || t.includes("voice")) {
    return <Icons.Mic className="w-5 h-5" />;
  }
  if (t.includes("cultur") || t.includes("appreciat") || t.includes("sustain") || t.includes("eco")) {
    return <Icons.Globe className="w-5 h-5" />;
  }

  // Fallback list of icons based on index
  const icons = [Icons.Target, Icons.Brain, Icons.Users, Icons.Heart];
  const IconComponent = icons[index % icons.length];
  return <IconComponent className="w-5 h-5" />;
};

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
};

export default function ActivityOverview({
  category,
  iconName,
  heroTitle,
  whyBeneficial,
}: ActivityOverviewProps) {
  return (
    <section className="container mx-auto py-16 relative">
      {/* Back button at the top-left */}
      <div className="mb-10">
        <Link
          href="/trending-achariya/activities"
          className="inline-flex items-center gap-2 px-5 py-2 border border-brand-red/30 hover:border-brand-red text-brand-red dark:border-brand-yellow/30 dark:hover:border-brand-yellow dark:text-brand-yellow rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:bg-brand-red/5 dark:hover:bg-brand-yellow/5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Activities</span>
        </Link>
      </div>

      {/* Header section with Centered Overview Subtitle and Main Title */}
     <Heading title={heroTitle} smallTag="Overview" align="center"/>
      {/* Benefits grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-2"
      >
        {whyBeneficial.map((benefit, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            whileHover={{ y: -8, scale: 1.02 }}
            className="p-8 bg-white dark:bg-[#131313] border border-brand-dark/20 dark:border-white/5 rounded-xl relative overflow-hidden shadow-xs hover:shadow-xl hover:shadow-brand-red/5 hover:border-brand-red/20 dark:hover:border-brand-yellow/20 transition-all duration-300 group"
          >
            <div className="space-y-4">
              {/* Red circular container with custom Lucide icon inside */}
              <div className="w-12 h-12 rounded-full bg-brand-red/5 dark:bg-brand-yellow/5 text-brand-red dark:text-brand-yellow flex items-center justify-center border border-brand-red/10 dark:border-brand-yellow/10 group-hover:bg-brand-red group-hover:text-white dark:group-hover:bg-brand-yellow dark:group-hover:text-brand-dark transition-all duration-300">
                {getBenefitIcon(benefit.title, idx)}
              </div>

              <div className="space-y-2">
                <h3 className="font-heading font-semibold text-xl uppercase tracking-wider text-brand-dark dark:text-white leading-snug">
                  {benefit.title}
                </h3>
                <p className="text-[14px] text-brand-dark/70 dark:text-white/60 leading-relaxed ">
                  {benefit.desc}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
