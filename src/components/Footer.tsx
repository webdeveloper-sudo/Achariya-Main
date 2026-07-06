"use client";

import React, { useState, useEffect } from "react";
import { allSchoolsData } from "@/data/allSchoolsData";

export default function Footer() {
  const [schools, setSchools] = useState<any[]>(allSchoolsData);

  useEffect(() => {
    async function loadSchools() {
      try {
        const res = await fetch("/api/schools");
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          setSchools(json.data);
        }
      } catch (err) {
        // Safe fallback is allSchoolsData
      }
    }
    loadSchools();
  }, []);

  const socialLinks = [
    {
      name: "Facebook",
      href: "https://facebook.com/AchariyaABSMCBSEPondicherry",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.88.72-1 1-1h2V2h-3C9.72 2 9 3.22 9 5v3z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://instagram.com",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://youtube.com/c/AchariyaWorldClassEducation",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: "X (Twitter)",
      href: "https://twitter.com/achariyaschools",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-brand-dark text-brand-dark/30 font-sans border-t border-brand-dark/50 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        
        {/* Row 1: Contact Details & Socials (3 columns grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-brand-dark/50 pb-10">
          
          {/* Column 1: Contact Numbers */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-brand-light uppercase text-sm tracking-wider">
              Admission Hotlines
            </h4>
            <div className="space-y-1 text-sm font-medium">
              <a href="tel:+916232396232" className="flex items-center gap-2.5 text-white transition-colors duration-200">
                <svg className="w-4 h-4 text-brand-light flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 62323 96232
              </a>
              <a href="tel:18008906019" className="flex items-center gap-2.5 text-white transition-colors duration-200">
                <svg className="w-4 h-4 text-brand-light flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                1800 890 6019 (Toll Free)
              </a>
              <a href="https://wa.me/916232396232" target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-white transition-colors duration-200">
                <svg className="w-4 h-4 text-emerald-500 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.012 2C6.5 2 2.01 6.5 2.01 12a10 10 0 001.37 5.06l-.99 3.61 3.7-.97A10 10 0 0012 22c5.51 0 10-4.5 10-10S17.52 2 12.012 2zM12 20.33a8.3 8.3 0 01-4.24-1.16l-.3-.18-2.2.58.59-2.15-.2-.31a8.31 8.31 0 1115.34-4.8 8.31 8.31 0 01-8.99 7.99v.03zm4.56-6.21c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.66.83-.81.99-.15.17-.3.19-.55.06-.25-.13-1.07-.39-2.03-1.25-.75-.67-1.25-1.49-1.4-1.74-.15-.25-.02-.38.11-.51.12-.11.25-.3.38-.45.13-.15.17-.25.25-.42.09-.17.04-.32-.02-.45-.06-.13-.56-1.35-.77-1.85-.2-.5-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.89.87-.89 2.12s.91 2.47 1.03 2.63c.13.16 1.79 2.74 4.33 3.84.6.26 1.08.42 1.45.54.61.19 1.16.17 1.59.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.07-.09-.23-.15-.48-.28z" />
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* Column 2: Contact Email */}
          <div className="space-y-3 text-left md:text-center">
            <h4 className="font-heading font-bold text-brand-light uppercase text-sm tracking-wider">
              Electronic Mail
            </h4>
            <a
              href="mailto:admissions@achariya.org"
              className="inline-flex items-center gap-2.5 text-white font-medium text-sm transition-colors duration-200"
            >
              <svg className="w-4 h-4 text-brand-light flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              admissions@achariya.org
            </a>
          </div>

          {/* Column 3: Social Media Icons Row */}
          <div className="space-y-3 text-left md:text-right">
            <h4 className="font-heading font-bold text-brand-light uppercase text-sm tracking-wider">
              Follow Our Journey
            </h4>
            <div className="flex justify-start md:justify-end gap-3.5">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-brand-light/80 hover:bg-brand-light hover:text-white transition-all duration-300 flex items-center justify-center text-brand-light/40 shadow-sm"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Row 2: Campuses Directory (4 columns grid) */}
        <div className="space-y-6">
          <h4 className="font-heading font-black text-brand-light uppercase text-base tracking-widest text-center md:text-left">
            ACHARIYA Group Campuses
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-3.5 text-xs sm:text-sm font-medium">
            {schools.map((school) => (
              <a
                key={school.id}
                href={school.website || "#"}
                target="_blank"
                rel="noreferrer"
                className="text-brand-light/40 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block truncate"
                title={school.schoolName}
              >
                {/* <span className="text-brand-light font-bold mr-1.5">•</span> */}
                {school.shortName}
              </a>
            ))}
          </div>
        </div>

        {/* Row 3: Copyrights and Info links (2 grid/flex layout) */}
        <div className="border-t border-brand-light/50 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-brand-light/50 gap-4">
          
          {/* Left copyright */}
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} ACHARIYA World Class Education. All Rights Reserved. Empowering Minds... Enriching Lives.
          </p>

          {/* Right legal links */}
          <div className="flex gap-6 font-semibold">
            <a href="#privacy" className="hover:text-brand-light/30 transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-brand-light/30 transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#faqs" className="hover:text-brand-light/30 transition-colors duration-200">
              FAQs
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
