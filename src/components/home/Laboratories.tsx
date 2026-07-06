"use client";

import React, { useState } from "react";
import Heading from "@/components/ui/Heading";
import Link from "next/link";

// ─── Lab data ───
interface LabItem {
  id: number;
  title: string;
  description: string;
  image: string;
  tag: string;
}

const labs: LabItem[] = [
  {
    id: 1,
    title: "Physics Laboratory",
    description: "Hands-on exploration of mechanics, optics, electricity and waves with precision instruments that bring every theory to life.",
    image: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?q=80&w=1200&auto=format&fit=crop",
    tag: "Science",
  },
  {
    id: 2,
    title: "Chemistry Laboratory",
    description: "Fully equipped with fume hoods, reagents, and safety stations for organic, inorganic, and analytical chemistry experiments.",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1200&auto=format&fit=crop",
    tag: "Science",
  },
  {
    id: 3,
    title: "Biology Laboratory",
    description: "High-powered microscopes, specimen collections, and dissection tools enabling deep study of living systems.",
    image: "https://images.unsplash.com/photo-1579165466741-7f35e4755660?q=80&w=1200&auto=format&fit=crop",
    tag: "Science",
  },
  {
    id: 4,
    title: "Computer Science Lab",
    description: "Modern workstations with high-speed internet, coding environments, and STEM software for digital fluency and programming.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop",
    tag: "Technology",
  },
  {
    id: 5,
    title: "Robotics & Innovation Lab",
    description: "Kits, sensors, servo motors, and 3D printers enabling students to design, build, and program intelligent machines.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1200&auto=format&fit=crop",
    tag: "STEM",
  },
  {
    id: 6,
    title: "AI & Machine Learning Lab",
    description: "GPU-powered systems with datasets and ML frameworks to introduce students to the frontier of artificial intelligence.",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?q=80&w=1200&auto=format&fit=crop",
    tag: "Technology",
  },
  {
    id: 7,
    title: "Mathematics Laboratory",
    description: "Geo-boards, tangrams, 3D solids, and interactive tools making abstract concepts tangible and visual for every learner.",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1200&auto=format&fit=crop",
    tag: "Mathematics",
  },
  {
    id: 8,
    title: "Language & Communication Lab",
    description: "Audio-visual booths and software for pronunciation, listening, and multilingual communication skill development.",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1200&auto=format&fit=crop",
    tag: "Languages",
  },
  {
    id: 9,
    title: "Geography & Social Science Lab",
    description: "Relief models, globes, map projectors, and GIS tools enabling spatial reasoning and world affairs exploration.",
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop",
    tag: "Social Sciences",
  },
  {
    id: 10,
    title: "Art, Craft & Design Studio",
    description: "A vibrant creative studio stocked with paints, ceramics, digital art tools, and design boards for expressive learning.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop",
    tag: "Arts",
  },
];

// ─── Category tag colors — consistent with brand palette ───
const tagColorMap: Record<string, string> = {
  Science:        "bg-brand-red text-white",
  Technology:     "bg-brand-dark text-white",
  STEM:           "bg-[#7C3EA1] text-white",
  Mathematics:    "bg-[#4F80C7] text-white",
  Languages:      "bg-[#EF8328] text-white",
  "Social Sciences": "bg-[#1FA0B2] text-white",
  Arts:           "bg-brand-magenta text-white",
};

// ─── Individual Lab Card — uniform 4/3 aspect ratio ───
function LabCard({ lab }: { lab: LabItem }) {
  return (
    <div className="relative overflow-hidden rounded-2xl group shadow-md hover:shadow-2xl transition-all duration-500 border border-brand-dark/5 dark:border-brand-dark/50 aspect-[4/2]">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
        style={{ backgroundImage: `url(${lab.image})` }}
        aria-hidden="true"
      />

      {/* Permanent dark gradient — always readable */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />

      {/* Hover tl gradient — deepens bottom-right on hover */}
      <div className="absolute inset-0 bg-gradient-to-tl from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      {/* Tag — top left */}
      <div className="absolute top-4 left-4 z-20">
        <span className={`inline-block font-mono font-bold text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm ${
          tagColorMap[lab.tag] ?? "bg-brand-dark text-white"
        }`}>
          {lab.tag}
        </span>
      </div>

      {/* Content — bottom right */}
      <div className="absolute bottom-0 right-0 z-20 max-w-[80%] p-5 md:p-6 text-right">
        <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1.5">
          Laboratory {String(lab.id).padStart(2, "0")}
        </span>
        <h3 className="font-heading font-black text-white text-lg md:text-xl uppercase tracking-tight leading-tight drop-shadow-sm">
          {lab.title}
        </h3>
        <div className="flex justify-end mt-2 mb-3">
          <div className="h-[2px] w-8 bg-brand-red rounded-full" />
        </div>
        <p className="font-sans text-sm text-white/80 leading-relaxed max-w-xs ml-auto max-h-0 overflow-hidden opacity-0 translate-y-2 group-hover:max-h-24 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-out">
          {lab.description}
        </p>
      </div>
    </div>
  );
}

// ─── Main Section ───
export default function Laboratories() {
  return (
    <section
      id="laboratories"
      className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20"
    >
      <Heading
        smallTag="State-of-the-Art Facilities"
        title="Our Laboratories"
        subtitle="Every Achariya campus is equipped with world-class specialised laboratories, empowering students to learn through discovery, experimentation, and innovation."
        align="center"
      />

      {/* Uniform 2-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mt-10">
        {labs.map((lab) => (
          <LabCard key={lab.id} lab={lab} />
        ))}
      </div>
    </section>
  );
}
