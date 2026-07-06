"use client";

import React from "react";
import { motion } from "framer-motion";
import Heading from "@/components/ui/Heading";
import { BookOpen, Users, Award, Briefcase, Zap, GraduationCap } from "lucide-react";

const JaihoPrograms = () => {
  return (
    <section className="py-16 md:py-24 bg-brand-light/30 dark:bg-brand-dark/20 w-full">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <Heading
            smallTag="Academic Pathways"
            title="School and College Integration"
            subtitle="How JAIHO prepares students at every level of education for future leadership."
            align="center"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* School Level card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col p-8 rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 bg-white dark:bg-brand-dark/80 shadow-md hover:shadow-lg transition-shadow duration-300 relative overflow-hidden"
          >
            <div className="absolute top-4 right-4 text-brand-red/10">
              <Users size={120} strokeWidth={1} />
            </div>

            <div className="w-12 h-12 rounded-full bg-brand-red text-white flex items-center justify-center mb-6 shadow-sm">
              <Users size={24} />
            </div>

            <h3 className="text-xl font-heading font-extrabold text-brand-dark dark:text-brand-light uppercase tracking-wide mb-3">
              JAIHO Clubs (School Level)
            </h3>
            
            <p className="text-sm md:text-base text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed mb-6 flex-1">
              At the school level, weekly club challenges expose students to real-world business activities, teaching money management, collaborative leadership, and decision-making skills.
            </p>

            <div className="space-y-3 pt-4 border-t border-brand-dark/5 dark:border-brand-light/10">
              {[
                "Weekly real-world business challenges.",
                "Acquiring money management and savings habits.",
                "Interactive hands-on team building.",
              ].map((point, index) => (
                <div key={index} className="flex gap-3 items-center text-sm font-sans text-brand-dark/85 dark:text-brand-light/95 font-medium">
                  <div className="w-2 h-2 rounded-full bg-brand-red flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* College Level card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col p-8 rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 bg-white dark:bg-brand-dark/80 shadow-md hover:shadow-lg transition-shadow duration-300 relative overflow-hidden"
          >
            <div className="absolute top-4 right-4 text-brand-gold/10">
              <GraduationCap size={120} strokeWidth={1} />
            </div>

            <div className="w-12 h-12 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center mb-6 shadow-sm">
              <GraduationCap size={24} />
            </div>

            <h3 className="text-xl font-heading font-extrabold text-brand-dark dark:text-brand-light uppercase tracking-wide mb-3">
              Special &ldquo;JAIHO Batch&rdquo; (College Level)
            </h3>

            <p className="text-sm md:text-base text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed mb-6 flex-1">
              Designed specifically for BBA students, the Special JAIHO Batch integrates an entrepreneurship-centered curriculum, interactive internships, and industry mentor-led support.
            </p>

            <div className="space-y-3 pt-4 border-t border-brand-dark/5 dark:border-brand-light/10">
              {[
                "Custom-built entrepreneurship curriculum.",
                "Active corporate internships and live mentoring.",
                "Guidance directly from industry experts.",
              ].map((point, index) => (
                <div key={index} className="flex gap-3 items-center text-sm font-sans text-brand-dark/85 dark:text-brand-light/95 font-medium">
                  <div className="w-2 h-2 rounded-full bg-brand-gold flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default JaihoPrograms;
