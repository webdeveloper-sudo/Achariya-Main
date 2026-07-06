import React from "react";
import Infrastructure from "@/components/beyond-academics/Infrastructure";
import InfraGallery from "@/components/beyond-academics/InfraGallery";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import bannerBg from "@/assets/images/bg/Beyond-academy-banner.jpg";

export const metadata = {
  title: "School Infrastructure | ACHARIYA World Class Education",
  description: "Explore the modern design, vibrant architecture, science labs, computer rooms, and multi-purpose spaces that support learning at ACHARIYA campuses.",
};

export default function InfrastructurePage() {
  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="School Infrastructure" img={bannerBg} />

      {/* Content wrapper */}
      <div className="py-8 bg-white dark:bg-brand-dark space-y-12">
        <Infrastructure />
        <InfraGallery />
      </div>
    </main>
  );
}
