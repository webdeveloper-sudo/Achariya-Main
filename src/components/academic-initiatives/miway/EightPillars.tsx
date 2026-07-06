"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, Lightbulb, Layers, Zap, Globe, Infinity, Sparkles } from 'lucide-react';
import Heading from '@/components/ui/Heading';

interface EightPillarsProps {
  content?: Record<string, string>;
}

const EightPillars = ({ content = {} }: EightPillarsProps) => {
  const getContent = (key: string, fallback: string = "") => {
    return content[key] || fallback;
  };

  const pillars = [
    { 
      title: getContent("pillar1_title", "Bloom's Taxonomy"), 
      icon: Layers, 
      desc: getContent("pillar1_desc", "A six-level cognitive journey, from remembering to creating, building mastery step by purposeful step."), 
      bgColor: "bg-violet-600 dark:bg-violet-500",
      accentColor: "bg-violet-600 dark:bg-violet-400",
    },
    { 
      title: getContent("pillar2_title", "Whole Brain Learning"), 
      icon: Brain, 
      desc: getContent("pillar2_desc", "Activating both hemispheres simultaneously, blending logic with creativity and analysis with intuition."), 
      bgColor: "bg-blue-600 dark:bg-blue-500",
      accentColor: "bg-blue-600 dark:bg-blue-400",
    },
    { 
      title: getContent("pillar3_title", "Spiral Learning"), 
      icon: Target, 
      desc: getContent("pillar3_desc", "Returning to core concepts with ever-increasing depth, transforming understanding into unshakeable mastery."), 
      bgColor: "bg-emerald-600 dark:bg-emerald-500",
      accentColor: "bg-emerald-600 dark:bg-emerald-400",
    },
    { 
      title: getContent("pillar4_title", "Integrated Learning"), 
      icon: Infinity, 
      desc: getContent("pillar4_desc", "Dissolving the walls between subjects, weaving science, art, mathematics, and language into one unified understanding."), 
      bgColor: "bg-pink-600 dark:bg-pink-500",
      accentColor: "bg-pink-600 dark:bg-pink-400",
    },
    { 
      title: getContent("pillar5_title", "Sensory Learning"), 
      icon: Sparkles, 
      desc: getContent("pillar5_desc", "Engaging all five senses to forge memories that last not days, but a lifetime of applied wisdom."), 
      bgColor: "bg-amber-500 dark:bg-amber-400",
      accentColor: "bg-amber-500 dark:bg-amber-400",
    },
    { 
      title: getContent("pillar6_title", "Power Learning"), 
      icon: Zap, 
      desc: getContent("pillar6_desc", "15+ proven memory and thinking techniques — from Mind Palace to SQ3R — making every student a confident learner."), 
      bgColor: "bg-red-600 dark:bg-red-500",
      accentColor: "bg-red-600 dark:bg-red-400",
    },
    { 
      title: getContent("pillar7_title", "Multiple Intelligences"), 
      icon: Lightbulb, 
      desc: getContent("pillar7_desc", "Honouring all 10 forms of human intelligence, so every child discovers where they shine."), 
      bgColor: "bg-orange-500 dark:bg-orange-400",
      accentColor: "bg-orange-500 dark:bg-orange-400",
    },
    { 
      title: getContent("pillar8_title", "21st Century Skills"), 
      icon: Globe, 
      desc: getContent("pillar8_desc", "Creativity, critical thinking, communication, collaboration, and digital literacy for a world yet to be imagined."), 
      bgColor: "bg-teal-600 dark:bg-teal-500",
      accentColor: "bg-teal-600 dark:bg-teal-400",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-brand-light/30 dark:bg-brand-dark/20 w-full">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <Heading
            smallTag={getContent("pillars_tag", "Pedagogical Foundation")}
            title={getContent("pillars_title", "The Eight Pillars of MIWAY")}
            subtitle={getContent("pillars_subtitle", "Our learning architecture is built on eight scientifically proven methodologies.")}
            align="center"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group relative h-full"
            >
              <div className="relative p-8 h-full flex flex-col rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 bg-white dark:bg-brand-dark/80 shadow-md hover:shadow-lg hover:border-brand-red/20 transition-all duration-300 overflow-hidden">
                {/* Watermark Icon */}
                <pillar.icon
                  className="absolute -right-6 -bottom-6 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-300 text-brand-dark dark:text-white"
                  size={140}
                />

                <div
                  className={`w-14 h-14 rounded-full ${pillar.bgColor} text-white flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}
                >
                  <pillar.icon size={26} />
                </div>

                <h3 className="text-lg font-heading font-black text-brand-dark dark:text-brand-light mb-3 uppercase tracking-wide">
                  {pillar.title}
                </h3>

                <p className="text-sm leading-relaxed text-brand-dark/70 dark:text-brand-light/70 font-sans font-medium flex-1">
                  {pillar.desc}
                </p>

                <div className="mt-6 pt-4">
                  <div
                    className={`h-1 w-0 ${pillar.accentColor} group-hover:w-full transition-all duration-700 rounded-full`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EightPillars;
