"use client";

import React, { useState } from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import founderThumbnail from "@/assets/images/md/Founder-4.jpg";
import { Alex_Brush } from "next/font/google";
import {
  Play,
  Sparkles,
  Target,
  Compass,
  Award,
  ShieldCheck,
  Heart,
} from "lucide-react";
import VisionMission from "@/components/home/VisionMission";
import CoreValuesSection from "@/components/home/CoreValues";
import StandpointsWheel from "@/components/home/Standpoints";
import OurPartners from "@/components/home/OurPartners";
import Laboratories from "@/components/home/Laboratories";
import OurInfrastructrue from "@/components/home/OurInfrastructrue";
import WhyAchariya from "@/components/WhyAchariya";

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: "400",
});

export default function AboutPage() {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);

  const keyMilestones = [
    {
      icon: (
        <Sparkles className="w-6 h-6 text-brand-red dark:text-brand-yellow" />
      ),
      title: "Holistic Environment",
      desc: "Lush green campuses designed according to Montessori principles, providing an atmosphere of serenity, peace, and discovery.",
    },
    {
      icon: <Target className="w-6 h-6 text-brand-magenta" />,
      title: "BMIT Brain Mapping",
      desc: "South India's pioneer in using Brain Map profiling to recognize and nurture each child's innate intelligence profile.",
    },
    {
      icon: <Compass className="w-6 h-6 text-brand-gold" />,
      title: "21st Century Skills",
      desc: "Deep integration of AI education, coding, and hands-on robotics curriculum preparing students for global opportunities.",
    },
  ];

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="About Us" />
     <div>
      <WhyAchariya/>
     </div>

      <section>
        <Laboratories />
      </section>
      <section>
        <OurInfrastructrue />
      </section>
      <section>
        <CoreValuesSection />
      </section>

      <section>
        <StandpointsWheel />
      </section>

      <section>
        <VisionMission />
      </section>
      <OurPartners />
      <section></section>

      {/* ── Section 3: Chief Mentor's Message (Target for /about#chief-mentor) ── */}
      <section
        id="chief-mentor"
        className="py-20 md:py-24 container mx-auto px-6 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Content Section */}
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            <div>
              <Heading
                smallTag="chief mentor's message"
                title="A Heartfelt Message From Our Chief Mentor"
                align="left"
              />

              <div className="space-y-4 text-brand-dark/70 dark:text-brand-light/75 font-sans leading-relaxed text-base">
                <p>
                  At ACHARIYA, our educational design, methodology,
                  infrastructure, and systems are focused entirely on the
                  holistic development of the child. Having researched various
                  global models, our vision is to establish a next-generation
                  educational system that nurtures both intellectual capacity
                  and human values.
                </p>
                <p>
                  We believe in transitioning from traditional,
                  information-based schooling to 21st-century intelligence-based
                  learning. By combining a highly motivated faculty with a
                  serene and state-of-the-art environment, we ensure that every
                  student is empowered with the confidence and skills to thrive
                  globally.
                </p>
                <p>
                  We invite you to join the ACHARIYA family as partners in
                  nurturing character, leadership, and critical thinking,
                  preparing our children to meet future challenges with choice
                  and abundance.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-brand-dark/10 dark:border-white/10 mt-6">
              <span
                className={`${alexBrush.className} text-brand-dark dark:text-white text-4xl md:text-5xl block capitalize leading-normal mb-1`}
              >
                Dr. J. Arawindhan
              </span>
              <span className="font-sans font-bold text-brand-red text-xs md:text-sm uppercase tracking-wider block mt-1">
                Founder & Chief Mentor, ACHARIYA Group
              </span>
            </div>
          </div>

          {/* Right Column: Video Box */}
          <div className="lg:col-span-6 w-full flex flex-col justify-center">
            <div
              className="w-full h-full min-h-[350px] relative bg-black overflow-hidden shadow-2xl transition-all duration-300 border border-brand-dark/5 dark:border-white/5"
              style={{ borderRadius: "16px" }}
            >
              {isPlayerOpen ? (
                <iframe
                  src="https://www.youtube.com/embed/WbP0xBV-0hw?autoplay=1&controls=0"
                  title="Achariya Digital Exam Infrastructure Walkthrough"
                  className="w-full h-full border-0 absolute inset-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <div className="absolute inset-0 w-full h-full flex items-center justify-center">
                  {/* Cover image as background */}
                  <Image
                    src={founderThumbnail}
                    alt="Dr. J. Arawindhan Founder & Chief Mentor"
                    fill
                    className="object-cover"
                    sizes="(max-w-768px) 100vw, 50vw"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/25 z-10" />

                  {/* Pulsing Play Button */}
                  <button
                    onClick={() => setIsPlayerOpen(true)}
                    className="z-20 w-20 h-20 bg-[#C72323] hover:bg-[#b01f1f] text-white flex items-center justify-center border-none shadow-2xl relative group cursor-pointer transition-all duration-300 hover:scale-110"
                    style={{ borderRadius: "9999px" }}
                    aria-label="Play video walkthrough inline"
                  >
                    <span
                      className="absolute inset-0 border border-[#C72323]/50 animate-ping"
                      style={{ borderRadius: "9999px" }}
                    />
                    <Play className="w-8 h-8 fill-current text-white relative z-10 translate-x-0.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
