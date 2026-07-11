"use client";

import React, { useState } from "react";
import Image from "next/image";
import Heading from "../ui/Heading";
import { Award, Calendar, MapPin } from "lucide-react";

// Import all sports images to assign to champions
import sports1 from "@/assets/images/sports/sports-1.jpg";
import sports2 from "@/assets/images/sports/sports-2.jpg";
import sports3 from "@/assets/images/sports/sports-3.jpg";
import sports4 from "@/assets/images/sports/sports-4.jpg";
import sports5 from "@/assets/images/sports/sports-5.jpg";
import sports6 from "@/assets/images/sports/sports-6.jpg";
import sports7 from "@/assets/images/sports/sports-7.jpg";
import sports8 from "@/assets/images/sports/sports-8.jpg";
import sports9 from "@/assets/images/sports/sports-9.jpg";
import sports10 from "@/assets/images/sports/sports-10.jpg";
import sports11 from "@/assets/images/sports/sports-11.jpg";
import sports12 from "@/assets/images/sports/sports-12.jpg";
import sports13 from "@/assets/images/sports/sports-13.jpg";
import sportsMain from "@/assets/images/sports/Sports.jpg";
import art2 from "@/assets/images/sports/art-2.jpg";
import art3 from "@/assets/images/sports/art-3.jpg";
import art4 from "@/assets/images/sports/art-4.jpg";
import hp3 from "@/assets/images/sports/hp3.jpg";

const sportsImages = [
  sports1, sports2, sports3, sports4, sports5, sports6, sports7, sports8,
  sports9, sports10, sports11, sports12, sports13, sportsMain, art2, art3,
  art4, hp3
];

const heightClasses = [
  "h-48",   // short
  "h-64",   // medium-short
  "h-80",   // medium-tall
  "h-56",   // medium
];

function getHeightClass(index: number): string {
  const pattern = [2, 0, 3, 1, 3, 2, 0, 1, 2, 3, 1, 0, 3, 1, 2, 0];
  return heightClasses[pattern[index % pattern.length]];
}

export interface SuccessStory {
  name: string;
  accolade: string;
  text: string;
  image?: string;
  category?: string;
  date?: string;
  venue?: string;
}

interface SchoolChampionsProps {
  championsList?: SuccessStory[];
}

const defaultChampions: SuccessStory[] = [
  {
    name: "Sai Krishna",
    accolade: "State Level Athletics Gold Medalist",
    text: "Achieved the gold medal in 100m sprint running events at the State School Games athletic meet.",
    image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=300&auto=format&fit=crop",
    category: "Sports",
    date: "September 2025",
    venue: "Nehru Stadium, Coimbatore"
  },
  {
    name: "Deepika R.",
    accolade: "Board Exam Topper - 98.4%",
    text: "Topped the CBSE Grade XII examination with full marks in Mathematics and Computer Science.",
    image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=300&auto=format&fit=crop",
    category: "Academics",
    date: "May 2025",
    venue: "Chennai Region"
  },
  {
    name: "Aryan Sen",
    accolade: "National Coding Challenge Winner",
    text: "Won first prize in the national junior coding bootcamp hackathon for developing a smart recycling app.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=300&auto=format&fit=crop",
    category: "Science & Tech",
    date: "February 2026",
    venue: "IIT Madras, Chennai"
  }
];

const categories = ["All", "Academics", "Sports", "Arts", "Science & Tech"] as const;
type CategoryFilter = typeof categories[number];

const SchoolChampions: React.FC<SchoolChampionsProps> = ({ championsList }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const displayList = championsList && championsList.length > 0 ? championsList : defaultChampions;

  // Helper to categorize dynamic success stories if category is missing
  const getCategory = (item: SuccessStory): string => {
    if (item.category) return item.category;
    const text = (item.accolade + " " + item.text).toLowerCase();
    if (
      text.includes("sprint") ||
      text.includes("gold") ||
      text.includes("athletics") ||
      text.includes("sports") ||
      text.includes("tennis") ||
      text.includes("yoga") ||
      text.includes("chess") ||
      text.includes("medal") ||
      text.includes("martial") ||
      text.includes("silambam")
    ) {
      return "Sports";
    }
    if (
      text.includes("topper") ||
      text.includes("exam") ||
      text.includes("spell") ||
      text.includes("scholar") ||
      text.includes("ntse") ||
      text.includes("grade") ||
      text.includes("academic") ||
      text.includes("speaker") ||
      text.includes("debate")
    ) {
      return "Academics";
    }
    if (
      text.includes("hackathon") ||
      text.includes("coding") ||
      text.includes("robot") ||
      text.includes("science") ||
      text.includes("technology") ||
      text.includes("innovation") ||
      text.includes("innovator") ||
      text.includes("app") ||
      text.includes("ml") ||
      text.includes("ai")
    ) {
      return "Science & Tech";
    }
    if (
      text.includes("dance") ||
      text.includes("painting") ||
      text.includes("art") ||
      text.includes("music") ||
      text.includes("keyboard") ||
      text.includes("piano") ||
      text.includes("cultural") ||
      text.includes("drawing")
    ) {
      return "Arts";
    }
    return "Academics";
  };

  const filteredChampions = activeCategory === "All"
    ? displayList
    : displayList.filter(c => getCategory(c) === activeCategory);

  return (
    <section id="our-champions" className="py-16 md:py-24 container mx-auto px-6 bg-transparent scroll-mt-20">
      <Heading
        smallTag="Student Achievements"
        title="Our Hall of Champions"
        subtitle="Celebrating our students' outstanding milestones in academics, sports, leadership, and the arts."
        align="center"
        tagColor="text-brand-red dark:text-brand-yellow"
        titleColor="text-brand-dark dark:text-white"
      />

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2.5 md:gap-3.5 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2 rounded-full font-sans text-xs md:text-sm font-semibold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
              activeCategory === category
                ? "bg-brand-red border-brand-red text-white shadow-md hover:bg-brand-red-dark hover:border-brand-red-dark"
                : "bg-white border-brand-dark/10 text-brand-dark/60 hover:border-brand-red/30 hover:text-brand-red dark:bg-brand-dark/90 dark:border-brand-dark/50 dark:text-brand-light/80"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* True Masonry Grid — CSS columns with variable image heights */}
      {filteredChampions.length > 0 ? (
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
          {filteredChampions.map((item, index) => {
            const hasCustomImage = !!item.image && item.image.startsWith("http");
            const finalImage = hasCustomImage ? item.image! : sportsImages[index % sportsImages.length];

            return (
              <div
                key={index}
                className="break-inside-avoid mb-4 group relative rounded-md overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              >
                {/* Image block — variable height creates masonry effect */}
                <div className={`relative w-full ${getHeightClass(index)} overflow-hidden`}>
                  {hasCustomImage ? (
                    <Image
                      src={finalImage as string}
                      alt={item.name}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <Image
                      src={finalImage}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}

                  {/* Hover overlay — slides up from bottom */}
                  <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-in-out">
                    {/* Gradient backdrop */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent h-full" />

                    {/* Detail content */}
                    <div className="relative px-4 pt-8 pb-4 space-y-2 z-20">
                      {/* Name */}
                      <h3 className="font-heading font-black text-sm text-white leading-tight uppercase">
                        {item.name}
                      </h3>
                      {/* Title / award */}
                      <div className="flex items-center gap-1.5 text-xs text-brand-light font-bold uppercase tracking-wider font-mono">
                        <Award className="w-4 h-4 flex-shrink-0 text-brand-yellow" />
                        <span>{item.accolade}</span>
                      </div>

                      {/* Achievement details */}
                      <p className="text-[10px] text-white/80 font-medium leading-relaxed line-clamp-3">
                        {item.text}
                      </p>

                      {/* Venue & Date */}
                      {(item.venue || item.date) && (
                        <div className="pt-1 space-y-0.5 border-t border-white/10 mt-1">
                          {item.venue && (
                            <div className="flex items-center gap-1 text-[9px] text-white/60">
                              <MapPin className="w-2.5 h-2.5 text-brand-red flex-shrink-0" />
                              <span className="truncate">{item.venue}</span>
                            </div>
                          )}
                          {item.date && (
                            <div className="flex items-center gap-1 text-[9px] text-white/60">
                              <Calendar className="w-2.5 h-2.5 text-brand-yellow flex-shrink-0" />
                              <span>{item.date}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 text-brand-dark/50 dark:text-brand-light/50 font-semibold font-sans">
          No achievements found in this category.
        </div>
      )}
    </section>
  );
};

export default SchoolChampions;
