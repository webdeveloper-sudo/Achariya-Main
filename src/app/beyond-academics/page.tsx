import React from "react";
import Image from "next/image";
import FiveArtsDetail from "@/components/beyond-academics/FiveArtsDetail";
import Infrastructure from "@/components/beyond-academics/Infrastructure";
import Hostel from "@/components/beyond-academics/Hostel";
import Transport from "@/components/beyond-academics/Transport";
import CommunityService from "@/components/beyond-academics/CommunityService";

// Import UI elements
import Button from "@/components/ui/Button";

// Import icons
import { Sparkles, Palette, School, Bed, Navigation, Heart } from "lucide-react";

// Import images
import heroBannerBg from "@/assets/images/bg/Beyond-academy-banner.jpg";

export const metadata = {
  title: "Beyond Academics | ACHARIYA World Class Education",
  description: "Explore ACHARIYA's rich co-curricular programs: the 5 Arts curriculum, world-class hostels, secure transport, infrastructure, and community service.",
};

export default function BeyondAcademicsPage() {
  const sections = [
    { name: "5 Arts Curriculum", id: "#five-arts", icon: <Palette size={14} /> },
    { name: "Infrastructure", id: "#infrastructure", icon: <School size={14} /> },
    { name: "Premium Hostel", id: "#hostel", icon: <Bed size={14} /> },
    { name: "Transport System", id: "#transport", icon: <Navigation size={14} /> },
    { name: "Community Service", id: "#community-service", icon: <Heart size={14} /> }
  ];

  return (
    <main className="flex-1 flex flex-col bg-brand-dark/5/50 dark:bg-brand-dark/95/20">
      
      {/* 1. HERO BANNER */}
      <section className="relative h-[45vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroBannerBg}
            alt="ACHARIYA Beyond Academics Hero Banner"
            fill
            priority
            className="object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/75 to-brand-red-dark/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-black/35" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-white mt-12">
          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-red/20 border border-brand-red/30 text-brand-yellow text-xs font-bold font-mono tracking-widest uppercase">
              <Sparkles size={12} className="animate-pulse" /> Holistic Development
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-heading leading-tight uppercase text-white drop-shadow-md">
              Beyond Academics
            </h1>
            
            <p className="text-base md:text-lg lg:text-xl font-medium text-brand-dark/20 font-sans max-w-2xl leading-relaxed">
              Nurturing Talents, Values, and Lifelong Physical & Spiritual Skills.
            </p>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-brand-dark/5 dark:bg-brand-dark/95 clip-path-triangle opacity-10" />
      </section>

      {/* 2. SECTION ANCHOR NAVIBAR (Sticky Sub-nav) */}
      <div className="w-full bg-white dark:bg-brand-dark/90 border-b border-brand-dark/8 dark:border-brand-dark/50 sticky top-[72px] z-30 shadow-sm backdrop-blur-md bg-white/95 dark:bg-brand-dark/90/95">
        <div className="container mx-auto px-6 overflow-x-auto py-3 scrollbar-none">
          <div className="flex items-center space-x-6 lg:justify-center min-w-max">
            {sections.map((sec, idx) => (
              <a
                key={idx}
                href={sec.id}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-brand-dark/60 dark:text-brand-light/80 hover:text-brand-red dark:hover:text-brand-yellow hover:bg-brand-dark/5 dark:hover:bg-brand-dark/80 transition-all"
              >
                {sec.icon}
                <span>{sec.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 3. SECTIONS CONTENT */}
      <div className="divide-y divide-brand-dark/5 dark:divide-slate-900">
        <FiveArtsDetail />
        <Infrastructure />
        <Hostel />
        <Transport />
        <CommunityService />
      </div>

      {/* 4. CALL TO ACTION FOR ENROLMENT */}
      <section className="py-16 md:py-24 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-brand-red to-brand-red-dark text-white rounded-3xl shadow-xl p-8 md:p-16 relative overflow-hidden group">
          {/* Subtle decorations */}
          <div className="absolute -left-12 -top-12 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none" />
          <div className="absolute -right-12 -bottom-12 w-24 h-24 bg-brand-yellow/10 rounded-full blur-xl pointer-events-none" />

          <div className="space-y-6 relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-brand-yellow text-xs font-bold font-mono tracking-widest uppercase">
              Balanced Growth Focus
            </span>

            <h2 className="text-3xl md:text-4xl font-heading font-black uppercase leading-tight text-white">
              Cultivate Mind, Body & Spirit
            </h2>

            <p className="text-white/80 font-medium max-w-xl mx-auto leading-relaxed text-sm md:text-base">
              ACHARIYA goes beyond textbook study. We provide opportunities for full vocational, social, cultural, and leadership development.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <Button btnText="Select a Campus" link="/#find-campuses" />
              <Button btnText="Enquire Now" link="/#contact" variant="secondary" />
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
