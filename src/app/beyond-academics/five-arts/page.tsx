import React from "react";
import FiveArtsDetail from "@/components/beyond-academics/FiveArtsDetail";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import bannerBg from "@/assets/images/art-elements/five-art-elements.png";

export const metadata = {
  title: "5 Arts Curriculum | ACHARIYA World Class Education",
  description: "Learn about the unique ACHARIYA 5 Arts curriculum: Meditation, Mallakhamb, Yoga, Silambam, and Chess, nurturing physical discipline and mental agility.",
};

export default function FiveArtsPage() {
  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="5 Arts Curriculum" img={bannerBg} />

      {/* Content wrapper */}
      <div className="py-8 bg-white dark:bg-brand-dark">
        <FiveArtsDetail />
      </div>
    </main>
  );
}
