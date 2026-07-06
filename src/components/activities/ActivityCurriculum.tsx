"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { LevelCurriculum } from "@/data/activitiesData";
import Heading from "../ui/Heading";

interface ActivityCurriculumProps {
  curriculum: LevelCurriculum[];
}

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

export default function ActivityCurriculum({ curriculum }: ActivityCurriculumProps) {
  // Dynamically set grid columns based on curriculum items length
  const gridColsClass =
    curriculum.length === 2
      ? "md:grid-cols-2 mx-auto"
      : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="container mx-auto py-20 relative">
      
      {/* Centered curriculum structure subtitle and title */}
  <Heading title="Learning Program Details" smallTag="Curriculum Structure" align="left"/>

      {/* Grid container matching the template */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className={`grid grid-cols-1 gap-8 ${gridColsClass}`}
      >
        {curriculum.map((curr, idx) => {
          const levelNum = String(idx + 1).padStart(2, "0");

          return (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="p-6 bg-white dark:bg-[#131313] border border-brand-dark/10 dark:border-white/5 rounded-3xl shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header Bar: Red rectangular badge + Bold Level Name */}
                <div className="flex items-center gap-3 mb-4 bg-brand-light dark:bg-[#1a1a1a] p-2 rounded-2xl border border-brand-dark/5 dark:border-white/5">
                  <div className="w-10 h-10 bg-brand-red text-white flex items-center justify-center font-mono font-semiboild text-sm rounded-full shrink-0">
                    {levelNum}
                  </div>
                  <h4 className=" font-semibold text-2xl capitalize  text-brand-dark dark:text-white leading-none">
                    {curr.levelName}
                  </h4>
                </div>

                {/* Level Image (rounded corners) */}
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-brand-dark/5 dark:border-white/5 shadow-xs mb-6 group">
                  <Image
                    src={curr.image.url}
                    alt={curr.levelName}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-103"
                    sizes="(max-w-1024px) 100vw, 30vw"
                  />
                </div>

                {/* Bullet List details */}
                <ul className="space-y-3.5 px-1.5 mb-2">
                  {curr.items.map((item, itemIdx) => {
                    const isFocus = item.title.toLowerCase().includes("focus");
                    return (
                      <li key={itemIdx} className="flex gap-2.5 items-center">
                        {/* Red block bullet marker */}

                        <div className="border border-brand-red p-1 rounded-full flex items-center justify-center">
                                                  <div className="w-1.5 h-1.5 bg-brand-red dark:bg-brand-yellow shrink-0 mt-1.5 rounded-full" />

                        </div>
                        
                        <p className="text-[14px] text-brand-dark/85 dark:text-brand-light/85  leading-relaxed font-sans">
                          {isFocus ? (
                            <span>
                              <strong className="font-black text-brand-red dark:text-brand-yellow">Focus:</strong>{" "}
                              {item.desc}
                            </span>
                          ) : (
                            <span>
                              <strong className=" text-brand-dark dark:text-white">{item.title}</strong>
                              {item.desc ? `: ${item.desc}` : ""}
                            </span>
                          )}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
