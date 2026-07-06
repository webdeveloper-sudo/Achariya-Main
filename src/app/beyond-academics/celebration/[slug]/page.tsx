"use client";

import React, { use, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import Heading from "@/components/ui/Heading";
import bannerBg from "@/assets/images/bg/New-banner-BG.jpg";
import { Calendar, CheckCircle2, Award, Loader2 } from "lucide-react";

// Import sports images to use for the gallery fallback as requested
import sports1 from "@/assets/images/sports/sports-1.jpg";
import sports2 from "@/assets/images/sports/sports-2.jpg";
import sports3 from "@/assets/images/sports/sports-3.jpg";
import sports4 from "@/assets/images/sports/sports-4.jpg";
import sports5 from "@/assets/images/sports/sports-5.jpg";
import sports6 from "@/assets/images/sports/sports-6.jpg";
import sports7 from "@/assets/images/sports/sports-7.jpg";
import sports8 from "@/assets/images/sports/sports-8.jpg";
import sports9 from "@/assets/images/sports/sports-9.jpg";
import sports10 from "@/assets/images/sports/sports-10.jpg";
import sports11 from "@/assets/images/sports/sports-11.jpg";
import sports12 from "@/assets/images/sports/sports-12.jpg";
import sports13 from "@/assets/images/sports/sports-13.jpg";
import sportsMain from "@/assets/images/sports/Sports.jpg";
import art2 from "@/assets/images/sports/art-2.jpg";
import art3 from "@/assets/images/sports/art-3.jpg";
import art4 from "@/assets/images/sports/art-4.jpg";
import hp3 from "@/assets/images/sports/hp3.jpg";

const fallbackGallery = [
  sports1, sports2, sports3, sports4, sports5, sports6, sports7, sports8,
  sports9, sports10, sports11, sports12, sports13, sportsMain, art2, art3,
  art4, hp3
];

const heightClasses = [
  "h-48",   // short
  "h-64",   // medium-short
  "h-80",   // medium-tall
  "h-56",   // medium
];

function getHeightClass(index: number): string {
  const pattern = [2, 0, 3, 1, 3, 2, 0, 1, 2, 3, 1, 0, 3, 1, 2, 0];
  return heightClasses[pattern[index % pattern.length]];
}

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

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function SingleFestDetailsPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { slug } = resolvedParams;

  const [fest, setFest] = useState<CelebrationFest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadFest() {
      try {
        const res = await fetch(`/api/celebrations/${slug}`);
        const json = await res.json();
        if (json.success) {
          setFest(json.data);
        } else {
          setError(json.error || "Celebration not found");
        }
      } catch (err) {
        console.error("Failed to load celebration details:", err);
        setError("Error loading celebration details");
      } finally {
        setLoading(false);
      }
    }
    loadFest();
  }, [slug]);

  if (loading) {
    return (
      <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-brand-red animate-spin" />
      </main>
    );
  }

  if (error || !fest) {
    return (
      <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 min-h-[60vh] flex flex-col items-center justify-center p-6 space-y-4">
        <div className="text-center font-sans text-brand-dark/60 dark:text-white/60">
          {error || "Celebration not found"}
        </div>
        <Link
          href="/beyond-academics/celebration"
          className="px-6 py-3 bg-brand-red text-white hover:bg-brand-red-dark font-sans font-bold text-xs uppercase tracking-wider rounded-xl shadow transition duration-200"
        >
          Back to Celebrations
        </Link>
      </main>
    );
  }

  const galleryImagesToUse = fest.gallery && fest.gallery.length > 0 ? fest.gallery : fallbackGallery;

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title={fest.title} img={fest.image} />

      {/* ── Section 1: Minimal Details Section ──────────────────────── */}
      <section className="py-16 bg-white dark:bg-brand-dark scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Content column: Copy & description */}
            <div className="lg:col-span-7 space-y-6">
              <Heading
                smallTag="Festival Overview"
                title={fest.title}
                tagColor="text-brand-red dark:text-brand-yellow"
                titleColor="text-brand-dark dark:text-white"
                align="left"
              />

              <div className="space-y-4 text-brand-dark/70 dark:text-brand-light/75 font-medium leading-relaxed text-sm md:text-base break-words">
                <p>{fest.inDepthDesc}</p>
              </div>

              <div className="pt-4">
                <Link
                  href="/beyond-academics/celebration"
                  className="inline-flex items-center justify-center bg-brand-red text-white hover:bg-brand-red-dark font-sans font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl shadow transition duration-200"
                >
                  Back to Celebrations
                </Link>
              </div>
            </div>

            {/* Right Meta Column: Dates and Highlights Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-brand-red to-brand-red-dark text-white rounded-3xl p-8 border border-white/10 shadow-lg space-y-6">
              {/* Event Schedule Info */}
              <div className="flex items-center gap-4 pb-4 border-b border-white/15">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-brand-yellow" />
                </div>
                <div>
                  <span className="block text-[10px] uppercase font-mono tracking-widest text-white/60">
                    Schedule Details
                  </span>
                  <h4 className="font-heading font-black text-md md:text-lg text-white">
                    {fest.date}
                  </h4>
                </div>
              </div>

              {/* Event Highlights list */}
              <div className="space-y-4">
                <h4 className="font-heading font-black text-sm uppercase tracking-wider text-brand-yellow flex items-center gap-2">
                  <Award className="w-5 h-5 text-brand-yellow" />
                  Key Event Highlights
                </h4>
                <ul className="space-y-3.5">
                  {(fest.highlights || []).map((highlight, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm text-brand-light font-medium"
                    >
                      <CheckCircle2 className="w-5 h-5 text-brand-yellow mt-0.5 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 2: Fest Gallery (Masonry Grid) ───────────────────── */}
      <section className="py-16 container mx-auto px-6 bg-transparent border-t border-brand-dark/5 dark:border-white/10">
        <Heading
          smallTag="Visual Memories"
          title="Fest Gallery"
          align="center"
        />

        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 mt-12">
          {galleryImagesToUse.map((img, index) => (
            <div
              key={index}
              className="break-inside-avoid mb-4 group relative rounded-md overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer"
            >
              <div className={`relative w-full ${getHeightClass(index)} overflow-hidden`}>
                <Image
                  src={img}
                  alt={`${fest.title} Memory ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors duration-300" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
