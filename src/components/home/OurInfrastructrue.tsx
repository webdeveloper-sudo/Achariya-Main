"use client";

import React, { useState } from "react";
import thumbnail from "@/assets/images/bg/thumbnail.png";
import { Play } from "lucide-react";
import Heading from "../ui/Heading";

const OurInfrastructrue = () => {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  return (
    <div>
      {/* OUR INFRASTRUCTURE (MAX SCREEN VIDEO BANNER)*/}
      <section id="infrastructure" className="py-12 container mx-auto bg-transparent scroll-mt-20">
        <Heading
  smallTag="Welcome to Achariya"
  title="Empowering Minds... Enriching Lives..."
  subtitle="Founded in 1998, Achariya is a leading group of schools and colleges dedicated to nurturing every child’s unique potential. With over 50 institutions and 14,000+ students across South India, we combine Multiple Intelligence–based learning, personalized development, and holistic education to empower learners with the skills, confidence, and character needed to thrive in the 21st century."

/>
        {/* Full Screen Video Container / Thumbnail */}
        <div className="w-full flex justify-center px-6">
          <div
            className="w-full container h-[75vh] min-h-[500px] relative bg-black overflow-hidden shadow-lg"
            style={{ borderRadius: "8px" }}
          >
            {isPlayerOpen ? (
              <iframe
                src="https://player.cloudinary.com/embed/?cloud_name=dn743e2bt&public_id=WEBSITE_FINAL_29-1-2025_kjaax0"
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
      </section>
    </div>
  );
};

export default OurInfrastructrue;
