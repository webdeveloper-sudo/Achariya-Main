import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import transportImg from "@/assets/images/transports/Transport-1.jpg";
import { Navigation, Users, ShieldAlert, Clock } from "lucide-react";

export default function Transport() {
  const safetyFeatures = [
    { title: "GPS Tracking", text: "Real-time location monitoring on all routes.", icon: <Navigation className="w-5 h-5 text-brand-red" /> },
    { title: "Caring Attendants", text: "Trained staff accompanying kids on every ride.", icon: <Users className="w-5 h-5 text-brand-magenta" /> },
    { title: "Punctual Timings", text: "Structured routes with fixed schedule times.", icon: <Clock className="w-5 h-5 text-brand-gold" /> },
    { title: "Emergency Support", text: "Rigorous safety checks and protocols in place.", icon: <ShieldAlert className="w-5 h-5 text-emerald-500" /> }
  ];

  return (
    <section id="transport" className="py-16 md:py-24 border-t border-brand-dark/5 dark:border-brand-dark/60 bg-brand-dark/5/20 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Copy & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <Heading
              smallTag="Secure Transit"
              title="Safe & Reliable Transport"
              subtitle="Punctual, Secure and GPS-Enabled"
              tagColor="text-brand-red"
              titleColor="text-brand-dark dark:text-white"
              align="left"
            />

            <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
              <p>
                Achariya provides a <strong>safe, reliable, and well-organized transport system</strong> that 
                connects students from various parts of the city and nearby towns to our campuses seamlessly. 
                Our fleet of GPS-enabled buses is operated by trained drivers and accompanied by caring attendants 
                to ensure complete student safety and supervision throughout the journey.
              </p>
              <p>
                Each route is carefully planned with fixed timings, real-time tracking, and emergency support protocols 
                in place. With comfortable seating, punctual service, and strict safety checks, the Achariya transport 
                facility ensures that every child’s travel to school is not just convenient, but also calm, secure, 
                and parent-friendly.
              </p>
            </div>

            {/* Safety Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-brand-dark/5 dark:border-brand-dark/50">
              {safetyFeatures.map((f, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-white dark:bg-brand-dark/90 border border-brand-dark/5 dark:border-brand-dark/50 flex items-center justify-center">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-xs uppercase tracking-wide text-brand-dark dark:text-brand-light/90">
                      {f.title}
                    </h4>
                    <p className="text-[11px] text-brand-dark/40 dark:text-brand-light/45 font-medium mt-0.5">
                      {f.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Transport Image */}
          <div className="lg:col-span-5 w-full flex flex-col justify-center">
            <div className="relative group rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 p-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src={transportImg}
                  alt="Achariya School Buses & Transport Fleet"
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-yellow font-mono">
                    Fleet System
                  </span>
                  <h4 className="font-heading font-bold text-base uppercase leading-snug">
                    GPS-Enabled Transit
                  </h4>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
