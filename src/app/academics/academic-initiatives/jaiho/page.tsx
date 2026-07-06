"use client";

import React from "react";
import BannerAndBreadCrumbWithImage from "@/components/ui/BannerAndBreadCrumbWithImage";
import jaihoLogo from "@/assets/images/assosiates-logo/JAIHO.png";

// Import JAIHO sub-components
import JaihoOverview from "@/components/academic-initiatives/jaiho/JaihoOverview";
import JaihoPrograms from "@/components/academic-initiatives/jaiho/JaihoPrograms";
import JaihoIncubation from "@/components/academic-initiatives/jaiho/JaihoIncubation";

const Page = () => {
  return (
    <div className="min-h-screen bg-brand-light dark:bg-brand-dark/95">
      {/* Initiative Logo Banner */}
      <BannerAndBreadCrumbWithImage logoSrc={jaihoLogo} logoAlt="JAIHO Logo" />

      {/* Section 1: Overview */}
      <div className="bg-white dark:bg-brand-dark/60">
        <JaihoOverview />
      </div>

      {/* Section 2: School & College Programs */}
      <div>
        <JaihoPrograms />
      </div>

      {/* Section 3: Incubation & Startup Support */}
      <div className="bg-white dark:bg-brand-dark/60">
        <JaihoIncubation />
      </div>
    </div>
  );
};

export default Page;