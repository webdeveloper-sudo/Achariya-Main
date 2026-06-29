import React from "react";
import Contact from "@/components/contact/Contact";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";

export const metadata = {
  title: "Contact Us | ACHARIYA Group of Institutions",
  description:
    "Get in touch with ACHARIYA Group of Institutions. Submit admission enquiries, locate our campuses, or speak to our toll-free helpline.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="Contact Us" />

      {/* Contact Content Container */}
      <div className="py-12">
        <Contact />
      </div>
    </main>
  );
}
