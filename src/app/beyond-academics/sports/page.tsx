import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import bannerBg from "@/assets/images/sports/Sports.jpg";
import { Trophy, Star, ShieldCheck, Dumbbell, Compass, Award } from "lucide-react";
import SportsGallery from "@/components/beyond-academics/SportsGallery";

export const metadata = {
  title: "Sports & Physical Education | ACHARIYA Sports Academies",
  description: "Explore our state-of-the-art sports academies, professional coaching, fitness curricula, and champion student achievements in athletics.",
};

const sportsAcademies = [
  {
    title: "Cricket Academy",
    desc: "Equipped with professional nets, bowling machines, and matches on standard pitches guided by expert coaches.",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=600&auto=format&fit=crop",
    icon: <Trophy className="w-7 h-7 text-brand-red" />,
  },
  {
    title: "Football Academy",
    desc: "Lush green grass fields for technical skill development, tactical play, teamwork, and competitive matches.",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=600&auto=format&fit=crop",
    icon: <Dumbbell className="w-7 h-7 text-brand-magenta" />,
  },
  {
    title: "Track & Field",
    desc: "Dedicated tracks for sprint training, high jump, long jump, and specialized endurance routines.",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=600&auto=format&fit=crop",
    icon: <Star className="w-7 h-7 text-brand-gold" />,
  },
  {
    title: "Martial Arts",
    desc: "Specialized training sessions in Karate and Taekwondo focused on building balance, self-defense, and inner control.",
    image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=600&auto=format&fit=crop",
    icon: <ShieldCheck className="w-7 h-7 text-emerald-500" />,
  },
];

export default function SportsPage() {
  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="Sports & Athletics" img={bannerBg} />

      {/* ── Section 1: Overview ───────────────────────────────────────── */}
      <section className="py-16 container mx-auto px-6 bg-white dark:bg-brand-dark rounded-b-3xl shadow-sm border-b border-brand-dark/5 dark:border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Heading
            smallTag="physical excellence"
            title="Nurturing Champions in Mind & Body"
            align="center"
          />
          <p className="font-sans text-brand-dark/70 dark:text-brand-light/75 leading-relaxed text-base">
            At ACHARIYA, sports form an essential pillar of our holistic education. We believe that physical fitness is crucial to developing academic focus, emotional resilience, and team leadership. Through structured training and state-of-the-art facilities, we guide students to excel from interschool matches to national championships.
          </p>
        </div>
      </section>

      {/* ── Section 2: Academies Grid ─────────────────────────────────── */}
      <section className="py-16 container mx-auto px-6">
        <Heading
          smallTag="specialized training"
          title="Our Sports Academies"
          subtitle="Explore the fields of professional fitness and competitive training structures available across our campuses."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {sportsAcademies.map((academy, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col h-full"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={academy.image}
                  alt={academy.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-w-768px) 100vw, 25vw"
                />
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-brand-red/5 dark:bg-brand-yellow/5 flex items-center justify-center flex-shrink-0">
                      {academy.icon}
                    </div>
                    <h3 className="font-heading font-semibold text-brand-dark dark:text-white uppercase text-xl tracking-wide">
                      {academy.title}
                    </h3>
                  </div>
                  <p className="font-sans text-[14px] text-brand-dark/70 dark:text-brand-light/60 leading-relaxed">
                    {academy.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 3: Vision & Achievements ───────────────────────────── */}
      <section className="py-16 bg-white dark:bg-brand-dark border-t border-brand-dark/5 dark:border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Heading
                smallTag="championship mentality"
                title="Building Competitive Spirit & Character"
                align="left"
              />
              <div className="space-y-4 text-brand-dark/70 dark:text-brand-light/75 font-sans leading-relaxed text-sm md:text-base">
                <p>
                  Our sports curriculum is designed by certified physical education experts. We prioritize clean sportsmanship, fitness tracking, and individual strength assessments to make sure every child stays fit and active.
                </p>
                <p>
                  Over the years, Achariya sports teams have brought home numerous regional and state-level trophies in cricket, athletics, and martial arts, paving pathways for sports scholarships and university admissions.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { count: "15+", label: "Professional Coaches" },
                { count: "50+", label: "State Level Medals" },
                { count: "100%", label: "Active Student Participation" },
                { count: "8+", label: "Inter-school Tournaments Hosted" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-brand-light/20 dark:bg-brand-dark/40 border border-brand-dark/20 dark:border-white/5 rounded-2xl p-6 text-center space-y-1"
                >
                  <span className="block text-2xl md:text-3xl font-black text-brand-red dark:text-brand-yellow font-heading">
                    {stat.count}
                  </span>
                  <span className="block text-[10px] uppercase font-mono tracking-wider font-bold text-brand-dark/50 dark:text-brand-light/50">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto">
        <SportsGallery/>
      </section>
    </main>
  );
}
