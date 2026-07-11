"use client";

import React, { useEffect, useState } from "react";
import Heading from "@/components/ui/Heading";
import AdmissionForm from "@/components/home/AdmissionForm";

interface SchoolWelcomeProps {
  schoolCode: string;
  initialSchool?: any;
}

export default function SchoolWelcome({
  schoolCode,
  initialSchool,
}: SchoolWelcomeProps) {
  const [school, setSchool] = useState<any>(initialSchool);

  useEffect(() => {
    if (!initialSchool) {
      const fetchSchool = async () => {
        try {
          const res = await fetch(`/api/schools/${schoolCode}`);
          if (res.ok) {
            const result = await res.json();
            if (result.success && result.data) {
              setSchool(result.data);
            }
          }
        } catch (error) {
          console.error("Failed to fetch school details:", error);
        }
      };
      fetchSchool();
    } else {
      setSchool(initialSchool);
    }
  }, [schoolCode, initialSchool]);

  if (!school) {
    return (
      <section
        id="welcoming"
        className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center animate-pulse">
          {/* Skeleton Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="h-4 bg-brand-dark/10 dark:bg-brand-light/10 w-1/4 rounded"></div>
            <div className="h-8 bg-brand-dark/10 dark:bg-brand-light/10 w-3/4 rounded"></div>
            <div className="space-y-3">
              <div className="h-4 bg-brand-dark/10 dark:bg-brand-light/10 rounded"></div>
              <div className="h-4 bg-brand-dark/10 dark:bg-brand-light/10 rounded"></div>
              <div className="h-4 bg-brand-dark/10 dark:bg-brand-light/10 w-5/6 rounded"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
              <div className="h-16 bg-brand-dark/5 dark:bg-brand-dark/90 rounded-xl"></div>
              <div className="h-16 bg-brand-dark/5 dark:bg-brand-dark/90 rounded-xl"></div>
              <div className="h-16 bg-brand-dark/5 dark:bg-brand-dark/90 rounded-xl"></div>
            </div>
          </div>
          {/* Skeleton Right Column */}
          <div className="lg:col-span-5 h-[450px] bg-brand-dark/5 dark:bg-brand-dark/90 rounded-2xl"></div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="welcoming"
      className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Welcoming Content */}
        <div className="lg:col-span-7 space-y-6">
          <Heading
            smallTag={`Welcome to ${school.shortName}`}
            title="Empowering Minds, Enriching Lives"
            align="left"
            tagColor="text-brand-red dark:text-brand-yellow"
            titleColor="text-brand-dark dark:text-white"
          />
          <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed font-sans">
            <p>
              As a prominent campus within the ACHARIYA World Class Education
              network, {school.schoolName} offers a robust environment that
              fosters intelligence, physical development, and core human
              values. We strive to nurture leaders who can solve global
              challenges with creativity and empathy.
            </p>
            <p>
              Our pedagogy blends traditional values with modern learning
              methods. From advanced laboratory environments to interactive
              classrooms, every resource on campus is optimized to inspire
              critical thinking and discovery in young learners.
            </p>
          </div>

          {/* School Details Badges */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
            <div className="bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-4 rounded-xl">
              <span className="block text-xs font-bold uppercase text-brand-dark/40 font-mono">
                Location
              </span>
              <span className="font-semibold text-brand-dark dark:text-brand-light/90">
                {school.city}, {school.district}
              </span>
            </div>
            <div className="bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-4 rounded-xl">
              <span className="block text-xs font-bold uppercase text-brand-dark/40 font-mono">
                Affiliation Board
              </span>
              <span className="font-semibold text-brand-dark dark:text-brand-light/90">
                {school.board}
              </span>
            </div>
            {school.establishedYear && (
              <div className="bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-4 rounded-xl col-span-2 md:col-span-1">
                <span className="block text-xs font-bold uppercase text-brand-dark/40 font-mono">
                  Established
                </span>
                <span className="font-semibold text-brand-dark dark:text-brand-light/90">
                  {school.establishedYear}
                </span>
              </div>
            )}
          </div>

          {school.website && (
            <div className="pt-2">
              <a
                href={school.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-magenta hover:text-brand-magenta/80 transition-colors"
              >
                <span>Visit School Official Website</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                  />
                </svg>
              </a>
            </div>
          )}
        </div>

        {/* Right Column: Admission Enquiry Form */}
        <div className="lg:col-span-5">
          <AdmissionForm
            defaultRegion={school.district}
            defaultCampus={school.schoolName}
            sourcePage={`${school.shortName} details page`}
          />
        </div>
      </div>
    </section>
  );
}
