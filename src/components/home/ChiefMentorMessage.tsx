"use client";

import React, { useState } from "react";
import thumbnail from "@/assets/images/md/Founder-4.jpg";
import { Play } from "lucide-react";
import Heading from "../ui/Heading";
import { Alex_Brush } from "next/font/google";

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: "400",
});

const ChiefMentorMessage = () => {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);

  return (
    <div>
      {/* CHIEF MENTOR MESSAGE (TWO GRID LAYOUT) */}
      <section id="why-achariya" className="py-16 md:py-24 container mx-auto px-6 bg-transparent scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Content Section */}
          <div className="lg:col-span-6 space-y-6">
            <Heading
              smallTag="chief mentor's message"
              title="An Heartfelt Message From Our Chief Mentor"
              align="left"
            />

            <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
              <p>
                At ACHARIYA, our educational design, methodology,
                infrastructure, and systems are focused entirely on the holistic
                development of the child. Having researched various global
                models, our vision is to establish a next-generation educational
                system that nurtures both intellectual capacity and human
                values.
              </p>
              <p>
                We believe in transitioning from traditional, information-based
                schooling to 21st-century intelligence-based learning. By
                combining a highly motivated faculty with a serene and
                state-of-the-art environment, we ensure that every student is
                empowered with the confidence and skills to thrive globally.
              </p>
              <p>
                We invite you to join the ACHARIYA family as partners in
                nurturing character, leadership, and critical thinking,
                preparing our children to meet future challenges with choice and
                abundance.
              </p>
            </div>

            <div className="pt-6 border-t border-brand-dark/5 dark:border-brand-dark/50 mt-6">
              <span className={`${alexBrush.className} text-brand-dark dark:text-brand-light/95 text-4xl md:text-5xl block capitalize leading-normal mb-1`}>
                Dr. J. Arawindhan
              </span>
              <span className="font-sans font-bold text-brand-red text-xs md:text-sm uppercase tracking-wider block mt-1">
                Founder & Chief Mentor, ACHARIYA Group
              </span>
            </div>
          </div>

          {/* Right Column: Video Section */}
          <div className="lg:col-span-6 w-full flex flex-col justify-center">
            <div
              className="w-full h-full min-h-[350px] lg:min-h-0 relative bg-black overflow-hidden shadow-2xl transition-all duration-300"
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
                  <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                      backgroundImage: `url('${thumbnail.src}')`,
                    }}
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/25 z-10" />

                  {/* Pulsing Play Button (center of thumbnail) */}
                  <button
                    onClick={() => setIsPlayerOpen(true)}
                    className="z-20 w-20 h-20 bg-[#C72323] hover:bg-[#b01f1f] text-white flex items-center justify-center border-none shadow-2xl relative group cursor-pointer transition-all duration-300 hover:scale-110"
                    style={{ borderRadius: "9999px" }}
                    aria-label="Play video walkthrough inline"
                  >
                    {/* Custom CSS pulse effect */}
                    <span
                      className="absolute inset-0 border border-[#C72323]/50 animate-ping"
                      style={{ borderRadius: "9999px" }}
                    />
                    <Play size={30} className="fill-current ml-1.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ChiefMentorMessage;
