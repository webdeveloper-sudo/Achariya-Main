"use client";

import React, { useState, useMemo, useEffect } from "react";
import dynamic from "next/dynamic";
import { allSchoolsData } from "@/data/allSchoolsData";
import Heading from "@/components/ui/Heading";
// Import SVGs as static assets from the src/assets/images folder
import schoolPin from "@/assets/images/school-pin.svg";
import collegePin from "@/assets/images/clg-pin.svg";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";
import facebookIcon from "@/assets/images/sm/3dicons-facebook-front-color.png";
import instagramIcon from "@/assets/images/sm/3dicons-instagram-front-color.png";
import linkedinIcon from "@/assets/images/sm/3dicons-linkedin-front-color.png";
import xIcon from "@/assets/images/sm/3dicons-x-front-color.png";
import youtubeIcon from "@/assets/images/sm/3dicons-youtube-front-color.png";


// ─── Leaflet map loaded only on client (SSR-safe) ─────────────────────────────
const AchariyaMap = dynamic(() => import("./AchariyaMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[420px] bg-brand-dark/10 rounded-[16px] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-brand-dark/40">
        <svg className="w-8 h-8 animate-spin text-brand-red" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
        <span className="text-sm font-sans font-medium">Loading map…</span>
      </div>
    </div>
  ),
});

// ─── Types ─────────────────────────────────────────────────────────────────────
interface FormState {
  studentName: string;
  parentName: string;
  dob: string;
  location: string;
  countryCode: string;
  mobile: string;
  academicYear: string;
  region: string;
  campus: string;
  grade: string;
}

const COUNTRY_CODES = [
  { code: "+91",  label: "+91 (India)" },
  { code: "+1",   label: "+1 (USA / Canada)" },
  { code: "+44",  label: "+44 (UK)" },
  { code: "+971", label: "+971 (UAE)" },
  { code: "+65",  label: "+65 (Singapore)" },
  { code: "+61",  label: "+61 (Australia)" },
  { code: "+49",  label: "+49 (Germany)" },
  { code: "+33",  label: "+33 (France)" },
  { code: "+81",  label: "+81 (Japan)" },
  { code: "+86",  label: "+86 (China)" },
];

// ─── Shared chevron icon ──────────────────────────────────────────────────────
const ChevronDown = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
  </svg>
);

// ─── Reusable input ───────────────────────────────────────────────────────────
function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-bold uppercase tracking-wider text-brand-dark/50 dark:text-brand-light/60 font-sans">
        {label}
        {required && <span className="text-brand-red ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full px-4 py-3 bg-brand-dark/5 dark:bg-brand-dark/95 border border-gray-300 dark:border-brand-dark/50 rounded-lg text-brand-dark dark:text-brand-light/90 font-sans font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all shadow-sm hover:bg-brand-dark/10/55 dark:hover:bg-brand-dark/90/50 placeholder:text-brand-dark/40 placeholder:font-normal";

const selectCls =
  inputCls + " appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Contact() {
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

  const [form, setForm] = useState<FormState>({
    studentName: "",
    parentName: "",
    dob: "",
    location: "",
    countryCode: "+91",
    mobile: "",
    academicYear: "2026–2027",
    region: "",
    campus: "",
    grade: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // ── Derived lists ────────────────────────────────────────────────────────
  const REGIONS = ["Chennai", "Puducherry", "Tamil Nadu"];

  const campusesForRegion = useMemo(() => {
    if (!form.region) return [];
    const seen = new Set<string>();
    return dynamicSchools
      .filter((s) => {
        if (form.region === "Chennai") return s.district === "Chennai";
        if (form.region === "Puducherry") return s.state === "Puducherry";
        // Tamil Nadu — everything except Chennai-district-only entries that overlap
        return s.state === "Tamil Nadu" && s.district !== "Chennai";
      })
      .filter((s) => {
        if (seen.has(s.schoolCode)) return false;
        seen.add(s.schoolCode);
        return true;
      });
  }, [dynamicSchools, form.region]);

  const gradesForCampus = useMemo(() => {
    if (!form.campus) return [];
    const school = dynamicSchools.find((s) => s.schoolCode === form.campus);
    return school?.classesOffered ?? [];
  }, [dynamicSchools, form.campus]);

  // ── Field change helper ──────────────────────────────────────────────────
  const set = (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((prev) => {
        const next = { ...prev, [field]: e.target.value };
        if (field === "region") { next.campus = ""; next.grade = ""; }
        if (field === "campus") { next.grade = ""; }
        return next;
      });
    };

  // ── Submit ───────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSubmitting(false);
    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setForm({
      studentName: "", parentName: "", dob: "", location: "",
      countryCode: "+91", mobile: "", academicYear: "2026–2027",
      region: "", campus: "", grade: "",
    });
  };

  return (
    <section id="contact" className="py-16 md:py-24 max-w-7xl mx-auto  px-6 scroll-mt-20">

      {/* Section Heading */}
      <Heading
        smallTag="Admissions 2026–27"
        title="Connect With Achariya"
        subtitle="Find your nearest campus and register your enquiry — our admissions team will reach out within 24 hours."
        align="center"
      />

      {/* Two-column layout — matches FAQ / ChiefMentor pattern exactly */}
      <div >


        {/* ── Contact Form Column ────────────────────────────────────── */}
        <div className="flex flex-col justify-center md:mt-6 lg:mt-10">
          <div className="  bg-white/95 dark:bg-brand-dark/90/90 backdrop-blur-md border border-brand-dark/10 dark:border-brand-dark/50 rounded-lg shadow-xl p-6 md:p-8">

            {submitted ? (
              /* ── Success State ── */
              <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-xs uppercase tracking-wide">
                  Enquiry Submitted!
                </h3>
                <p className="text-brand-dark/50 dark:text-brand-light/60 font-sans text-sm font-medium leading-relaxed max-w-xs">
                  Thank you! Our admissions team will contact you within 24 hours.
                </p>
                <button
                  onClick={reset}
                  className="mt-2 py-3 px-6 bg-brand-red hover:bg-brand-red-dark text-white font-sans font-bold text-sm uppercase tracking-wider rounded-lg transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              /* ── Form ── */
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-end lg:mx-10 mx-5">

                {/* Form header */}
                <div className="sm:col-span-2 mb-1">
                  <h3 className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-xs md:text-4xl uppercase tracking-wide">
                    Admission <span className="text-brand-red">Enquiry</span>
                  </h3>
                  <p className="text-xs font-sans text-brand-dark/40 mt-0.5">
                    Fields marked <span className="text-brand-red font-bold">*</span> are required
                  </p>
                </div>

                {/* Student Name */}
                <Field label="Student Name" required>
                  <input
                    type="text"
                    value={form.studentName}
                    onChange={set("studentName")}
                    placeholder="Enter Student Name"
                    required
                    className={inputCls}
                  />
                </Field>

                {/* Parent Name */}
                <Field label="Parent Name" required>
                  <input
                    type="text"
                    value={form.parentName}
                    onChange={set("parentName")}
                    placeholder="Enter Parent Name"
                    required
                    className={inputCls}
                  />
                </Field>

                {/* DOB */}
                <Field label="Student DOB" required>
                  <input
                    type="date"
                    value={form.dob}
                    onChange={set("dob")}
                    required
                    className={inputCls}
                  />
                </Field>

                {/* Location */}
                <Field label="Location" required>
                  <input
                    type="text"
                    value={form.location}
                    onChange={set("location")}
                    placeholder="City / Area"
                    required
                    className={inputCls}
                  />
                </Field>

                {/* Country Code + Mobile — spans both cols as 1/3 + 2/3 */}
                <div className="sm:col-span-2 grid grid-cols-3 gap-4">
                  <Field label="Code" required>
                    <div className="relative">
                      <select
                        value={form.countryCode}
                        onChange={set("countryCode")}
                        required
                        className={selectCls}
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>{c.label}</option>
                        ))}
                      </select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
                        <ChevronDown />
                      </div>
                    </div>
                  </Field>
                  <div className="col-span-2">
                    <Field label="Mobile Number" required>
                      <input
                        type="tel"
                        value={form.mobile}
                        onChange={set("mobile")}
                        placeholder="Mobile Number"
                        required
                        className={inputCls}
                      />
                    </Field>
                  </div>
                </div>

                {/* Academic Year */}
                <Field label="Academic Year" required>
                  <input
                    type="text"
                    value={form.academicYear}
                    onChange={set("academicYear")}
                    placeholder="2026–2027"
                    required
                    className={inputCls}
                  />
                </Field>

                {/* Region */}
                <Field label="Region" required>
                  <div className="relative">
                    <select
                      value={form.region}
                      onChange={set("region")}
                      required
                      className={selectCls}
                    >
                      <option value="">-- Select Region --</option>
                      {REGIONS.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
                      <ChevronDown />
                    </div>
                  </div>
                </Field>

                {/* Campus */}
                <Field label="Campus" required>
                  <div className="relative">
                    <select
                      value={form.campus}
                      onChange={set("campus")}
                      disabled={!form.region}
                      required
                      className={selectCls}
                    >
                      <option value="">
                        {form.region ? "-- Select Campus --" : "-- Select Region First --"}
                      </option>
                      {campusesForRegion.map((s) => (
                        <option key={s.schoolCode} value={s.schoolCode}>
                          {s.shortName}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
                      <ChevronDown />
                    </div>
                  </div>
                </Field>

                {/* Grade */}
                <Field label="Choose Grade" required>
                  <div className="relative">
                    <select
                      value={form.grade}
                      onChange={set("grade")}
                      disabled={!form.campus}
                      required
                      className={selectCls}
                    >
                      <option value="">
                        {form.campus ? "-- Select Grade --" : "-- Select Campus First --"}
                      </option>
                      {gradesForCampus.map((g: string) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
                      <ChevronDown />
                    </div>
                  </div>
                </Field>

                {/* Submit — full width */}
                <div className="sm:col-span-2 w-full mt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 px-6 bg-brand-red hover:bg-brand-red-dark disabled:bg-brand-dark/20 dark:disabled:bg-brand-dark/85 disabled:text-brand-dark/40 disabled:cursor-not-allowed text-white font-sans font-bold text-sm uppercase tracking-wider rounded-lg transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Submitting…
                      </>
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </>
                    )}
                  </button>
                  <p className="text-center text-[11px] text-brand-dark/40 font-sans mt-3 leading-relaxed">
                    By submitting, you agree to be contacted by the Achariya admissions team.
                  </p>
                </div>

              </form>
            )}
          </div>
        </div>

      </div>
      {/* Two-column layout — matches FAQ / ChiefMentor pattern exactly */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 items-stretch">
{/* ── RIGHT: Contact Form Column ────────────────────────────────────── */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="w-full dark:bg-brand-dark/90/90 backdrop-blur-md border border-brand-dark/10 dark:border-brand-dark/50 rounded-xl shadow-xl p-6 md:p-8 space-y-6">
            <div>
              <h3 className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-xs md:text-3xl uppercase tracking-wide">
                Get In <span className="text-brand-red">Touch</span>
              </h3>
              <p className="text-xs font-sans text-brand-dark/40 dark:text-brand-light/50 mt-1">
                Reach out to our corporate headquarters or admissions team directly.
              </p>
            </div>

            <div className="space-y-6">
              {/* Phone Numbers */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-red/10 rounded-full text-brand-red mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-dark/50 dark:text-brand-light/60 font-sans">
                    Admission Helpdesk
                  </h4>
                  <div className="flex flex-col gap-1">
                    <a href="tel:+916232396232" className="text-sm font-sans font-semibold text-brand-dark dark:text-brand-light hover:text-brand-red transition-colors">
                      +91 62323 96232
                    </a>
                    <a href="tel:18008906019" className="text-sm font-sans font-semibold text-brand-dark dark:text-brand-light hover:text-brand-red transition-colors flex items-center gap-1.5">
                      1800 890 6019 <span className="text-[10px] text-brand-dark/40 dark:text-brand-light/50 font-normal font-mono uppercase tracking-wider">(Toll-Free)</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Emails */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-red/10 rounded-full text-brand-red mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-dark/50 dark:text-brand-light/60 font-sans">
                    Email Support
                  </h4>
                  <a href="mailto:admissions@achariya.org" className="text-sm font-sans font-semibold text-brand-dark dark:text-brand-light hover:text-brand-red transition-colors">
                    admissions@achariya.org
                  </a>
                </div>
              </div>

              {/* HQ Address */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-red/10 rounded-full text-brand-red mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-dark/50 dark:text-brand-light/60 font-sans">
                    Corporate Headquarters
                  </h4>
                  <p className="text-sm font-sans font-semibold text-brand-dark dark:text-brand-light leading-relaxed">
                    Achariyapuram, Villianur,
                    Puducherry – 605 110, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-5 border-t border-brand-dark/10 dark:border-brand-dark/30">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-dark/50 dark:text-brand-light/60 font-sans mb-3.5">
                Follow Our Journey
              </h4>
              <div className="flex items-center gap-3">
                {[
                  { name: "Facebook", icon: facebookIcon, href: "https://facebook.com/AchariyaABSMCBSEPondicherry" },
                  { name: "Instagram", icon: instagramIcon, href: "https://instagram.com" },
                  { name: "YouTube", icon: youtubeIcon, href: "https://youtube.com/c/AchariyaWorldClassEducation" },
                  { name: "LinkedIn", icon: linkedinIcon, href: "https://linkedin.com" },
                  { name: "X (Twitter)", icon: xIcon, href: "https://twitter.com/achariyaschools" }
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    className="flex items-center justify-center w-24 h-24 bg-brand-dark/5 dark:bg-brand-dark/40 hover:bg-brand-red/10 dark:hover:bg-brand-red/20 rounded-md transition-all duration-300 transform hover:scale-105"
                  >
                    <Image
                      src={social.icon}
                      alt={social.name}
                      width={48}
                      height={48}
                      className="object-cover"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* ── LEFT: Leaflet Map Column ──────────────────────────────────────── */}
        <div className="lg:col-span-6 w-full flex flex-col justify-center group relative">
          <div
            className="w-full h-full min-h-[450px] lg:min-h-0 relative overflow-hidden shadow-2xl transition-all duration-300"
            style={{ borderRadius: "16px" }}
          >
            <AchariyaMap />
          </div>

          {/* Legend below map */}
          <div className="mt-4 flex items-center absolute top-2  right-4 shadow-lg z-20 gap-2 justify-center bg-white p-1 rounded-sm">
            <div className="flex items-center gap-2">
              <Image src={schoolPin} alt="school pin" width={20} height={20}/>
              <span className="text-[10px] font-sans font-semibold text-brand-dark/50 uppercase tracking-wider">Schools</span>
            </div>
            <div>|</div>
            <div className="flex items-center gap-2">
              <Image src={collegePin} alt="college pin" width={20} height={20}/>
              <span className="text-[10px] font-sans font-semibold text-brand-dark/50 uppercase tracking-wider">Colleges</span>
            </div>
          </div>
        </div>

        

      </div>
    </section>
  );
}
