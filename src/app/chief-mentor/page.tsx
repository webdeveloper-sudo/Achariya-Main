import React from "react";
import ChiefMentorMessage from "@/components/home/ChiefMentorMessage";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";

export const metadata = {
  title: "Founder & Chief Mentor | Dr. J. Arawindhan | ACHARIYA",
  description:
    "Read the heartfelt message from our Founder & Chief Mentor, Dr. J. Arawindhan, detailing our vision of 21st-century intelligence-based learning.",
};

export default function ChiefMentorPage() {
  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="Founder & Chief Mentor" />

      {/* Chief Mentor Message component */}
      <div className="py-12">
        <ChiefMentorMessage />
      </div>
    </main>
  );
}
