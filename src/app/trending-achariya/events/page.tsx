"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import { Calendar, MapPin, Clock, ArrowRight, X, CheckCircle, Upload, Loader2, Search, SlidersHorizontal } from "lucide-react";

interface SchoolEvent {
  id: number;
  slug: string;
  title: string;
  desc: string;
  date: string;
  startDate: string;
  endDate: string;
  time: string;
  location: string;
  image: string;
  status: "upcoming" | "past";
  highlights?: string[];
  registrationForm?: any[];
}

export default function EventsPage() {
  const [filter, setFilter] = useState<"all" | "upcoming" | "past">("all");
  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Registration Form States
  const [selectedEventForRegister, setSelectedEventForRegister] = useState<SchoolEvent | null>(null);
  const [registrationAnswers, setRegistrationAnswers] = useState<Record<string, any>>({});
  const [registrationFileUploading, setRegistrationFileUploading] = useState<Record<string, boolean>>({});
  const [showSuccessSummary, setShowSuccessSummary] = useState<any | null>(null);
  const [registrationError, setRegistrationError] = useState("");

  // Attendance Date states
  const [attendanceType, setAttendanceType] = useState<"single" | "multiple">("single");
  const [selectedAttendanceDates, setSelectedAttendanceDates] = useState<string[]>([]);

  // Helpers
  const getDatesInRange = (startDateStr: string, endDateStr: string) => {
    const dates = [];
    const start = new Date(startDateStr);
    const end = new Date(endDateStr);
    
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return [];
    }

    const current = new Date(start);
    // Safety cap to avoid infinite loops if dates are somehow broken
    let cap = 0;
    while (current <= end && cap < 100) {
      dates.push(current.toISOString().split("T")[0]);
      current.setDate(current.getDate() + 1);
      cap++;
    }
    return dates;
  };

  const formatDayLabel = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
    } catch (e) {
      return dateStr;
    }
  };

  const handleOpenRegisterModal = (ev: SchoolEvent) => {
    setSelectedEventForRegister(ev);
    setShowSuccessSummary(null);
    setRegistrationError("");
    setRegistrationFileUploading({});
    
    // Initialize attendance dates range
    setAttendanceType("single");
    const dates = getDatesInRange(ev.startDate || ev.date, ev.endDate || ev.date);
    setSelectedAttendanceDates(dates.length > 0 ? [dates[0]] : []);

    // Initialize empty answers
    const fields = ev.registrationForm && ev.registrationForm.length > 0
      ? ev.registrationForm
      : [
          { id: "name", type: "text", label: "Full Name", required: true },
          { id: "email", type: "text", label: "Email Address", required: true }
        ];

    const initialAnswers: Record<string, any> = {};
    fields.forEach((f: any) => {
      if (f.type === "daterange") {
        initialAnswers[f.id] = { startDate: "", endDate: "" };
      } else {
        initialAnswers[f.id] = "";
      }
    });
    setRegistrationAnswers(initialAnswers);
  };

  const handleFieldChange = (fieldId: string, value: any) => {
    setRegistrationAnswers((prev) => ({
      ...prev,
      [fieldId]: value,
    }));
  };

  const handleDateRangeChange = (fieldId: string, key: "startDate" | "endDate", value: string) => {
    setRegistrationAnswers((prev) => ({
      ...prev,
      [fieldId]: {
        ...prev[fieldId],
        [key]: value,
      },
    }));
  };

  const handleFileChange = async (fieldId: string, file: File) => {
    setRegistrationFileUploading((prev) => ({ ...prev, [fieldId]: true }));
    setRegistrationError("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (json.success) {
        handleFieldChange(fieldId, json.url);
      } else {
        setRegistrationError(json.error || `Failed to upload file for ${fieldId}`);
      }
    } catch (err) {
      setRegistrationError("File upload error.");
    } finally {
      setRegistrationFileUploading((prev) => ({ ...prev, [fieldId]: false }));
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegistrationError("");

    if (!selectedEventForRegister) return;

    if (selectedAttendanceDates.length === 0) {
      setRegistrationError("Please select at least one attendance date.");
      return;
    }

    const fields = selectedEventForRegister.registrationForm && selectedEventForRegister.registrationForm.length > 0
      ? selectedEventForRegister.registrationForm
      : [
          { id: "name", type: "text", label: "Full Name", required: true },
          { id: "email", type: "text", label: "Email Address", required: true }
        ];

    // Validate required fields
    for (const f of fields) {
      const ans = registrationAnswers[f.id];
      if (f.required) {
        if (f.type === "daterange") {
          if (!ans?.startDate || !ans?.endDate) {
            setRegistrationError(`Please select date range for ${f.label}`);
            return;
          }
        } else if (!ans) {
          setRegistrationError(`Please fill in required field: ${f.label}`);
          return;
        }
      }
    }

    // Success! Show summary summary of entries
    const formattedAttendanceDates = selectedAttendanceDates.map(formatDayLabel).join(", ");
    
    const summary = [
      { label: "Attendance Date(s)", value: formattedAttendanceDates, type: "text" },
      ...fields.map((f: any) => ({
        label: f.label,
        value: f.type === "daterange"
          ? `${registrationAnswers[f.id]?.startDate} to ${registrationAnswers[f.id]?.endDate}`
          : registrationAnswers[f.id],
        type: f.type,
      }))
    ];

    setShowSuccessSummary(summary);
  };

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch("/api/events");
        const json = await res.json();
        if (json.success) {
          setEvents(json.data);
        }
      } catch (error) {
        console.error("Failed to fetch events:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  const filteredEvents = events.filter((ev) => {
    const matchesStatus = filter === "all" || ev.status === filter;
    const matchesSearch = searchQuery === "" || 
      ev.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      ev.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 min-h-[60vh]">
      {/* Banner */}
      <BannerAndBreadCrumb title="School Events" />

      {/* ── Filter & Search Container ── */}
      <section className="py-10 container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 border-b border-brand-dark/5 dark:border-white/5 pb-6">
          
          {/* Categories for Large Screens (hidden on mobile, shown as a row on md+) */}
          <div className="hidden md:flex flex-wrap items-center gap-3">
            {[
              { label: "All Events", value: "all" },
              { label: "Upcoming Events", value: "upcoming" },
              { label: "Past Highlights", value: "past" },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFilter(opt.value as any)}
                className={`
                  px-5 py-2.5 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer
                  ${filter === opt.value
                    ? "bg-brand-red text-white shadow-md scale-105"
                    : "bg-white dark:bg-[#1a1a1a] text-brand-dark/70 dark:text-white/70 border border-brand-dark/10 dark:border-white/10 hover:border-brand-red dark:hover:border-brand-yellow"
                  }
                `}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Search and Mobile Filter Icon */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                <Search className="h-4 w-4 text-brand-dark/40 dark:text-white/40" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events..."
                className="w-full pl-10 pr-10 py-2.5 rounded-full bg-white dark:bg-[#1a1a1a] text-brand-dark dark:text-white text-xs font-semibold border border-brand-dark/10 dark:border-white/10 focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow focus:ring-1 focus:ring-brand-red dark:focus:ring-brand-yellow transition-all shadow-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-brand-dark/40 dark:text-white/40 hover:text-brand-red dark:hover:text-brand-yellow transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="md:hidden flex items-center justify-center p-2.5 rounded-full bg-white dark:bg-[#1a1a1a] text-brand-dark/70 dark:text-white/70 border border-brand-dark/10 dark:border-white/10 hover:border-brand-red dark:hover:border-brand-yellow hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-xs"
              aria-label="Toggle filters"
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile Categories (toggled by the filter icon, visible only on small screens) */}
        {showMobileFilters && (
          <div className="md:hidden flex flex-wrap gap-2.5 pt-4 pb-2 border-b border-brand-dark/5 dark:border-white/5 animate-fade-in">
            {[
              { label: "All Events", value: "all" },
              { label: "Upcoming Events", value: "upcoming" },
              { label: "Past Highlights", value: "past" },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => setFilter(opt.value as any)}
                className={`
                  px-4 py-2 rounded-full font-sans font-bold text-[11px] uppercase tracking-wider transition-all duration-200 cursor-pointer
                  ${filter === opt.value
                    ? "bg-brand-red text-white shadow-sm"
                    : "bg-white dark:bg-[#1a1a1a] text-brand-dark/70 dark:text-white/70 border border-brand-dark/10 dark:border-white/10"
                  }
                `}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {/* Events Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-red"></div>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-brand-dark/60 dark:text-brand-light/60 font-sans">No events found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="group bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
              >
                {/* Event Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={ev.image}
                    alt={ev.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                  />
                  <span className={`
                    absolute top-4 left-4 z-10 font-mono text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm text-white
                    ${ev.status === "upcoming" ? "bg-brand-red animate-pulse" : "bg-brand-dark/75"}
                  `}>
                    {ev.status}
                  </span>
                </div>

                {/* Event Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3 font-sans">
                    
                    {/* Meta Details */}
                    <div className="flex flex-col gap-1.5 text-xs text-brand-dark/50 dark:text-brand-light/50 font-semibold border-b border-brand-dark/5 dark:border-white/5 pb-2.5">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={13} className="text-brand-red" />
                        {ev.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} className="text-brand-magenta" />
                        {ev.time}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={13} className="text-brand-gold" />
                        {ev.location}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-heading font-black text-brand-dark dark:text-white text-base uppercase tracking-tight leading-snug group-hover:text-brand-red dark:group-hover:text-brand-yellow transition-colors duration-200">
                      {ev.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs md:text-sm text-brand-dark/65 dark:text-brand-light/65 leading-relaxed">
                      {ev.desc}
                    </p>

                    {/* Highlights */}
                    {ev.highlights && ev.highlights.length > 0 && (
                      <div className="pt-2.5 space-y-1.5 border-t border-brand-dark/5 dark:border-white/5">
                        <span className="text-[10px] font-black uppercase text-brand-dark/40 dark:text-white/40 tracking-wider">
                          Key Highlights
                        </span>
                        <ul className="grid grid-cols-1 gap-1">
                          {ev.highlights.map((h, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-xs text-brand-dark/75 dark:text-brand-light/75 font-semibold">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-red dark:bg-brand-yellow shrink-0 animate-pulse" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-brand-dark/5 dark:border-white/5 flex justify-end">
                    <button
                      onClick={() => handleOpenRegisterModal(ev)}
                      className="inline-flex items-center gap-1.5 font-sans font-bold text-xs uppercase text-brand-red dark:text-brand-yellow group-hover:translate-x-1 transition-transform duration-200 cursor-pointer"
                    >
                      {ev.status === "upcoming" ? "Enquire / Register" : "View Details"}
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Dynamic Registration Modal */}
      {selectedEventForRegister && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-xs cursor-pointer"
            onClick={() => setSelectedEventForRegister(null)}
          />
          
          <div className="relative max-w-xl w-full bg-white dark:bg-[#151515] border border-brand-dark/10 dark:border-white/5 p-6 rounded-3xl shadow-2xl z-10 max-h-[90vh] overflow-y-auto animate-fade-in text-brand-dark dark:text-white scrollbar-thin">
            <button
              onClick={() => setSelectedEventForRegister(null)}
              className="absolute top-4 right-4 text-brand-dark/40 dark:text-white/40 hover:text-brand-red dark:hover:text-brand-yellow transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!showSuccessSummary ? (
              <form onSubmit={handleRegisterSubmit} className="space-y-6">
                <div>
                  <h2 className="text-lg font-heading font-black uppercase text-brand-dark dark:text-white tracking-wider">
                    Event Registration
                  </h2>
                  <p className="text-xs text-brand-red dark:text-brand-yellow font-bold uppercase tracking-widest mt-1">
                    {selectedEventForRegister.title}
                  </p>
                  <p className="text-[10px] text-brand-dark/50 dark:text-white/40 font-semibold mt-1">
                    {selectedEventForRegister.date} | {selectedEventForRegister.time}
                  </p>
                </div>

                {registrationError && (
                  <div className="p-3 bg-brand-red/10 border border-brand-red/20 text-brand-red rounded-xl text-xs font-semibold">
                    {registrationError}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Multi-day Attendance Picker */}
                  {(() => {
                    const dates = getDatesInRange(
                      selectedEventForRegister.startDate || selectedEventForRegister.date,
                      selectedEventForRegister.endDate || selectedEventForRegister.date
                    );
                    if (dates.length <= 1) return null;

                    return (
                      <div className="col-span-full p-4 bg-brand-light/20 dark:bg-white/5 border border-brand-dark/10 dark:border-white/10 rounded-2xl space-y-3">
                        <label className="text-[10px] font-bold text-brand-dark/75 dark:text-white/60 uppercase tracking-widest pl-1">
                          Choose Your Attendance Dates *
                        </label>
                        
                        <div className="flex gap-4 text-xs font-sans">
                          <label className="flex items-center gap-2 cursor-pointer font-bold text-brand-dark/80 dark:text-white/80">
                            <input
                              type="radio"
                              name="attendanceType"
                              checked={attendanceType === "single"}
                              onChange={() => {
                                setAttendanceType("single");
                                setSelectedAttendanceDates([dates[0]]);
                              }}
                              className="text-brand-red dark:text-brand-yellow focus:ring-brand-red"
                            />
                            Single Day
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer font-bold text-brand-dark/80 dark:text-white/80">
                            <input
                              type="radio"
                              name="attendanceType"
                              checked={attendanceType === "multiple"}
                              onChange={() => {
                                setAttendanceType("multiple");
                                setSelectedAttendanceDates(dates);
                              }}
                              className="text-brand-red dark:text-brand-yellow focus:ring-brand-red"
                            />
                            Multiple Days
                          </label>
                        </div>

                        {attendanceType === "single" ? (
                          <div className="space-y-1">
                            <span className="text-[9px] text-brand-dark/40 dark:text-white/40 font-bold uppercase pl-1">Select Attendance Day</span>
                            <select
                              value={selectedAttendanceDates[0] || ""}
                              onChange={(e) => setSelectedAttendanceDates([e.target.value])}
                              className="w-full bg-white dark:bg-[#151515] border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-brand-dark dark:text-white focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all font-sans cursor-pointer"
                            >
                              {dates.map((dateStr) => (
                                <option key={dateStr} value={dateStr} className="text-brand-dark dark:text-white bg-white dark:bg-[#151515]">
                                  {formatDayLabel(dateStr)}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <span className="text-[9px] text-brand-dark/40 dark:text-white/40 font-bold uppercase block pl-1">Select Attending Days</span>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {dates.map((dateStr) => {
                                const isChecked = selectedAttendanceDates.includes(dateStr);
                                return (
                                  <label key={dateStr} className="flex items-center gap-2 text-xs cursor-pointer font-semibold p-2.5 bg-white dark:bg-[#1f1f1f] border border-brand-dark/5 dark:border-white/5 rounded-xl hover:bg-brand-red/5 dark:hover:bg-brand-yellow/5 transition-all text-brand-dark dark:text-white/80">
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setSelectedAttendanceDates([...selectedAttendanceDates, dateStr]);
                                        } else {
                                          setSelectedAttendanceDates(selectedAttendanceDates.filter((d) => d !== dateStr));
                                        }
                                      }}
                                      className="rounded text-brand-red dark:text-brand-yellow focus:ring-brand-red"
                                    />
                                    {formatDayLabel(dateStr)}
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {(selectedEventForRegister.registrationForm && selectedEventForRegister.registrationForm.length > 0
                    ? selectedEventForRegister.registrationForm
                    : [
                        { id: "name", type: "text", label: "Full Name", placeholder: "Enter your full name", required: true },
                        { id: "email", type: "text", label: "Email Address", placeholder: "Enter your email address", required: true }
                      ]
                  ).map((field: any) => {
                    const value = registrationAnswers[field.id] ?? "";
                    const isFullWidth = field.type === "textarea" || field.type === "daterange";

                    return (
                      <div key={field.id} className={`space-y-1.5 flex flex-col ${isFullWidth ? "col-span-full" : ""}`}>
                        <label className="text-[10px] font-bold text-brand-dark/65 dark:text-white/50 uppercase tracking-widest pl-1">
                          {field.label} {field.required && <span className="text-brand-red">*</span>}
                        </label>

                        {field.type === "text" && (
                          <input
                            type="text"
                            required={field.required}
                            value={value}
                            onChange={(e) => handleFieldChange(field.id, e.target.value)}
                            placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                            className="w-full bg-brand-light/30 dark:bg-white/5 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-brand-dark dark:text-white focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all font-sans"
                          />
                        )}

                        {field.type === "number" && (
                          <input
                            type="number"
                            required={field.required}
                            value={value}
                            onChange={(e) => handleFieldChange(field.id, e.target.value)}
                            placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                            className="w-full bg-brand-light/30 dark:bg-white/5 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-brand-dark dark:text-white focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all font-sans"
                          />
                        )}

                        {field.type === "textarea" && (
                          <textarea
                            required={field.required}
                            rows={3}
                            value={value}
                            onChange={(e) => handleFieldChange(field.id, e.target.value)}
                            placeholder={field.placeholder || `Enter details...`}
                            className="w-full bg-brand-light/30 dark:bg-white/5 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-brand-dark dark:text-white focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all font-sans"
                          />
                        )}

                        {field.type === "select" && (
                          <select
                            required={field.required}
                            value={value}
                            onChange={(e) => handleFieldChange(field.id, e.target.value)}
                            className="w-full bg-brand-light/30 dark:bg-white/5 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-brand-dark dark:text-white focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all font-sans cursor-pointer"
                          >
                            <option value="">Select option...</option>
                            {(field.options || []).map((opt: string) => (
                              <option key={opt} value={opt} className="bg-white dark:bg-[#151515] text-brand-dark dark:text-white">
                                {opt}
                              </option>
                            ))}
                          </select>
                        )}

                        {field.type === "file" && (
                          <div className="flex gap-3">
                            <input
                              type="text"
                              readOnly
                              value={value}
                              placeholder={field.placeholder || "No image uploaded"}
                              className="flex-1 bg-brand-light/30 dark:bg-white/5 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-brand-dark dark:text-white/60 focus:outline-none font-sans"
                            />
                            <div className="relative">
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  if (e.target.files && e.target.files[0]) {
                                    handleFileChange(field.id, e.target.files[0]);
                                  }
                                }}
                                disabled={registrationFileUploading[field.id]}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
                              />
                              <button
                                type="button"
                                disabled={registrationFileUploading[field.id]}
                                className="h-full px-4 bg-brand-light/30 dark:bg-white/5 border border-brand-dark/10 dark:border-white/10 hover:bg-brand-red/10 dark:hover:bg-brand-yellow/10 rounded-xl text-xs font-bold text-brand-dark dark:text-white flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors"
                              >
                                {registrationFileUploading[field.id] ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <Upload className="w-3.5 h-3.5" />
                                )}
                                Upload
                              </button>
                            </div>
                          </div>
                        )}

                        {field.type === "time" && (
                          <input
                            type="time"
                            required={field.required}
                            value={value}
                            onChange={(e) => handleFieldChange(field.id, e.target.value)}
                            className="w-full bg-brand-light/30 dark:bg-white/5 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-brand-dark dark:text-white focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all font-sans cursor-pointer"
                          />
                        )}

                        {field.type === "daterange" && (
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <span className="text-[9px] text-brand-dark/40 dark:text-white/40 font-bold uppercase tracking-wide">Start Date</span>
                              <input
                                type="date"
                                required={field.required}
                                value={value.startDate || ""}
                                onChange={(e) => handleDateRangeChange(field.id, "startDate", e.target.value)}
                                className="w-full bg-brand-light/30 dark:bg-white/5 border border-brand-dark/10 dark:border-white/10 rounded-xl px-3 py-2.5 text-xs text-brand-dark dark:text-white focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all font-sans cursor-pointer"
                              />
                            </div>
                            <div className="space-y-1">
                              <span className="text-[9px] text-brand-dark/40 dark:text-white/40 font-bold uppercase tracking-wide">End Date</span>
                              <input
                                type="date"
                                required={field.required}
                                value={value.endDate || ""}
                                onChange={(e) => handleDateRangeChange(field.id, "endDate", e.target.value)}
                                className="w-full bg-brand-light/30 dark:bg-white/5 border border-brand-dark/10 dark:border-white/10 rounded-xl px-3 py-2.5 text-xs text-brand-dark dark:text-white focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all font-sans cursor-pointer"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-brand-dark/5 dark:border-white/5 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedEventForRegister(null)}
                    className="px-5 py-3 rounded-xl bg-brand-dark/5 dark:bg-white/5 hover:bg-brand-dark/10 dark:hover:bg-white/10 text-brand-dark/60 dark:text-white/60 text-xs font-bold transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold shadow-md hover:scale-[1.02] transition-all cursor-pointer"
                  >
                    Submit Registration
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6 text-center py-6">
                <div className="flex justify-center">
                  <div className="p-3 bg-brand-yellow/10 dark:bg-brand-yellow/20 rounded-full text-brand-yellow">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-heading font-black uppercase text-brand-dark dark:text-white tracking-wider">
                    Registration Confirmed!
                  </h3>
                  <p className="text-xs text-brand-dark/65 dark:text-white/65 max-w-sm mx-auto leading-relaxed">
                    Your details have been successfully registered for **{selectedEventForRegister.title}**. A confirmation receipt is shown below:
                  </p>
                </div>

                {/* Receipt Table */}
                <div className="bg-brand-light/30 dark:bg-white/5 border border-brand-dark/10 dark:border-white/5 rounded-2xl p-4 text-left space-y-3 font-sans">
                  <div className="border-b border-brand-dark/10 dark:border-white/10 pb-2 flex justify-between items-center text-[10px] font-mono text-brand-dark/40 dark:text-white/40 uppercase tracking-widest font-black">
                    <span>Receipt summary</span>
                    <span>#{Math.floor(100000 + Math.random() * 900000)}</span>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    {showSuccessSummary.map((item: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-start gap-4">
                        <span className="text-brand-dark/50 dark:text-white/50 font-bold max-w-[150px] truncate">
                          {item.label}
                        </span>
                        {item.type === "file" && item.value ? (
                          <div className="relative w-16 h-10 border border-brand-dark/10 dark:border-white/10 rounded-md overflow-hidden bg-brand-light">
                            <Image src={item.value} alt={item.label} fill className="object-cover" />
                          </div>
                        ) : (
                          <span className="text-brand-dark dark:text-white font-semibold text-right break-all max-w-[200px]">
                            {item.value ? String(item.value) : "N/A"}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-brand-dark/5 dark:border-white/5 flex justify-center">
                  <button
                    onClick={() => setSelectedEventForRegister(null)}
                    className="px-6 py-3 bg-brand-dark dark:bg-white text-white dark:text-brand-dark hover:bg-brand-dark-light dark:hover:bg-brand-light rounded-xl text-xs font-bold shadow-md cursor-pointer transition-colors"
                  >
                    Done & Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
