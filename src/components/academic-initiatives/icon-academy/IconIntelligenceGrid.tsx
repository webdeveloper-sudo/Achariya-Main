"use client";

import React from "react";
import { motion } from "framer-motion";
import Heading from "@/components/ui/Heading";
import {
  BookText,
  Binary,
  Compass,
  Activity,
  Music,
  Users2,
  UserCircle2,
  Leaf,
} from "lucide-react";

const IconIntelligenceGrid = () => {
  const intelligences = [
    {
      title: "Linguistic",
      sub: "Word Smart",
      courses: ["Reading Labs", "Creative Writing", "Public Oratory & Debates"],
      icon: BookText,
      color: "bg-blue-600 dark:bg-blue-500",
      accent: "bg-blue-600 dark:bg-blue-400",
    },
    {
      title: "Logical-Mathematical",
      sub: "Logic Smart",
      courses: ["Critical Reasoning", "Advanced Problem Solving", "Analytical Thinking"],
      icon: Binary,
      color: "bg-purple-600 dark:bg-purple-500",
      accent: "bg-purple-600 dark:bg-purple-400",
    },
    {
      title: "Spatial",
      sub: "Picture Smart",
      courses: ["Visual Arts", "Design Thinking", "2D/3D Sculptural Mapping"],
      icon: Compass,
      color: "bg-rose-600 dark:bg-rose-500",
      accent: "bg-rose-600 dark:bg-rose-400",
    },
    {
      title: "Kinesthetic",
      sub: "Body Smart",
      courses: ["Rhythmic Dance", "Sports Athletics", "Physical Coordination Skills"],
      icon: Activity,
      color: "bg-orange-500 dark:bg-orange-400",
      accent: "bg-orange-500 dark:bg-orange-400",
    },
    {
      title: "Musical",
      sub: "Music Smart",
      courses: ["Instrument Training", "Vocal Coaching", "Rhythm & Harmony Studies"],
      icon: Music,
      color: "bg-pink-600 dark:bg-pink-500",
      accent: "bg-pink-600 dark:bg-pink-400",
    },
    {
      title: "Interpersonal",
      sub: "People Smart",
      courses: ["Social Communication", "Collaborative Projects", "Teamwork Mechanics"],
      icon: Users2,
      color: "bg-indigo-600 dark:bg-indigo-500",
      accent: "bg-indigo-600 dark:bg-indigo-400",
    },
    {
      title: "Intrapersonal",
      sub: "Self Smart",
      courses: ["Self-Awareness Habits", "Individual Goal-Setting", "Mindfulness Practices"],
      icon: UserCircle2,
      color: "bg-violet-600 dark:bg-violet-500",
      accent: "bg-violet-600 dark:bg-violet-400",
    },
    {
      title: "Naturalistic",
      sub: "Nature Smart",
      courses: ["Environmental Studies", "Ecosystem Observation", "Gardening & Green Care"],
      icon: Leaf,
      color: "bg-teal-600 dark:bg-teal-500",
      accent: "bg-teal-600 dark:bg-teal-400",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-brand-light/30 dark:bg-brand-dark/20 w-full">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <Heading
            smallTag="Gardner's Framework"
            title="Eight Intelligences Courses"
            subtitle="Explore our specialized programs mapped to develop each form of intelligence."
            align="center"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {intelligences.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group relative h-full flex"
            >
              <div className="relative p-6 flex flex-col rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 bg-white dark:bg-brand-dark/80 shadow-md hover:shadow-lg hover:border-brand-red/20 dark:hover:border-brand-yellow/20 transition-all duration-300 overflow-hidden w-full">
                {/* Watermark Icon */}
                <item.icon
                  className="absolute -right-6 -bottom-6 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-300 text-brand-dark dark:text-white"
                  size={120}
                />

                <div className={`w-12 h-12 rounded-full ${item.color} text-white flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon size={22} />
                </div>

                <div className="mb-1">
                  <span className="text-[10px] uppercase tracking-wider text-brand-dark/50 dark:text-brand-light/50 font-sans font-semibold">
                    {item.sub}
                  </span>
                </div>

                <h3 className="text-base font-heading font-extrabold text-brand-dark dark:text-brand-light mb-4 uppercase tracking-wide">
                  {item.title}
                </h3>

                <ul className="space-y-2 flex-1 font-sans text-xs md:text-sm text-brand-dark/70 dark:text-brand-light/70 font-medium">
                  {item.courses.map((course, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-red dark:bg-brand-yellow mt-1.5 flex-shrink-0" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4">
                  <div className={`h-1 w-0 ${item.accent} group-hover:w-full transition-all duration-700 rounded-full`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IconIntelligenceGrid;
