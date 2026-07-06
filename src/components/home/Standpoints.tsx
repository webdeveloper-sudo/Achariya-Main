"use client";

import React from "react";
import LeafDecoration from "@/components/ui/LeafDecoration";
import tennis from "@/assets/images/core-values/tennis.png"
import grad from "@/assets/images/core-values/student-with-graduation-cap.png"
import nurturing from "@/assets/images/core-values/nurture.png"
import classroom from "@/assets/images/core-values/classroom.png"
import Image from "next/image";
import {
  Target,
  Compass,
  Users,
  Sparkles,
  Award,
  TrendingUp,
  ThumbsUp,
  BookOpen,
  Music,
  GraduationCap
} from "lucide-react";
import Heading from "@/components/ui/Heading";

const valuesList = [
  { text: "Intention, Attention and Action", icon: Target, color: "#4F80C7" },
  { text: "Integrity, Authenticity and Responsibility", icon: Compass, color: "#ED1C24" },
  { text: "Connect - Create - Co-Create - Collaborate - Celebrate", icon: Users, color: "#8BC53F" },
  { text: "Empower - Enliven - Enrich - Ensure - Enable", icon: Sparkles, color: "#7C3EA1" },
  { text: "Self-discipline, Self-esteem & Signature Effect", icon: Award, color: "#F58220" },
  { text: "Positivity - Possibility - Peak Possibility", icon: TrendingUp, color: "#9CCB3B" },
  { text: "I Can do - You Can do - We Can do", icon: ThumbsUp, color: "#EC267C" },
  { text: "Buddham & Dhammam path", icon: BookOpen, color: "#A8D8E8" },
  { text: "Students Anthem", icon: Music, color: "#ED1C24" },
  { text: "I CAN to ICON transformation", icon: GraduationCap, color: "#F6E600" }
];

export default function StandpointsWheel() {
  return (
    <section className="w-full py-10">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* LEFT GRID */}
         <div className="lg:col-span-7">
           <div className="relative w-full max-w-[650px] mx-auto aspect-square">
            {/* ================= TOP LEFT ================= */}
            <div
              className="
                absolute
                left-0
                top-0
                w-[48%]
                h-[48%]
                rounded-tl-[20px]
                rounded-tr-[130px]
                rounded-bl-[130px]
                rounded-br-[20px]
                overflow-hidden
                bg-[#B8D13D]
              "
            >
              <LeafDecoration variant="green" />

              {/* Dark Shade */}
              <div
                className="absolute right-0 bottom-0 w-[65%] h-[65%] opacity-20"
                style={{
                  clipPath: "polygon(100% 100%, 0 65%, 100% 0)",
                  background: "#8DB230",
                }}
              />

              {/* Icon Placeholder */}
              <div className="absolute left-6 bottom-14 z-10 w-20 h-20">
                 <Image
    src={grad}
    alt="Happiness Index"
    width={95}
    height={95}
    className="object-contain"
  />
              </div>

              {/* Content */}
              <div className="absolute left-[38%] top-[32%] pr-4 z-10">
                <h3 className="font-black text-black leading-tight text-[18px]">
                  WOW Schooling
                </h3>
                <p className="font-black text-black leading-tight text-[18px]">
                  exploring
                  <br />
                  "Happiness
                  <br />
                  index"
                </p>
              </div>
            </div>

            {/* ================= TOP RIGHT ================= */}
            <div
              className="
                absolute
                right-0
                top-0
                w-[48%]
                h-[48%]
                rounded-tl-[130px]
                rounded-tr-[20px]
                rounded-bl-[20px]
                rounded-br-[130px]
                overflow-hidden
                bg-[#EF8328]
              "
            >
              <LeafDecoration variant="orange" />

              {/* Dark Shade */}
              <div
                className="absolute right-0 top-0 w-[65%] h-[65%] opacity-20"
                style={{
                  clipPath: "polygon(100% 0, 0 0, 100% 100%)",
                  background: "#D96D1C",
                }}
              />

              {/* Icon Placeholder */}
              <div className="absolute left-6 top-10 z-10 w-48 h-48">
                 <Image
    src={tennis}
    alt="Happiness Index"
    width={135}
    height={135}
    className="object-contain"
  />
              </div>

              {/* Content */}
              <div className="absolute left-[42%] top-[30%] pr-4 z-10">
                <h3 className="font-black text-black leading-tight text-[18px]">
                  WOW Schooling
                </h3>
                <p className="font-black text-black leading-tight text-[18px]">
                  focusing on
                  <br />
                  "Multiple
                  <br />
                  Intelligence"
                </p>
              </div>
            </div>

            {/* ================= BOTTOM LEFT ================= */}
            <div
              className="
                absolute
                left-0
                bottom-0
                w-[48%]
                h-[48%]
                rounded-tl-[130px]
                rounded-tr-[20px]
                rounded-bl-[20px]
                rounded-br-[130px]
                overflow-hidden
                bg-[#1FA0B2]
              "
            >
              <LeafDecoration variant="blue" />

              {/* Dark Shade */}
              <div
                className="absolute right-0 bottom-0 w-[65%] h-[65%] opacity-20"
                style={{
                  clipPath: "polygon(100% 100%, 0 65%, 100% 0)",
                  background: "#0A7C89",
                }}
              />

              {/* Icon Placeholder */}
              <div className="absolute left-24 top-20 z-10 w-24 h-24">
                 <Image
    src={classroom}
    alt="Happiness Index"
    width={95}
    height={95}
    className="object-contain"
  />
              </div>

              {/* Content */}
              <div className="absolute left-5 bottom-8 pr-6 z-10">
                <h3 className="font-black text-black leading-tight text-[18px]">
                  WOW Schooling
                </h3>
                <p className="font-black text-black leading-tight text-[18px]">
                  based on
                  <br />
                  "Leader in Me"
                  <br />
                  practices
                </p>
              </div>
            </div>

            {/* ================= BOTTOM RIGHT ================= */}
            <div
              className="
                absolute
                right-0
                bottom-0
                w-[48%]
                h-[48%]
                rounded-tl-[20px]
                rounded-tr-[130px]
                rounded-bl-[130px]
                rounded-br-[20px]
                overflow-hidden
                bg-[#F3BC12]
              "
            >
              <LeafDecoration variant="yellow" />

              {/* Dark Shade */}
              <div
                className="absolute right-0 top-0 w-[65%] h-[65%] opacity-20"
                style={{
                  clipPath: "polygon(100% 0, 0 0, 100% 100%)",
                  background: "#D99F00",
                }}
              />

              {/* Icon Placeholder */}
              <div className="absolute left-14 top-16 z-10 w-24 h-24">
                 <Image
    src={nurturing}
    alt="Happiness Index"
    width={95}
    height={95}
    className="object-contain"
  />
              </div>

              {/* Content */}
              <div className="absolute left-[28%] top-[52%] pr-4 z-10">
                <h3 className="font-black text-black leading-tight text-[18px]">
                  WOW Schooling
                </h3>
                <p className="font-black text-black leading-tight text-[18px]">
                  nurturing
                  <br />
                  "21st Century
                  <br />
                  Skills"
                </p>
              </div>
            </div>

            {/* ================= CENTER BADGE ================= */}
            <div
              className="
                absolute
                left-1/2
                top-1/2
                -translate-x-1/2
                -translate-y-1/2
                z-30
              "
            >
              <div
                className="
                  relative
                  w-[185px]
                  h-[205px]
                  bg-gradient-to-b
                  from-[#4B67C8]
                  via-[#7D4B9C]
                  to-[#E33D37]
                  text-white
                  text-center
                  px-4
                  py-12
                  font-extrabold
                  leading-tight
                  text-[18px]
                  shadow-2xl
                "
                style={{
                  clipPath:
                    "polygon(0 0,100% 0,100% 78%,50% 100%,0 78%)",
                }}
              >
                EXCELLENCE
                <br />
                THROUGH
                <br />
                ELITE
                <br />
                EXPRESSIONS
              </div>
            </div>
          </div>
         </div>

          {/* RIGHT GRID */}
         <div className="lg:col-span-5">
           <div className="flex flex-col justify-center h-full">
            <Heading
              smallTag="Core Philosophy"
              title="ACHARIYA VALUES"
              align="left"
            />
            
            <div className="">
              {valuesList.map((item, idx) => {
                const IconComponent = item.icon;
                const isLightBlue = item.color === "#A8D8E8";
                const isYellow = item.color === "#F6E600";
                const iconColor = isLightBlue ? "#1E3A8A" : isYellow ? "#ED1C24" : "#FFFFFF";

                return (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-2.5 rounded-xl border border-transparent hover:border-brand-red/15 hover:bg-white/50 dark:hover:bg-brand-dark/50 hover:shadow-xs transition-all duration-300 group hover:translate-x-2 cursor-default"
                  >
                    <div 
                      className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white shadow-xs transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: item.color }}
                    >
                      <IconComponent 
                        color={iconColor}
                        style={{ color: iconColor }}
                        className="w-4 h-4" 
                        strokeWidth={2.5} 
                      />
                    </div>
                    <span className="text-brand-dark/70 transition-colors duration-300 group-hover:text-brand-dark dark:group-hover:text-white">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
         </div>
        </div>
      </div>
    </section>
  );
}