"use client";

import React from "react";
import BannerAndBreadCrumbWithImage from "@/components/ui/BannerAndBreadCrumbWithImage";
import iconAcademyLogo from "@/assets/images/assosiates-logo/ICON-ACADEMY-Banner.png";

// Import ICON Academy sub-components
import IconOverview from "@/components/academic-initiatives/icon-academy/IconOverview";
import IconIntelligenceGrid from "@/components/academic-initiatives/icon-academy/IconIntelligenceGrid";
import IconClubs from "@/components/academic-initiatives/icon-academy/IconClubs";

const Page = () => {
  return (
    <div className="min-h-screen bg-brand-light dark:bg-brand-dark/95">
      {/* Initiative Logo Banner */}
      <BannerAndBreadCrumbWithImage logoSrc={iconAcademyLogo} logoAlt="Icon Academy Logo" />

      {/* Section 1: Overview */}
      <div className="bg-white dark:bg-brand-dark/60">
        <IconOverview />
      </div>

      {/* Section 2: Intelligences Grid */}
      <div>
        <IconIntelligenceGrid />
      </div>

      {/* Section 3: Specialized Clubs */}
      <div className="bg-white dark:bg-brand-dark/60">
        <IconClubs />
      </div>
    </div>
  );
};

export default Page;