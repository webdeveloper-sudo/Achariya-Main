"use client";

import React from "react";
import { motion } from "framer-motion";
import Heading from "@/components/ui/Heading";
import { BookOpen } from "lucide-react";

const WowColorBooks = () => {
  const books = [
    {
      title: "Green Book",
      theme: "Dream to Destiny",
      desc: "Covers goal-setting, habit formation, and effective time management.",
      colorClass: "border-emerald-500/30 hover:border-emerald-500 dark:border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      accentBg: "bg-emerald-600 dark:bg-emerald-500",
    },
    {
      title: "White Book",
      theme: "Connecting with the World",
      desc: "Communication and public speaking strategies featuring the Six Thinking Hats method.",
      colorClass: "border-brand-dark/10 hover:border-brand-red dark:border-brand-light/10 bg-brand-light/30 dark:bg-brand-dark/60 text-brand-dark dark:text-brand-light",
      accentBg: "bg-brand-red dark:bg-brand-red",
    },
    {
      title: "Yellow Book",
      theme: "Value Education",
      desc: "Fostering respect, gratitude, and moral clarity.",
      colorClass: "border-yellow-500/30 hover:border-yellow-500 dark:border-yellow-500/20 bg-yellow-500/5 dark:bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
      accentBg: "bg-yellow-500 dark:bg-yellow-400",
    },
    {
      title: "Blue Book",
      theme: "Career Guidance",
      desc: "Detailed mapping of career streams and entrance exams tied to psychometric profiles.",
      colorClass: "border-blue-500/30 hover:border-blue-500 dark:border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400",
      accentBg: "bg-blue-600 dark:bg-blue-500",
    },
    {
      title: "Orange Book",
      theme: "Emotional Intelligence",
      desc: "Self-awareness development, empathy cultivation, and conflict resolution techniques.",
      colorClass: "border-orange-500/30 hover:border-orange-500 dark:border-orange-500/20 bg-orange-500/5 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400",
      accentBg: "bg-orange-500 dark:bg-orange-400",
    },
    {
      title: "Golden Book",
      theme: "Financial Intelligence",
      desc: "Savings habits, basic budgeting concepts, investments, and real-life money skills.",
      colorClass: "border-amber-500/30 hover:border-amber-500 dark:border-amber-500/20 bg-amber-500/5 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400",
      accentBg: "bg-amber-500 dark:bg-amber-400",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-brand-light/30 dark:bg-brand-dark/20 w-full">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <Heading
            smallTag="Thematic Books"
            title="Six Color-Coded Books"
            subtitle="Our curriculum is delivered through six beautifully designed, color-coded books integrated into the schedule."
            align="center"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {books.map((book, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="flex"
            >
              <div className={`p-8 rounded-2xl border flex flex-col transition-all duration-300 w-full shadow-md hover:shadow-lg ${book.colorClass}`}>
                <div className={`w-12 h-12 rounded-full ${book.accentBg} text-white flex items-center justify-center mb-6 shadow-sm`}>
                  <BookOpen size={22} className="text-white" />
                </div>

                <div className="mb-1">
                  <span className="text-[10px] font-sans uppercase tracking-widest font-semibold opacity-70">
                    {book.title}
                  </span>
                </div>

                <h3 className="text-lg font-heading font-extrabold mb-3 uppercase tracking-wide leading-tight">
                  {book.theme}
                </h3>

                <p className="text-sm font-sans leading-relaxed opacity-85 flex-1 font-medium">
                  {book.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WowColorBooks;
