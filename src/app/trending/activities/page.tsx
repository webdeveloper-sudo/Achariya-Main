"use client";

import React, { useState } from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import { Sparkles, ArrowRight, Brain, Music, Palette, Code, Award, Compass } from "lucide-react";

interface ActivityClub {
  id: number;
  title: string;
  desc: string;
  category: string;
  image: string;
  icon: React.ReactNode;
  highlights: string[];
}

const mockActivities: ActivityClub[] = [
  {
    id: 1,
    title: "Robotics & Coding Club",
    desc: "A hands-on coding workshop teaching Python, block programming, and physical electronics wiring to build IoT systems.",
    category: "STEM & Technology",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=600&auto=format&fit=crop",
    icon: <Code className="w-5 h-5 text-brand-red" />,
    highlights: ["Blockly & Python coding", "Robotics kit construction", "Annual Hackathon tournaments"],
  },
  {
    id: 2,
    title: "Chess & Strategy Guild",
    desc: "Nurturing logical thinking, forecasting, and decision patterns. Students learn tactical play, openings, and endgames.",
    category: "Mind & Strategy",
    image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=600&auto=format&fit=crop",
    icon: <Brain className="w-5 h-5 text-blue-500" />,
    highlights: ["Grandmaster coaching", "Interschool chess leagues", "Digital analysis boards"],
  },
  {
    id: 3,
    title: "Music & Theatre Club",
    desc: "Cultivating right-brain hemispheres with classical/western vocals, keyboards, guitar playing, and stage productions.",
    category: "Performing Arts",
    image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=600&auto=format&fit=crop",
    icon: <Music className="w-5 h-5 text-brand-magenta" />,
    highlights: ["Choral singing", "Keyboard & percussion sessions", "Annual drama fests"],
  },
  {
    id: 4,
    title: "Eco-Warriors & Gardening",
    desc: "Nurturing physical and emotional empathy. Students learn soil maintenance, sapling planting, and environmental recycling.",
    category: "Community & Nature",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=600&auto=format&fit=crop",
    icon: <Compass className="w-5 h-5 text-emerald-500" />,
    highlights: ["Organic farming guidelines", "Recycling campaigns", "Nature trail camps"],
  },
  {
    id: 5,
    title: "Art & Calligraphy workshop",
    desc: "Developing fine motor skills, focus, and visual reasoning through painting, sketching, and calligraphic scripts.",
    category: "Fine Arts",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=600&auto=format&fit=crop",
    icon: <Palette className="w-5 h-5 text-brand-gold" />,
    highlights: ["Watercolour painting", "Clay moulding fests", "Art exhibitions"],
  },
  {
    id: 6,
    title: "Oratory & Public Speaking",
    desc: "Building leadership, diction, body language, and voice modulation. Nurturing future diplomats and debaters.",
    category: "Self-Development",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=600&auto=format&fit=crop",
    icon: <Award className="w-5 h-5 text-indigo-500" />,
    highlights: ["Mock Parliament sessions", "Extempore speaking fests", "Elocution tournaments"],
  },
];

const categories = ["All", "STEM & Technology", "Mind & Strategy", "Performing Arts", "Community & Nature", "Fine Arts", "Self-Development"];

export default function ActivitiesPage() {
  const [selectedCat, setSelectedCat] = useState("All");

  const filteredActs = selectedCat === "All"
    ? mockActivities
    : mockActivities.filter((act) => act.category === selectedCat);

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="Student Activities" />

      {/* Filter Tabs */}
      <section className="py-10 container mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-3 border-b border-brand-dark/5 dark:border-white/5 pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`
                px-5 py-2.5 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer
                ${selectedCat === cat
                  ? "bg-brand-red text-white shadow-md scale-105"
                  : "bg-white dark:bg-[#1a1a1a] text-brand-dark/70 dark:text-white/70 border border-brand-dark/10 dark:border-white/10 hover:border-brand-red"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {filteredActs.map((act) => (
            <div
              key={act.id}
              className="group bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            >
              {/* Activity Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={act.image}
                  alt={act.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                />
                <span className="absolute top-4 left-4 z-10 bg-brand-red dark:bg-brand-yellow text-white dark:text-brand-dark font-mono text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm">
                  {act.category}
                </span>
              </div>

              {/* Activity Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3 font-sans">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-brand-red/5 dark:bg-brand-yellow/5 flex items-center justify-center flex-shrink-0">
                      {act.icon}
                    </div>
                    <h3 className="font-heading font-black text-brand-dark dark:text-white text-base uppercase tracking-tight leading-snug group-hover:text-brand-red dark:group-hover:text-brand-yellow transition-colors duration-200">
                      {act.title}
                    </h3>
                  </div>

                  <p className="text-xs md:text-sm text-brand-dark/65 dark:text-brand-light/65 leading-relaxed">
                    {act.desc}
                  </p>

                  {/* Highlights Bullet List */}
                  <ul className="space-y-1.5 pt-2">
                    {act.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-brand-dark/60 dark:text-brand-light/60 font-sans font-medium">
                        <div className="w-1 h-1 rounded-full bg-brand-red dark:bg-brand-yellow flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-brand-dark/5 dark:border-white/5 flex justify-end">
                  <button className="inline-flex items-center gap-1.5 font-sans font-bold text-xs uppercase text-brand-red dark:text-brand-yellow group-hover:translate-x-1 transition-transform duration-200">
                    Join / Enquire
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
