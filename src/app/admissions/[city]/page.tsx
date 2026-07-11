"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import Heading from "@/components/ui/Heading";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import AdmissionForm from "@/components/home/AdmissionForm";
import { allSchoolsData } from "@/data/allSchoolsData";
import { slugify } from "@/utils/slugify";
import {
  PhoneCall,
  MapPin,
  Mail,
  Award,
  Sparkles,
  CheckCircle,
  HelpCircle,
  GraduationCap,
  ArrowRight,
  School,
  Clock,
  ShieldAlert,
} from "lucide-react";

// Available Grades for admissions
const GRADES = [
  "Pre-Nursery / Playgroup",
  "Nursery / Montessori-1",
  "LKG / Montessori-2",
  "UKG / Montessori-3",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11 (Science)",
  "Grade 11 (Commerce)",
  "Grade 11 (Humanities)",
  "Grade 12",
];

// Country codes for mobile input
const COUNTRY_CODES = [
  { code: "+91", label: "+91 (India)" },
  { code: "+1", label: "+1 (USA / Canada)" },
  { code: "+44", label: "+44 (UK)" },
  { code: "+971", label: "+971 (UAE)" },
  { code: "+65", label: "+65 (Singapore)" },
  { code: "+61", label: "+61 (Australia)" },
];

export default function SingleCityAdmissionPage() {
  const params = useParams();
  const rawCity = (params?.city as string) || "chennai";

  const [dynamicSchools, setDynamicSchools] = useState<any[]>(allSchoolsData);

  useEffect(() => {
    async function loadSchools() {
      try {
        const res = await fetch("/api/schools");
        const json = await res.json();
        if (json.success && json.data && json.data.length > 0) {
          setDynamicSchools(json.data);
        }
      } catch (err) {
        // Fallback
      }
    }
    loadSchools();
  }, []);
  
  // Format city name nicely (e.g. tiruchirappalli -> Tiruchirappalli)
  const cityName = useMemo(() => {
    return rawCity
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }, [rawCity]);

  // Filter campuses inside the selected city (matching slugified district)
  const cityCampuses = useMemo(() => {
    return dynamicSchools.filter(
      (school) => slugify(school.district) === slugify(rawCity)
    );
  }, [dynamicSchools, rawCity]);

  // Form states
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    dob: "",
    grade: "",
    countryCode: "+91",
    mobile: "",
    email: "",
    campus: "",
    message: "",
  });

  useEffect(() => {
    if (cityCampuses.length > 0 && !formData.campus) {
      setFormData((prev) => ({ ...prev, campus: cityCampuses[0].schoolName }));
    }
  }, [cityCampuses, formData.campus]);

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitted(true);
      setSubmitting(false);
      setFormData({
        studentName: "",
        parentName: "",
        dob: "",
        grade: "",
        countryCode: "+91",
        mobile: "",
        email: "",
        campus: cityCampuses[0]?.schoolName || "",
        message: "",
      });
    }, 800);
  };

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner & Breadcrumb */}
      <BannerAndBreadCrumb title={`Admission in ${cityName}`} />

      <section className="py-16 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* ── Left Column: Guidelines & City Campuses list ──────────────── */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <Heading
                smallTag="admission guidelines"
                title={`Enroll Your Child at Achariya ${cityName}`}
                align="left"
              />
              <p className="font-sans text-brand-dark/70 dark:text-brand-light/75 leading-relaxed text-base">
                Achariya offers state-of-the-art schooling in {cityName}, focus-driven on 21st-century skills, Multiple Intelligence methodology, BMIT mapping, and interactive STEM programs. Explore details and schedule a campus visit below.
              </p>
            </div>

            {/* highlights list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: <Award className="text-brand-red w-5 h-5" />, title: "MI Based Learning", desc: "BMIT brain profiling guides classes based on natural intelligence profiles." },
                { icon: <Sparkles className="text-brand-magenta w-5 h-5" />, title: "STEM & Robotics", desc: "Hands-on robotics kits and AI programming workstations." },
                { icon: <CheckCircle className="text-emerald-500 w-5 h-5" />, title: "Lush Campus Playgrounds", desc: "Large play environments designed according to Montessori models." },
                { icon: <GraduationCap className="text-brand-gold w-5 h-5" />, title: "Expert Educators", desc: "Highly skilled, child-centric, and tech-proficient faculty." },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-3 bg-white dark:bg-[#1a1a1a] p-4 rounded-xl border border-brand-dark/5 dark:border-white/5 shadow-xs">
                  <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
                  <div>
                    <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-brand-dark dark:text-white">{item.title}</h4>
                    <p className="font-sans text-xs text-brand-dark/60 dark:text-brand-light/60 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* List of campuses in the city */}
            <div className="space-y-6">
              <h3 className="font-heading font-black text-brand-dark dark:text-white uppercase text-lg tracking-wider border-b border-brand-dark/5 dark:border-white/5 pb-2">
                Available Campuses in {cityName} ({cityCampuses.length})
              </h3>

              {cityCampuses.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                  {cityCampuses.map((school) => (
                    <div
                      key={school.id}
                      className="bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="bg-brand-red/10 text-brand-red font-mono text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                            {school.board}
                          </span>
                          <h4 className="font-heading font-bold text-sm uppercase tracking-tight text-brand-dark dark:text-white">
                            {school.schoolName} ({school.shortName})
                          </h4>
                        </div>
                        <div className="flex flex-col gap-1 text-xs text-brand-dark/60 dark:text-brand-light/60 font-sans">
                          <span className="flex items-center gap-1.5">
                            <MapPin size={12} className="text-brand-magenta" />
                            {school.address.line1}, {school.city}, {school.district}
                          </span>
                          {school.contacts.admissionNumber && (
                            <span className="flex items-center gap-1.5">
                              <PhoneCall size={12} className="text-emerald-500" />
                              {school.contacts.admissionNumber}
                            </span>
                          )}
                        </div>
                      </div>

                      <Link
                        href={`/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`}
                        className="inline-flex items-center gap-1 px-4 py-2 border border-brand-red hover:bg-brand-red hover:text-white text-brand-red font-sans font-bold text-xs uppercase tracking-wider rounded-lg transition-all duration-200"
                      >
                        Explore Campus
                        <ArrowRight size={12} />
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 bg-brand-red/5 border border-brand-red/15 rounded-xl text-center flex flex-col items-center gap-3">
                  <ShieldAlert className="w-8 h-8 text-brand-red" />
                  <p className="font-sans text-sm text-brand-dark/60 dark:text-brand-light/60">
                    No active campus records found for {cityName} in the dataset.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* ── Right Column: Admission Enquiry Form ─────────────────────── */}
          <div className="lg:col-span-5">
            <AdmissionForm
              defaultRegion={cityName}
              sourcePage={`${cityName} admissions page`}
            />
          </div>

        </div>
      </section>
    </main>
  );
}
