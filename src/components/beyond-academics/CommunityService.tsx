import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import serviceImg from "@/assets/images/students/Beyond-academy.jpg";
import { Heart, Globe, Users, Trophy } from "lucide-react";

export default function CommunityService() {
  const pillars = [
    { title: "Social Empathy", text: "Inculcating civic responsibility and support for local communities.", icon: <Heart className="w-5 h-5 text-brand-red" /> },
    { title: "Global Awareness", text: "Fostering awareness about global issues and eco-responsibility.", icon: <Globe className="w-5 h-5 text-brand-magenta" /> },
    { title: "Active Engagement", text: "Encouraging hands-on volunteering and social awareness drives.", icon: <Users className="w-5 h-5 text-brand-gold" /> }
  ];

  return (
    <section id="community-service" className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Image */}
        <div className="lg:col-span-5 w-full flex flex-col justify-center order-last lg:order-first">
          <div className="relative group rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 p-3">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={serviceImg}
                alt="Achariya Community Service"
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-yellow font-mono">
                  Social Responsibility
                </span>
                <h4 className="font-heading font-bold text-base uppercase leading-snug">
                  Enriching Lives, Empowering Minds
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Copy & Details */}
        <div className="lg:col-span-7 space-y-6">
          <Heading
            smallTag="Civic Contribution"
            title="Community Service & Values"
            subtitle="Raising Compassionate and Active Citizens"
            tagColor="text-brand-red"
            titleColor="text-brand-dark dark:text-white"
            align="left"
          />

          <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
            <p>
              We at <strong>ACHARIYA WORLD CLASS EDUCATION</strong> made our beginnings at the dawn of the millennium, 
              humble in origins, lofty in aspirations. Two decades on, we take great pride in having revolutionized the 
              space of education, staying away from the outdated 20th century — 
              <span className="text-brand-red font-semibold">INFORMATION based</span> — schooling and embracing the updated, 
              21st Century, <span className="text-brand-magenta font-semibold">INTELLIGENCE based</span> schooling.
            </p>
            <p>
              At the centre of ACHARIYA’s phenomenal success story lies the Multiple Intelligence (MI) based schooling. 
              Our teachers see every child as a future Icon and using advanced tools like BMIT (Brain Mapping Intelligence Tests) 
              map a child’s interests to their inherent abilities and guide them to their destination of glory.
            </p>
            <p>
              Standing tall as testimony to our approach are thousands of our alumni, excelling in their own ways 
              across fields like academics, sports, fine arts, law, Business, science & technology, medicine and research.
            </p>
          </div>

          {/* Social Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-brand-dark/5 dark:border-brand-dark/50">
            {pillars.map((p, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/5 dark:border-brand-dark/50 flex items-center justify-center">
                    {p.icon}
                  </div>
                  <h5 className="font-heading font-bold text-xs uppercase tracking-wide text-brand-dark dark:text-brand-light/90">
                    {p.title}
                  </h5>
                </div>
                <p className="text-[11px] text-slate-455 dark:text-brand-light/45 font-medium leading-relaxed">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
