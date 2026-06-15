"use client";

import React from "react";
import mdImage from "@/assets/images/md/mission-vision-md.png";
import mdImageBg from "@/assets/images/md/mission-vision-md-bg.jpg";
import Heading from "../ui/Heading";

export default function VisionMission() {
  return (
    <section id="vision-mission" className="py-16 md:py-24 container mx-auto px-6 bg-transparent scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Column: Vision & Mission Content */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-8">
          <div>
            <Heading
              smallTag="Our Outlook"
              title="OUR VISION"
              align="left"
            />
            <p className="font-normal text-base text-brand-dark/70 dark:text-brand-light/70 leading-relaxed mt-4">
              To be the World Class Educational Institutions developing the physical, mental, intellectual, emotional and spiritual personality of every individual through empowering minds, enriching lives and enlivening them to celebrate life and be the cause for celebration.
            </p>
          </div>

          <div>
            <Heading
              smallTag="Our Purpose"
              title="OUR MISSION"
              align="left"
            />
            <p className="font-normal text-base text-brand-dark/70 dark:text-brand-light/70 leading-relaxed mt-4">
              To Empower Minds and Enrich lives, by providing the best of the World Class infrastructure with opportunities for Educational, Vocational, Social, Cultural & Leadership development that promote learning skills for the life-long personal and collaborative achievement and accomplishments through manifesting human potential to meet the diverse and changing needs of humanity.
            </p>
          </div>
        </div>

        {/* Right Column: Image Section */}
        <div className="lg:col-span-6 w-full flex flex-col justify-center">
          <div
            className="w-full h-full min-h-[350px] lg:min-h-0 relative  dark:bg-brand-dark overflow-hidden shadow-2xl transition-all duration-300 rounded-2xl"
            style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)) ,url(${mdImageBg.src})` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={mdImage.src}
              alt="Achariya MD"
              className="object-contain  w-full h-full absolute inset-0 transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
