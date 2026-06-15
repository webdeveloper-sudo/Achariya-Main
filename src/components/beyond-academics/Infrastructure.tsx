import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import buildImg from "@/assets/images/campus/AASC-Build.jpg";
import buildImg2 from "@/assets/images/campus/TT-Building.jpg";
import { CheckCircle2, ShieldCheck, HelpCircle } from "lucide-react";

export default function Infrastructure() {
  const highlights = [
    { title: "Smart Classrooms", desc: "Interactive digital environments for multimedia learning." },
    { title: "Meditation Halls", desc: "Serene zones for daily reflection and mindfulness practices." },
    { title: "Secure Campuses", desc: "Monitored green spaces providing safety and peace of mind." }
  ];

  return (
    <section id="infrastructure" className="py-16 md:py-24 border-t border-brand-dark/5 dark:border-brand-dark/60 bg-brand-dark/5/20 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Copy */}
          <div className="lg:col-span-7 space-y-6">
            <Heading
              smallTag="State-Of-The-Art Campuses"
              title="World-Class Infrastructure"
              tagColor="text-brand-red"
              titleColor="text-brand-dark dark:text-white"
              align="left"
            />
            
            <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
              <p>
                Achariya’s infrastructure blends <strong>world-class facilities with Indian values</strong>, 
                offering serene, green, and secure campuses designed to inspire learning and holistic growth. 
                Every space — from smart classrooms to meditation halls — is crafted to nurture excellence, 
                creativity, and consciousness.
              </p>
              <p>
                We believe that the environment is the third teacher. Our campuses provide spacious layouts, 
                vibrant architecture, and dedicated facilities for science, computer labs, robotics, sports, and fine arts. 
                This ensure children learn in a stimulating atmosphere that encourages curiosity and discovery.
              </p>
            </div>

            {/* Bullet List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              {highlights.map((h, i) => (
                <div key={i} className="space-y-1.5 border-l-2 border-brand-red pl-3">
                  <h5 className="font-heading font-bold text-xs uppercase tracking-wide text-brand-dark dark:text-brand-light/90">
                    {h.title}
                  </h5>
                  <p className="text-[11px] text-brand-dark/40 dark:text-brand-light/45 font-medium leading-relaxed">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Campus Images Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md group">
              <Image
                src={buildImg}
                alt="Achariya Campus Building 1"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute bottom-3 left-3 text-[10px] text-white font-bold uppercase tracking-wider">
                Senior Blocks
              </span>
            </div>
            
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md group mt-6 lg:mt-12">
              <Image
                src={buildImg2}
                alt="Achariya Campus Building 2"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <span className="absolute bottom-3 left-3 text-[10px] text-white font-bold uppercase tracking-wider">
                Technology Labs
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
