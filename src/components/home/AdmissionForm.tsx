"use client";

import React, { useState, useEffect, useMemo } from "react";
import { allSchoolsData } from "@/data/allSchoolsData";

interface AdmissionFormProps {
  defaultRegion?: string;
  defaultCampus?: string;
  sourcePage?: string;
}

export default function AdmissionForm({
  defaultRegion = "",
  defaultCampus = "",
  sourcePage = "home"
}: AdmissionFormProps) {
  // Get unique districts from allSchoolsData for the dropdown
  const uniqueDistricts = useMemo(() => {
    return Array.from(new Set(allSchoolsData.map((s) => s.district))).sort();
  }, []);

  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    phone: "",
    email: "",
    grade: "",
    region: "",
    campus: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Initialize default values
  useEffect(() => {
    // Attempt to match defaultRegion (case-insensitive)
    let matchedRegion = "";
    if (defaultRegion) {
      const match = uniqueDistricts.find(
        (d) => d.toLowerCase() === defaultRegion.toLowerCase()
      );
      if (match) matchedRegion = match;
    }

    // Attempt to match defaultCampus (match schoolName or shortName or schoolCode)
    let matchedCampus = "";
    if (defaultCampus) {
      const school = allSchoolsData.find(
        (s) =>
          s.schoolName.toLowerCase() === defaultCampus.toLowerCase() ||
          s.shortName.toLowerCase() === defaultCampus.toLowerCase() ||
          s.schoolCode.toLowerCase() === defaultCampus.toLowerCase()
      );
      if (school) {
        matchedCampus = school.schoolName;
        // If campus is found but region wasn't set, auto-set region from school
        if (!matchedRegion) {
          matchedRegion = school.district;
        }
      }
    }

    setFormData((prev) => ({
      ...prev,
      region: matchedRegion,
      campus: matchedCampus
    }));
  }, [defaultRegion, defaultCampus, uniqueDistricts]);

  // Filter campuses based on selected region
  const filteredCampuses = useMemo(() => {
    if (!formData.region) return [];
    return allSchoolsData.filter(
      (s) => s.district.toLowerCase() === formData.region.toLowerCase()
    );
  }, [formData.region]);

  // Reset campus selection if it's not valid for the new region
  useEffect(() => {
    if (formData.region) {
      const isValid = filteredCampuses.some((s) => s.schoolName === formData.campus);
      if (!isValid) {
        setFormData((prev) => ({
          ...prev,
          campus: filteredCampuses[0]?.schoolName || ""
        }));
      }
    } else {
      setFormData((prev) => ({ ...prev, campus: "" }));
    }
  }, [formData.region, filteredCampuses, formData.campus]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (
      !formData.studentName ||
      !formData.parentName ||
      !formData.phone ||
      !formData.grade ||
      !formData.region ||
      !formData.campus
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          sourcePage
        })
      });

      const json = await res.json();
      if (json.success) {
        setStatus("success");
        setFormData({
          studentName: "",
          parentName: "",
          phone: "",
          email: "",
          grade: "",
          region: "",
          campus: "",
          message: "",
        });
      } else {
        setStatus("error");
        setErrorMessage(json.error || "Failed to submit enquiry.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage("Network error. Please try again later.");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white dark:bg-brand-dark/90 border border-emerald-500/20 shadow-xl rounded-2xl p-8 text-center space-y-4">
        <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-100 dark:border-emerald-900/50 rounded-full flex items-center justify-center mx-auto text-emerald-500">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="font-heading font-bold text-xl text-brand-dark/95 dark:text-brand-light/95">
          Enquiry Registered!
        </h3>
        <p className="text-sm text-brand-dark/50 dark:text-brand-light/60 font-medium">
          Thank you for your interest. Our admissions officer will contact you shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 px-5 py-2.5 bg-brand-red hover:bg-brand-red-dark text-white font-sans font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 shadow-xl rounded-2xl p-6 md:p-8">
      <h3 className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-lg md:text-xl uppercase tracking-wide mb-1">
        Admission Enquiry
      </h3>
      <p className="text-xs text-brand-dark/50 dark:text-brand-light/60 font-medium mb-6">
        Fill out this form to request admission details.
      </p>

      {status === "error" && (
        <div className="p-3 bg-brand-red/10 border border-brand-red/20 text-brand-red rounded-xl text-xs font-bold mb-4">
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 font-sans text-sm">
        {/* Student Name */}
        <div>
          <label className="block text-xs font-bold text-brand-dark/60 dark:text-brand-light/60 uppercase tracking-wider mb-1">
            Student Name *
          </label>
          <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            required
            placeholder="Enter student's full name"
            className="w-full px-4 py-2.5 bg-brand-dark/5 dark:bg-brand-dark/95 border border-brand-dark/10 dark:border-brand-dark/50 rounded-xl text-brand-dark dark:text-brand-light/90 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent font-medium transition-all"
          />
        </div>

        {/* Parent Name */}
        <div>
          <label className="block text-xs font-bold text-brand-dark/60 dark:text-brand-light/60 uppercase tracking-wider mb-1">
            Parent / Guardian Name *
          </label>
          <input
            type="text"
            name="parentName"
            value={formData.parentName}
            onChange={handleChange}
            required
            placeholder="Enter parent's full name"
            className="w-full px-4 py-2.5 bg-brand-dark/5 dark:bg-brand-dark/95 border border-brand-dark/10 dark:border-brand-dark/50 rounded-xl text-brand-dark dark:text-brand-light/90 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent font-medium transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Phone */}
          <div>
            <label className="block text-xs font-bold text-brand-dark/60 dark:text-brand-light/60 uppercase tracking-wider mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="e.g. 9876543210"
              className="w-full px-4 py-2.5 bg-brand-dark/5 dark:bg-brand-dark/95 border border-brand-dark/10 dark:border-brand-dark/50 rounded-xl text-brand-dark dark:text-brand-light/90 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent font-medium transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-brand-dark/60 dark:text-brand-light/60 uppercase tracking-wider mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="parent@example.com"
              className="w-full px-4 py-2.5 bg-brand-dark/5 dark:bg-brand-dark/95 border border-brand-dark/10 dark:border-brand-dark/50 rounded-xl text-brand-dark dark:text-brand-light/90 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent font-medium transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Region */}
          <div>
            <label className="block text-xs font-bold text-brand-dark/60 dark:text-brand-light/60 uppercase tracking-wider mb-1">
              Admission Region *
            </label>
            <div className="relative">
              <select
                name="region"
                value={formData.region}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 bg-brand-dark/5 dark:bg-brand-dark/95 border border-brand-dark/10 dark:border-brand-dark/50 rounded-xl text-brand-dark dark:text-brand-light/90 appearance-none focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent font-semibold cursor-pointer transition-all"
              >
                <option value="">Select Region</option>
                {uniqueDistricts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Campus */}
          <div>
            <label className="block text-xs font-bold text-brand-dark/60 dark:text-brand-light/60 uppercase tracking-wider mb-1">
              Select School Campus *
            </label>
            <div className="relative">
              <select
                name="campus"
                value={formData.campus}
                onChange={handleChange}
                required
                disabled={!formData.region}
                className="w-full px-4 py-2.5 bg-brand-dark/5 dark:bg-brand-dark/95 border border-brand-dark/10 dark:border-brand-dark/50 rounded-xl text-brand-dark dark:text-brand-light/90 appearance-none focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent font-semibold cursor-pointer transition-all disabled:opacity-55 disabled:cursor-not-allowed"
              >
                <option value="">Select Campus</option>
                {filteredCampuses.map((s) => (
                  <option key={s.id} value={s.schoolName}>
                    {s.shortName} ({s.board})
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Grade */}
        <div>
          <label className="block text-xs font-bold text-brand-dark/60 dark:text-brand-light/60 uppercase tracking-wider mb-1">
            Grade of Interest *
          </label>
          <div className="relative">
            <select
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 bg-brand-dark/5 dark:bg-brand-dark/95 border border-brand-dark/10 dark:border-brand-dark/50 rounded-xl text-brand-dark dark:text-brand-light/90 appearance-none focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent font-semibold cursor-pointer transition-all"
            >
              <option value="">Select Grade</option>
              <option value="Pre-Montessori">Pre-Montessori / Play Group</option>
              <option value="Montessori">Montessori (1, 2, 3)</option>
              <option value="Kindergarten">Kindergarten (LKG, UKG)</option>
              <option value="Primary">Primary (Grades 1 - 5)</option>
              <option value="Middle School">Middle School (Grades 6 - 8)</option>
              <option value="High School">High School (Grades 9 - 10)</option>
              <option value="Higher Secondary">Higher Secondary (Grades 11 - 12)</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-dark/40">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-bold text-brand-dark/60 dark:text-brand-light/60 uppercase tracking-wider mb-1">
            Questions / Message
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={3}
            placeholder="Tell us about your child's interests or ask any specific questions"
            className="w-full px-4 py-2.5 bg-brand-dark/5 dark:bg-brand-dark/95 border border-brand-dark/10 dark:border-brand-dark/50 rounded-xl text-brand-dark dark:text-brand-light/90 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent font-medium transition-all"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full py-3.5 px-6 bg-brand-red hover:bg-brand-red-dark text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
        >
          {status === "submitting" ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
