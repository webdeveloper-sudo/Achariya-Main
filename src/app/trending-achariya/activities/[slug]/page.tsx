"use client";

import React, { useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { activitiesData } from "@/data/activitiesData";
import BreadcrumbBanner from "@/components/ui/BreadcrumbBanner";
import ActivityOverview from "@/components/activities/ActivityOverview";
import ActivityFundamentals from "@/components/activities/ActivityFundamentals";
import ActivityHighlights from "@/components/activities/ActivityHighlights";
import ActivityCurriculum from "@/components/activities/ActivityCurriculum";
import ActivityGallery from "@/components/activities/ActivityGallery";
import ActivityLabSetup from "@/components/activities/ActivityLabSetup";

export default function ActivityDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  // Find current activity
  const activity = useMemo(() => {
    return activitiesData.find((act) => act.slug === slug);
  }, [slug]);

  if (!activity) {
    return (
      <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 py-24 text-center">
        <div className="max-w-md mx-auto space-y-6 px-6">
          <h2 className="text-3xl font-heading font-black text-brand-dark dark:text-white uppercase tracking-wide">
            Activity Not Found
          </h2>
          <p className="text-sm font-sans text-brand-dark/60 dark:text-brand-light/60">
            The activity you are looking for might have been moved or renamed.
          </p>
          <Link
            href="/trending-achariya/activities"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-red text-white text-xs uppercase font-sans font-black tracking-widest rounded-xl hover:bg-brand-red-dark transition-all duration-200 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Activities
          </Link>
        </div>
      </main>
    );
  }

  // Configure breadcrumbs data
  const breadcrumbs = [
    { label: "Trending @ Achariya", href: "/trending-achariya" },
    { label: "Activities", href: "/trending-achariya/activities" },
    { label: activity.name },
  ];

  // Configure dynamic description subtitle
  const subtitle = `Explore our expert-led ${activity.name} co-curricular initiative at ACHARIYA, designed to foster core competencies, creative expression, and lifelong excellence.`;

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-[#0c0c0c] pb-24 font-sans text-brand-dark dark:text-white">
      {/* 1. New Reusable Breadcrumb + Banner Component */}
      <BreadcrumbBanner
        title={activity.name}
        subtitle={subtitle}
        backgroundImage={activity.fundamentalsImage.url}
        breadcrumbs={breadcrumbs}
      />

      {/* 2. Redesigned Content Sections */}
      <ActivityOverview
        category={activity.category}
        iconName={activity.iconName}
        heroTitle={activity.heroTitle}
        whyBeneficial={activity.whyBeneficial}
      />

      {activity.highlights && activity.highlights.length > 0 ? (
        <ActivityHighlights
          activityName={activity.name}
          highlightsTitle={activity.highlightsTitle || "Activity Highlights"}
          highlightsImage={activity.highlightsImage || activity.fundamentalsImage}
          highlights={activity.highlights}
        />
      ) : null}

      <ActivityFundamentals
        activityName={activity.name}
        fundamentalsTitle={activity.fundamentalsTitle}
        fundamentalsImage={activity.fundamentalsImage}
        fundamentals={activity.fundamentals}
      />

      <ActivityCurriculum curriculum={activity.curriculum} />

      {activity.gallery && activity.gallery.length > 0 && (
        <ActivityGallery activityName={activity.name} gallery={activity.gallery} />
      )}

      <ActivityLabSetup
        activityName={activity.name}
        labSetupImage={activity.labSetupImage}
        labSetupIntro={activity.labSetupIntro}
        labSetupItems={activity.labSetupItems}
        labSetupOutro={activity.labSetupOutro}
      />
    </main>
  );
}
