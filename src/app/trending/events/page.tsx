"use client";

import React, { useState } from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import { Calendar, MapPin, Clock, ArrowRight, Sparkles, Plus, Award } from "lucide-react";

interface SchoolEvent {
  id: number;
  title: string;
  desc: string;
  date: string;
  time: string;
  location: string;
  image: string;
  status: "upcoming" | "past";
}

const mockEvents: SchoolEvent[] = [
  {
    id: 1,
    title: "BMIT Mapping & Parenting Workshop",
    desc: "A hands-on session for parents to understand visual, auditory, and kinesthetic profiles and how to guide learning.",
    date: "July 15, 2026",
    time: "10:00 AM - 1:00 PM",
    location: "Main Auditorium, Puducherry",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
    status: "upcoming",
  },
  {
    id: 2,
    title: "National Science & AI Expo 2026",
    desc: "Exhibiting dynamic student creations in artificial intelligence, voice assistants, and robotics prototypes.",
    date: "August 04, 2026",
    time: "9:00 AM - 4:00 PM",
    location: "Indoor Stadium, Chennai Campus",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    status: "upcoming",
  },
  {
    id: 3,
    title: "Achariya Annual Sports Day Meet",
    desc: "Celebrating student balance and physical excellence with track sprints, gymnastics, and yoga formations.",
    date: "August 28, 2026",
    time: "8:00 AM - 2:00 PM",
    location: "Athletics Complex, Erode Campus",
    image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop",
    status: "upcoming",
  },
  {
    id: 4,
    title: "Montessori Kindergarten Graduation Day",
    desc: "Celebrating the transition of our early-years learners into primary schooling stages.",
    date: "May 12, 2026",
    time: "10:00 AM - 12:30 PM",
    location: "Feeder Campus, Puducherry",
    image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=800&auto=format&fit=crop",
    status: "past",
  },
  {
    id: 5,
    title: "Inter-School Chess & Strategy Cup",
    desc: "A strategic tournament hosting players from 25 CBSE schools across South India.",
    date: "April 18, 2026",
    time: "9:00 AM - 5:00 PM",
    location: "Seminar Hall, Coimbatore Campus",
    image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=800&auto=format&fit=crop",
    status: "past",
  },
  {
    id: 6,
    title: "Golden Smile Meditation Retreat",
    desc: "A weekend concentration and stress-management session for secondary students before board exams.",
    date: "March 20, 2026",
    time: "7:00 AM - 9:00 AM",
    location: "Green Glades, Villupuram Campus",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
    status: "past",
  },
];

export default function EventsPage() {
  const [filter, setFilter] = useState<"all" | "upcoming" | "past">("all");

  const filteredEvents = filter === "all"
    ? mockEvents
    : mockEvents.filter((ev) => ev.status === filter);

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="School Events" />

      {/* Filter Options */}
      <section className="py-10 container mx-auto px-6">
        <div className="flex justify-center gap-3 border-b border-brand-dark/5 dark:border-white/5 pb-6">
          {[
            { label: "All Events", value: "all" },
            { label: "Upcoming Events", value: "upcoming" },
            { label: "Past Highlights", value: "past" },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value as any)}
              className={`
                px-5 py-2.5 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer
                ${filter === opt.value
                  ? "bg-brand-red text-white shadow-md scale-105"
                  : "bg-white dark:bg-[#1a1a1a] text-brand-dark/70 dark:text-white/70 border border-brand-dark/10 dark:border-white/10 hover:border-brand-red"
                }
              `}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {filteredEvents.map((ev) => (
            <div
              key={ev.id}
              className="group bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            >
              {/* Event Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={ev.image}
                  alt={ev.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                />
                <span className={`
                  absolute top-4 left-4 z-10 font-mono text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm text-white
                  ${ev.status === "upcoming" ? "bg-brand-red animate-pulse" : "bg-brand-dark/75"}
                `}>
                  {ev.status}
                </span>
              </div>

              {/* Event Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3 font-sans">
                  
                  {/* Meta Details */}
                  <div className="flex flex-col gap-1.5 text-xs text-brand-dark/50 dark:text-brand-light/50 font-semibold border-b border-brand-dark/5 dark:border-white/5 pb-2.5">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-brand-red" />
                      {ev.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} className="text-brand-magenta" />
                      {ev.time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-brand-gold" />
                      {ev.location}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-black text-brand-dark dark:text-white text-base uppercase tracking-tight leading-snug group-hover:text-brand-red dark:group-hover:text-brand-yellow transition-colors duration-200">
                    {ev.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs md:text-sm text-brand-dark/65 dark:text-brand-light/65 leading-relaxed">
                    {ev.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-dark/5 dark:border-white/5 flex justify-end">
                  <button className="inline-flex items-center gap-1.5 font-sans font-bold text-xs uppercase text-brand-red dark:text-brand-yellow group-hover:translate-x-1 transition-transform duration-200">
                    {ev.status === "upcoming" ? "Enquire / Register" : "View Details"}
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
