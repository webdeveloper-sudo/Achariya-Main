"use client";

import React from "react";
import BannerAndBreadCrumbWithImage from "@/components/ui/BannerAndBreadCrumbWithImage";
import wowInMeLogo from "@/assets/images/assosiates-logo/WOW-Schooling.png";

// Import WOW In Me sub-components
import WowOverview from "@/components/academic-initiatives/wow-in-me/WowOverview";
import WowColorBooks from "@/components/academic-initiatives/wow-in-me/WowColorBooks";
import WowMethodology from "@/components/academic-initiatives/wow-in-me/WowMethodology";

const Page = () => {
  return (
    <div className="min-h-screen bg-brand-light dark:bg-brand-dark/95">
      {/* Initiative Logo Banner */}
      <BannerAndBreadCrumbWithImage logoSrc={wowInMeLogo} logoAlt="Wow In Me Logo" />

      {/* Section 1: Overview */}
      <div className="bg-white dark:bg-brand-dark/60">
        <WowOverview />
      </div>

      {/* Section 2: Six Color-Coded Books */}
      <div>
        <WowColorBooks />
      </div>

      {/* Section 3: Scientific Methodology */}
      <div className="bg-white dark:bg-brand-dark/60">
        <WowMethodology />
      </div>
    </div>
  );
};

export default Page;