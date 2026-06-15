"use client";

import React, { useState } from "react";
import Image from "next/image";
import Heading from "../ui/Heading";
import championImage from "@/assets/images/students/champion-template.jpg";
import { Calendar, MapPin, Award } from "lucide-react";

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


interface ChampionItem {
  id: number;
  name: string;
  title: string;
  achievement: string;
  category: "Sports" | "Academics" | "Arts" | "Science & Tech";
  date: string;
  venue: string;
}

const championsData: ChampionItem[] = [
  {
    id: 1,
    name: "Siddharth Verma",
    title: "Gold Medalist",
    achievement: "Secured 1st Place in the National Junior Chess Championship, demonstrating exceptional strategic brilliance and remaining undefeated throughout the tournament.",
    category: "Sports",
    date: "November 2025",
    venue: "National Chess Academy, Bengaluru"
  },
  {
    id: 2,
    name: "Ananya Iyer",
    title: "Olympiad Rank 1",
    achievement: "Achieved All India Rank 1 in the Science Olympiad Foundation (SOF) National Cyber Olympiad.",
    category: "Academics",
    date: "December 2025",
    venue: "New Delhi"
  },
  {
    id: 3,
    name: "Pranav Mukund",
    title: "Best Young Innovator",
    achievement: "Designed and prototyped an eco-friendly smart irrigation system powered by solar energy, earning the highly prestigious 'Best Young Innovator' prize at the South Zone Science & Innovation Exhibition.",
    category: "Science & Tech",
    date: "January 2026",
    venue: "IIT Madras, Chennai"
  },
  {
    id: 4,
    name: "Meera Krishnan",
    title: "1st Prize - Bharatanatyam",
    achievement: "Won the top award in the solo classical dance category at the All India Inter-School Cultural Festival.",
    category: "Arts",
    date: "October 2025",
    venue: "Kalakshetra Foundation, Chennai"
  },
  {
    id: 5,
    name: "Rohan Sharma",
    title: "100m Sprint Gold",
    achievement: "Clocked a record 10.92 seconds in the Under-17 category to secure the gold medal at the CBSE Zonal Athletic Meet.",
    category: "Sports",
    date: "September 2025",
    venue: "Nehru Stadium, Coimbatore"
  },
  {
    id: 6,
    name: "Shruti Sen",
    title: "Spell Bee Champion",
    achievement: "Outlasted over 500 contestants from across the nation to claim the title at the National Spelling Bee Championship, displaying a flawless vocabulary and spelling complex words correctly under pressure.",
    category: "Academics",
    date: "August 2025",
    venue: "MM Convention Center, Mumbai"
  },
  {
    id: 7,
    name: "Aditya Nair",
    title: "Robotics Hackathon Winner",
    achievement: "Led a 3-member school team to victory in the Junior Robo-League, building an autonomous obstacle-avoiding bot in under 24 hours.",
    category: "Science & Tech",
    date: "February 2026",
    venue: "BITS Pilani, Goa Campus"
  },
  {
    id: 8,
    name: "Kavya Rajesh",
    title: "State Level Painting - Grand Prize",
    achievement: "Her painting themed 'Harmony in Nature' was chosen as the best entry among thousands of participants and will be displayed at the National Gallery of Art.",
    category: "Arts",
    date: "November 2025",
    venue: "Lalit Kala Akademi, Puducherry"
  },
  {
    id: 9,
    name: "Vikram Seth",
    title: "Table Tennis Gold",
    achievement: "Won the single's trophy in the State Table Tennis Championship after a thrilling five-set finale.",
    category: "Sports",
    date: "October 2025",
    venue: "Sports Complex, Madurai"
  },
  {
    id: 10,
    name: "Diya Menon",
    title: "Outstanding Writer Award",
    achievement: "Awarded first place in the International Creative Writing League for her moving essay on sustainable community building and educational access.",
    category: "Academics",
    date: "December 2025",
    venue: "Online / Global Registry"
  },
  {
    id: 11,
    name: "Harish Raghavan",
    title: "National Talent Search Scholar",
    achievement: "Successfully cleared both stages of the National Talent Search Examination (NTSE) to earn the prestigious central government scholarship.",
    category: "Academics",
    date: "January 2026",
    venue: "NCERT, New Delhi"
  },
  {
    id: 12,
    name: "Tara D'Souza",
    title: "State Yoga Championship Gold",
    achievement: "Represented the district and won gold in the artistic yoga category, scoring a perfect 10/10 from the jury for her flexibility and pose transitions.",
    category: "Sports",
    date: "September 2025",
    venue: "YMCA Ground, Puducherry"
  },
  {
    id: 13,
    name: "Sanjay Swaminathan",
    title: "Solo Keyboard - First Place",
    achievement: "Received the highest honors in Trinity College London's regional piano and keyboard showcase.",
    category: "Arts",
    date: "November 2025",
    venue: "Music Academy, Chennai"
  },
  {
    id: 14,
    name: "Nikhil & Team",
    title: "National Science Congress Finalists",
    achievement: "Selected to present their innovative research project on converting ocean wave energy to electrical power at the National Children's Science Congress.",
    category: "Science & Tech",
    date: "December 2025",
    venue: "Science City, Kolkata"
  },
  {
    id: 15,
    name: "Abhinav Anand",
    title: "Silambam Martial Arts Champion",
    achievement: "Won the Gold Medal in double-stick rotation at the Tamil Nadu State Silambam Association Meet.",
    category: "Sports",
    date: "August 2025",
    venue: "Indoor Stadium, Trichy"
  },
  {
    id: 16,
    name: "Riya Kapoor",
    title: "English Debate - Best Speaker",
    achievement: "Secured the Best Speaker award in the prestigious Annual Rotary Club Inter-School Debate Championship, arguing persuasively on the ethical dimensions of AI.",
    category: "Academics",
    date: "October 2025",
    venue: "Rotary Hall, Puducherry"
  },
  {
    id: 17,
    name: "Riya Kapoor",
    title: "English Debate - Best Speaker",
    achievement: "Secured the Best Speaker award in the prestigious Annual Rotary Club Inter-School Debate Championship, arguing persuasively on the ethical dimensions of AI.",
    category: "Academics",
    date: "October 2025",
    venue: "Rotary Hall, Puducherry"
  },
  {
    id: 18,
    name: "Riya Kapoor",
    title: "English Debate - Best Speaker",
    achievement: "Secured the Best Speaker award in the prestigious Annual Rotary Club Inter-School Debate Championship, arguing persuasively on the ethical dimensions of AI.",
    category: "Academics",
    date: "October 2025",
    venue: "Rotary Hall, Puducherry"
  }
];

// Assign a height class to each card for varied masonry effect — cycles through 4 sizes
const heightClasses = [
  "h-48",   // short
  "h-64",   // medium-short
  "h-80",   // medium-tall
  "h-56",   // medium
];

function getHeightClass(index: number): string {
  // Use a non-sequential pattern so consecutive cards in a column vary nicely
  const pattern = [2, 0, 3, 1, 3, 2, 0, 1, 2, 3, 1, 0, 3, 1, 2, 0];
  return heightClasses[pattern[index % pattern.length]];
}

const categories = ["All", "Academics", "Sports", "Arts", "Science & Tech"] as const;
type CategoryFilter = typeof categories[number];

export default function OurChampions() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filteredChampions = activeCategory === "All"
    ? championsData
    : championsData.filter(c => c.category === activeCategory);

  return (
    <section id="our-champions" className="py-16 md:py-24 container mx-auto px-6 bg-transparent scroll-mt-20">
      <Heading
        smallTag="Student Achievements"
        title="Our Hall of Champions"
        subtitle="Celebrating our students' outstanding milestones in academics, sports, leadership, and the arts."
        align="center"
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
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
        {filteredChampions.map((item, index) => (
          <div
            key={item.id}
            className="break-inside-avoid mb-4 group relative rounded-md overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer"
          >
            {/* Image block — variable height creates masonry effect */}
            <div className={`relative w-full ${getHeightClass(index)} overflow-hidden`}>
              <Image
                src={sportsImages[index % sportsImages.length]}
                alt={item.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Category badge — top right, always visible */}
              {/* <div className="absolute top-3 right-3 z-10 bg-brand-red/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                {item.category}
              </div> */}

              {/* Hover overlay — slides up from bottom */}
              <div className="absolute inset-x-0 bottom-0 z-10 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-in-out">
                {/* Gradient backdrop */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent" />

                {/* Detail content */}
                <div className="relative px-4 pt-8 pb-4 space-y-2">
                 

                  {/* Name */}
                  <h3 className="font-heading font-black text-sm text-white leading-tight uppercase">
                    {item.name}
                  </h3>
                   {/* Title / award */}
                  <div className="flex items-center gap-1.5 text-[16px] text-brand-light font-bold uppercase tracking-wider font-mono">
                    <Award className="w-6 h-6 flex-shrink-0" />
                    <span>{item.title}</span>
                  </div>

                  {/* Achievement */}
                  {/* <p className="text-[11px] text-white/80 font-medium leading-relaxed line-clamp-3">
                    {item.achievement}
                  </p> */}

                  {/* Venue & Date */}
                  {/* <div className="pt-1 space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] text-white/60">
                      <MapPin className="w-3 h-3 text-brand-red flex-shrink-0" />
                      <span className="truncate">{item.venue}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-white/60">
                      <Calendar className="w-3 h-3 text-brand-gold flex-shrink-0" />
                      <span>{item.date}</span>
                    </div>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}