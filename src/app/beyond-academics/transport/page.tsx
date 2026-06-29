import React from "react";
import Transport from "@/components/beyond-academics/Transport";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import bannerBg from "@/assets/images/bg/Beyond-academy-banner.jpg";

export const metadata = {
  title: "School Transport System | ACHARIYA Safe Travel",
  description: "Learn about our GPS-tracked school bus services, trained drivers, route management, and safety protocols for student transit.",
};

export default function TransportPage() {
  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="Transport System" img={bannerBg} />

      {/* Content wrapper */}
      <div className="py-8 bg-white dark:bg-brand-dark">
        <Transport />
      </div>
    </main>
  );
}
