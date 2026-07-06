"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import { Rocket, Target, Lightbulb } from "lucide-react";
import incubationImg from "@/assets/images/students/Why-achariya.jpg";

const JaihoIncubation = () => {
  const steps = [
    {
      title: "Startup Ideation",
      icon: Lightbulb,
      desc: "Nurturing raw ideas into structured business hypotheses.",
      bgColor: "bg-blue-600 dark:bg-blue-500",
    },
    {
      title: "Pitching Models",
      icon: Target,
      desc: "Creating business pitches to present to investors and mentors.",
      bgColor: "bg-pink-600 dark:bg-pink-500",
    },
    {
      title: "Incubation Support",
      icon: Rocket,
      desc: "Leveraging workspace, resources, and mentoring for real execution.",
      bgColor: "bg-teal-600 dark:bg-teal-500",
    },
  ];

  return (
    <section className="py-16 md:py-24 container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-stretch">
        {/* Left Side: Stretched Image */}
        <div className="relative w-full h-full lg:col-span-6 min-h-[300px] lg:min-h-full rounded-2xl overflow-hidden shadow-md">
          <Image
            src={incubationImg}
            alt="Startup Incubation Support"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Right Side: Content */}
        <div className="lg:col-span-6 flex flex-col gap-6 justify-center">
          <Heading
            smallTag="Incubation & Innovation"
            title="Startup Incubation Support"
            align="left"
          />

          <p className="text-sm md:text-base text-brand-dark/70 dark:text-brand-light/70 font-sans leading-relaxed">
            We provide our students with robust workspace support, mentoring resources, and pitching programs to foster a true startup ecosystem. Here is how we guide each step:
          </p>

          <div className="space-y-4">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative"
              >
                <div className="relative p-5 flex flex-row items-start gap-4 rounded-xl border border-brand-dark/5 dark:border-brand-dark/30 bg-white dark:bg-brand-dark/80 shadow-sm hover:border-brand-red/20 dark:hover:border-brand-yellow/20 transition-all duration-300 overflow-hidden">
                  <div className={`w-10 h-10 rounded-full ${step.bgColor} text-white flex items-center justify-center flex-shrink-0 shadow-sm transition-transform duration-300 group-hover:scale-105`}>
                    <step.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-base font-heading font-bold text-brand-dark dark:text-brand-light mb-1 uppercase tracking-wide">
                      {step.title}
                    </h4>
                    <p className="text-xs md:text-sm text-brand-dark/70 dark:text-brand-light/70 font-sans font-medium">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JaihoIncubation;
