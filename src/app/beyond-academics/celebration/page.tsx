"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Heading from "@/components/ui/Heading";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import bannerBg from "@/assets/images/bg/New-banner-BG.jpg";
import { Sparkles, Calendar, Heart, Award, Gift, Music, Flame, BookOpen, Smile, Activity, Loader2, Search, X } from "lucide-react";

interface CelebrationFest {
  id: number;
  slug: string;
  title: string;
  desc: string;
  inDepthDesc: string;
  date: string;
  highlights: string[];
  image: string;
  iconName: string;
  gallery: string[];
}

function getFestIcon(iconName: string) {
  switch (iconName) {
    case "Music": return <Music className="w-5 h-5 text-brand-red" />;
    case "Sparkles": return <Sparkles className="w-5 h-5 text-brand-magenta" />;
    case "Gift": return <Gift className="w-5 h-5 text-brand-gold" />;
    case "Award": return <Award className="w-5 h-5 text-emerald-500" />;
    case "Flame": return <Flame className="w-5 h-5 text-orange-500" />;
    case "Activity": return <Activity className="w-5 h-5 text-blue-500" />;
    case "Heart": return <Heart className="w-5 h-5 text-red-500" />;
    case "Smile": return <Smile className="w-5 h-5 text-amber-500" />;
    case "BookOpen": return <BookOpen className="w-5 h-5 text-indigo-500" />;
    default: return <Sparkles className="w-5 h-5 text-brand-magenta" />;
  }
}

export default function CelebrationPage() {
  const [fests, setFests] = useState<CelebrationFest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function fetchCelebrations() {
      try {
        const res = await fetch("/api/celebrations");
        const json = await res.json();
        if (json.success) {
          setFests(json.data);
        }
      } catch (err) {
        console.error("Failed to load celebrations:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCelebrations();
  }, []);

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 min-h-[60vh]">
      {/* Banner */}
      <BannerAndBreadCrumb title="School Celebrations" img={bannerBg} />

      {/* ── Section 1: Overview ───────────────────────────────────────── */}
      <section className="py-16 container mx-auto px-6 bg-white dark:bg-brand-dark rounded-b-3xl shadow-sm border-b border-brand-dark/5 dark:border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Heading
            smallTag="celebrating life"
            title="Spreading Joy, Leadership & Cultural Harmony"
            align="center"
          />
          <p className="font-sans text-brand-dark/70 dark:text-brand-light/75 leading-relaxed text-base">
            At ACHARIYA, our mission is to develop individuals who not only excel intellectually but also learn to celebrate life. Through festivals, events, exhibitions, and performance arts, we foster creative self-expression, cultural harmony, and collaborative spirit. Every event is designed to give students ownership, building leadership, organizational skills, and confidence.
          </p>
        </div>
      </section>

      {/* ── Section 2: Celebrations Grid ──────────────────────────────── */}
      <section className="py-16 container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 pb-6 border-b border-brand-dark/5 dark:border-white/5">
          <div className="text-center md:text-left">
            <Heading
              smallTag="major events"
              title="Festivals & Highlights"
              subtitle="Explore the highlights of community energy and creative displays celebrated across our campuses annually."
              align="left"
            />
          </div>
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <Search className="h-4 w-4 text-brand-dark/40 dark:text-white/40" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fests & events..."
              className="w-full pl-10 pr-10 py-2.5 rounded-full bg-white dark:bg-[#1a1a1a] text-brand-dark dark:text-white text-xs font-semibold border border-brand-dark/10 dark:border-white/10 focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow focus:ring-1 focus:ring-brand-red dark:focus:ring-brand-yellow transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-brand-dark/40 dark:text-white/40 hover:text-brand-red dark:hover:text-brand-yellow transition-colors cursor-pointer border-none bg-transparent"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 text-brand-red animate-spin" />
          </div>
        ) : fests.filter(f => searchQuery === "" || f.title.toLowerCase().includes(searchQuery.toLowerCase()) || f.desc.toLowerCase().includes(searchQuery.toLowerCase()) || (f.highlights || []).some(h => h.toLowerCase().includes(searchQuery.toLowerCase()))).length === 0 ? (
          <div className="text-center py-20 text-brand-dark/40 dark:text-white/40 font-sans">
            No celebrations found matching "{searchQuery}".
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {fests
              .filter(f => searchQuery === "" || f.title.toLowerCase().includes(searchQuery.toLowerCase()) || f.desc.toLowerCase().includes(searchQuery.toLowerCase()) || (f.highlights || []).some(h => h.toLowerCase().includes(searchQuery.toLowerCase())))
              .map((fest) => (
              <Link
                key={fest.slug}
                href={`/beyond-academics/celebration/${fest.slug}`}
                className="group bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full cursor-pointer"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={fest.image}
                    alt={fest.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-w-768px) 100vw, 33vw"
                  />
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-brand-red/5 dark:bg-brand-yellow/5 flex items-center justify-center flex-shrink-0">
                        {getFestIcon(fest.iconName)}
                      </div>
                      <h3 className="font-heading font-black text-brand-dark dark:text-white uppercase text-sm tracking-wide">
                        {fest.title}
                      </h3>
                    </div>
                    <p className="font-sans text-xs text-brand-dark/60 dark:text-brand-light/60 leading-relaxed">
                      {fest.desc}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
