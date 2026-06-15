import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import hostelImg from "@/assets/images/hostel/Hostel-1.jpg";
import { Bed, ShieldCheck, HeartPulse, Activity } from "lucide-react";

export default function Hostel() {
  const points = [
    { title: "Living Options", text: "Spacious AC and Non-AC accommodations.", icon: <Bed className="w-5 h-5 text-brand-red" /> },
    { title: "Safety First", text: "Closely monitored with caring wardens.", icon: <ShieldCheck className="w-5 h-5 text-brand-magenta" /> },
    { title: "Nutritional Care", text: "Hygienic, home-style meals curated by nutritionists.", icon: <HeartPulse className="w-5 h-5 text-brand-gold" /> },
    { title: "Hostel Routine", text: "Fitness, meditation, and skill workshops.", icon: <Activity className="w-5 h-5 text-emerald-500" /> }
  ];

  return (
    <section id="hostel" className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Hostel Image */}
        <div className="lg:col-span-5 w-full flex flex-col justify-center order-last lg:order-first">
          <div className="relative group rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 p-3">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={hostelImg}
                alt="Achariya Premium Hostels"
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-yellow font-mono">
                  Boarding & Lodging
                </span>
                <h4 className="font-heading font-bold text-base uppercase leading-snug">
                  Nurturing Environment
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Copy & Highlights */}
        <div className="lg:col-span-7 space-y-6">
          <Heading
            smallTag="Boarding Life"
            title="Premium Hostel Facilities"
            subtitle="A Safe and Nurturing Second Home"
            tagColor="text-brand-magenta"
            titleColor="text-brand-dark dark:text-white"
            align="left"
          />

          <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
            <p>
              Achariya offers <strong>premium hostel facilities</strong> for both school and college students, 
              with options for AC and Non-AC accommodations, designed to provide a safe, clean, and nurturing 
              environment that feels like a second home. Our hostels are spacious, well-ventilated, and closely 
              monitored by caring wardens and staff who ensure every child’s comfort and well-being.
            </p>
            <p>
              Students are served wholesome, hygienic, and home-style meals, curated by nutritionists to support 
              growing minds and bodies. Beyond academics, the hostel life includes a thoughtfully planned routine 
              of physical fitness, meditation, skill-building workshops, group games, and evening reflections to 
              balance learning with personal growth. Emotional care, peer bonding, and weekend recreations are 
              integrated to ease homesickness and make hostel life joyful, enriching, and full of memories.
            </p>
          </div>

          {/* Points Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-brand-dark/5 dark:border-brand-dark/50">
            {points.map((p, i) => (
              <div key={i} className="flex gap-3 items-start">
                <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/5 dark:border-brand-dark/50 flex items-center justify-center">
                  {p.icon}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-xs uppercase tracking-wide text-brand-dark dark:text-brand-light/90">
                    {p.title}
                  </h4>
                  <p className="text-[11px] text-brand-dark/40 dark:text-brand-light/45 font-medium mt-0.5">
                    {p.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
