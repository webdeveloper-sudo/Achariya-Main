"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import * as Icons from "lucide-react";
import { Fundamental } from "@/data/activitiesData";
import Heading from "../ui/Heading";

interface ActivityFundamentalsProps {
  activityName: string;
  fundamentalsTitle: string;
  fundamentalsImage: { url: string; caption: string };
  fundamentals: Fundamental[];
}

const getFundamentalIcon = (title: string, index: number) => {
  const t = title.toLowerCase();
  if (t.includes("goal") || t.includes("score")) return <Icons.Trophy className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("pass") || t.includes("move") || t.includes("dribbl")) return <Icons.ArrowRightLeft className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("zone") || t.includes("field") || t.includes("stage")) return <Icons.MapPin className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("keep") || t.includes("defend") || t.includes("guard") || t.includes("shield")) return <Icons.Shield className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("extra") || t.includes("point") || t.includes("plus")) return <Icons.PlusCircle className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("vocal") || t.includes("speak") || t.includes("voice") || t.includes("project")) return <Icons.Volume2 className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("character") || t.includes("actor") || t.includes("role") || t.includes("dev")) return <Icons.UserCheck className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("block") || t.includes("position") || t.includes("space")) return <Icons.LayoutGrid className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("improv") || t.includes("adapt") || t.includes("quick")) return <Icons.Zap className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("warp") || t.includes("weft") || t.includes("thread")) return <Icons.Grid className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("pattern") || t.includes("sketch") || t.includes("draft")) return <Icons.Layers className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("stitch") || t.includes("needle") || t.includes("sew") || t.includes("type")) return <Icons.Scissors className="w-5 h-5 text-white dark:text-brand-dark" />;
  if (t.includes("fiber") || t.includes("cotton") || t.includes("silk") || t.includes("ident")) return <Icons.ShoppingBag className="w-5 h-5 text-white dark:text-brand-dark" />;

  // Defaults based on index
  const icons = [Icons.BookOpen, Icons.Layers, Icons.Cpu, Icons.ClipboardCheck, Icons.Sliders];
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

export default function ActivityFundamentals({
  activityName,
  fundamentalsTitle,
  fundamentalsImage,
  fundamentals,
}: ActivityFundamentalsProps) {
  return (
    <section className="bg-brand-light/10 dark:bg-[#111] py-20 border-y border-brand-dark/5 dark:border-white/5 relative overflow-hidden">
      <div className="container mx-auto">
        
        {/* Centered Subtitle, Title and Underline */}

        {/* Split grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
        

          
            {/* Left Column: Image with Red Dotted Grid behind top-left */}
          <div className="lg:col-span-6 flex flex-col h-full">
            <div className="relative flex-1 min-h-[300px] md:min-h-[400px] lg:min-h-0">
              {/* Red dotted grid overlay behind top-left corner */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-[radial-gradient(#e21a22_2.5px,transparent_2.5px)] dark:bg-[radial-gradient(#fff200_2.5px,transparent_2.5px)] bg-[size:10px_10px] opacity-40 -z-10" />
              
              {/* Image Frame Container */}
              <div className="absolute inset-0 rounded-xl overflow-hidden border border-brand-dark/10 dark:border-white/10 shadow-lg group">
                <Image
                  src={fundamentalsImage.url}
                  alt={activityName}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-w-1024px) 100vw, 40vw"
                />
              </div>
            </div>
            
            {/* Caption text below image */}
            <p className="text-[11px] text-brand-dark/50 dark:text-brand-light/50 font-sans italic text-center font-bold px-4 mt-3">
              {fundamentalsImage.caption}
            </p>
          </div>
          {/* Right Column: Card List representing fundamentals */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
    
            className="lg:col-span-6 space-y-4 mx-auto px-6"
          >
                  <Heading smallTag="Foundation" align="center" title={fundamentalsTitle} />

            {fundamentals.map((fund, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex gap-5 p-5  mx-auto bg-white dark:bg-[#181818] border border-brand-dark/5 dark:border-white/5 rounded-2xl border-brand-red/20 dark:hover:border-brand-yellow/20 transition-all duration-200 shadow-xs hover:shadow-md group"
              >
                {/* Red circle with white icon on the left */}
                <div className="w-12 h-12 rounded-full bg-brand-red dark:bg-brand-yellow flex items-center justify-center shrink-0 border border-brand-red/10 dark:border-brand-yellow/10 shadow-xs">
                  {getFundamentalIcon(fund.title, idx)}
                </div>

                {/* Title and Description on the right */}
                <div className="space-y-1 justify-center flex flex-col">
                  <h4 className="font-heading font-semibold text-xl uppercase tracking-wider text-brand-dark dark:text-white leading-snug">
                    {fund.title}
                  </h4>
                  <p className="text-[14px] text-brand-dark/65 dark:text-brand-light/65 leading-relaxed">
                    {fund.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
