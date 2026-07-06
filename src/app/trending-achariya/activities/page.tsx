"use client";

import React from "react";
import Link from "next/link";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import { activitiesData } from "@/data/activitiesData";
import { ArrowUpRight } from "lucide-react";
import * as Icons from "lucide-react";

export default function AchariyaActivitiesPage() {
  // Helper to dynamically render Lucide icons
  const renderActivityIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-6 h-6 text-brand-red dark:text-brand-yellow" />;
    }
    return <Icons.HelpCircle className="w-6 h-6 text-brand-red dark:text-brand-yellow" />;
  };

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-[#0c0c0c] pb-24">
      {/* Breadcrumb Banner */}
      <BannerAndBreadCrumb title="ACHARIYA Co-Curricular Activities" />

      {/* Grid Container Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-2xl md:text-3xl font-heading font-black text-brand-dark dark:text-white uppercase tracking-tight leading-tight">
            Nurturing Inherent Potentials
          </h2>
          <p className="text-sm text-brand-dark/65 dark:text-brand-light/65 font-medium leading-relaxed font-sans max-w-xl mx-auto">
            At ACHARIYA, our extensive co-curricular programs complement core CBSE curricula to foster balanced cognitive hemispheres.
          </p>
        </div>

        {/* 4-column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {activitiesData.map((act, index) => (
            <Link
              href={`/trending-achariya/activities/${act.slug}`}
              key={index}
              className="group relative p-6 bg-white dark:bg-[#151515] border border-brand-dark/10 dark:border-white/5 hover:border-brand-red/30 dark:hover:border-brand-yellow/30 rounded-2xl shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              {/* Card Glow Highlight */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-red/5 to-brand-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />

              {/* Hover Top-Right Arrow Indicator */}
              <div className="absolute top-4 right-4 text-brand-red dark:text-brand-yellow opacity-0 -translate-y-2 translate-x-2 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300 ease-out z-20">
                <ArrowUpRight className="w-5 h-5" />
              </div>

              <div className="space-y-4 relative z-10 flex items-start gap-3">
                {/* Icon Wrapper */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-red/10 dark:bg-white/5 group-hover:bg-brand-red/20 dark:group-hover:bg-brand-yellow/10 transition-colors duration-300">
                  {renderActivityIcon(act.iconName)}
                </div>

                <div className="space-y-1 min-w-0">
                  {/* Name */}
                  <h3 className="font-heading font-semibold text-brand-dark dark:text-white text-md uppercase tracking-wider group-hover:text-brand-red dark:group-hover:text-brand-yellow transition-colors duration-200">
                    {act.name}
                  </h3>
                  {/* Description */}
                  <p className="font-sans text-[13px] leading-relaxed text-brand-dark/70 dark:text-brand-light/75 line-clamp-3">
                    {act.whyBeneficial[0]?.desc || "Discover ACHARIYA co-curricular activities and programs."}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
