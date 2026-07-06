"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  BrainCircuit,
  Waypoints,
  Infinity,
} from "lucide-react";
import Heading from "@/components/ui/Heading";

interface OurPhilosophyProps {
  content?: Record<string, string>;
}

const OurPhilosophy = ({ content = {} }: OurPhilosophyProps) => {
  const getContent = (key: string, fallback: string = "") => {
    return content[key] || fallback;
  };

  return (
    <section className="py-16 md:py-24 container mx-auto px-6">
      <div className="relative flex flex-col lg:flex-row items-center gap-12 md:gap-20">
        {/* Content Side */}
        <div className="flex-1 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-left mb-6">
              <Heading
                smallTag={getContent("phil_tag", "Our Philosophy")}
                title="Learning Reimagined for a New World"
                align="left"
              />
            </div>

            <p className="text-base md:text-lg text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed mb-4">
              {getContent(
                "phil_desc_1",
                "MIWAY Teaching Aids was born from a singular conviction: that every child carries within them an extraordinary potential waiting to be ignited — not with rote memorization, but with purposeful, joyful, whole-brain learning.",
              )}
            </p>
            <p className="text-base md:text-lg text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed mb-8">
              {getContent(
                "phil_desc_2",
                "We don't teach subjects. We cultivate thinkers. We don't fill minds. We illuminate them. Our methodology weaves together the world's most powerful educational frameworks into one seamless, transformative experience.",
              )}
            </p>

            <div className="space-y-4">
              {[
                {
                  desc: getContent(
                    "phil_point1_desc",
                    "Neuroscience-backed learning architecture.",
                  ),
                  icon: <Waypoints className="w-5 h-5" />,
                },
                {
                  desc: getContent(
                    "phil_point2_desc",
                    "Holistic intelligence development across 10 dimensions.",
                  ),
                  icon: <BrainCircuit className="w-5 h-5" />,
                },
                {
                  desc: getContent(
                    "phil_point3_desc",
                    "Real-world application beyond the classroom.",
                  ),
                  icon: <Infinity className="w-5 h-5" />,
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-4 items-center bg-brand-light/40 dark:bg-brand-dark/40 p-4 border border-brand-dark/5 dark:border-brand-dark/30 rounded-2xl shadow-sm hover:border-brand-red/20 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-red text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm md:text-base text-brand-dark/80 dark:text-brand-light/90 font-sans font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Visual Side */}
        <div className="flex-1 relative order-1 lg:order-2 w-full">
          <div className="relative w-full aspect-square max-w-[550px] mx-auto">
            {/* Main Image Card */}
            <motion.div
              className="absolute inset-0 overflow-hidden border border-brand-dark/5 dark:border-brand-dark/40 bg-brand-light/50 dark:bg-brand-dark/20 shadow-2xl rounded-3xl z-20"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1 }}
            >
              {/* Image */}
              <Image
                src={getContent("phil_main_image", "/visionary-success.jpg")}
                alt="Learning Reimagined"
                fill
                className="object-cover"
              />

              {/* Dark Blue Overlay */}
              <div className="absolute inset-0 bg-black/15" />

              {/* Soft Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/40 via-transparent to-brand-dark/70" />

              {/* Quote */}
              <div className="absolute bottom-6 left-6 right-6 max-w-md">
                <p
                  className="text-lg md:text-xl leading-relaxed font-sans italic text-white font-medium drop-shadow-md"
                  dangerouslySetInnerHTML={{
                    __html: getContent(
                      "phil_quote",
                      '“Education is not the filling of a pail,<br />but the lighting of a fire.”',
                    ),
                  }}
                />
              </div>
            </motion.div>

            {/* Floating Mission Card */}
            <div className="hidden md:block">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -top-4 -right-4 z-30 w-48 bg-brand-red/95 dark:bg-brand-red-dark/95 backdrop-blur-md border border-brand-yellow/30 p-4 shadow-2xl rounded-2xl"
              >
                {/* Mission Label */}
                <div className="inline-block border border-brand-yellow px-3 py-1 rounded-full mb-3 text-center">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-brand-yellow font-black">
                    {getContent("phil_mission_tag", "Mission")}
                  </span>
                </div>

                {/* Mission Text */}
                <p className="text-xs leading-relaxed text-white font-sans font-semibold">
                  {getContent(
                    "phil_mission_desc",
                    "Transforming children into confident, creative, and future-ready human beings.",
                  )}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurPhilosophy;
