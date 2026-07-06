import React from "react";
import Hostel from "@/components/beyond-academics/Hostel";
import HostelGallery from "@/components/beyond-academics/HostelGallery";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import bannerBg from "@/assets/images/bg/Beyond-academy-banner.jpg";

export const metadata = {
  title: "Premium Hostel Facilities | ACHARIYA Hostels",
  description: "Discover the safe, clean, and nutritious environment in our hostels. We nurture leadership, self-care, and academic guidance for boarding students.",
};

export default function HostelPage() {
  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="Hostel Facilities" img={bannerBg} />

      {/* Content wrapper */}
      <div className="py-8 bg-white dark:bg-brand-dark space-y-12">
        <Hostel />
        <HostelGallery />
      </div>
    </main>
  );
}
