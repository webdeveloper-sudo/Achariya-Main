"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Upload,
  Loader2,
  AlertTriangle,
  CheckCircle,
  PlusCircle,
  MinusCircle,
} from "lucide-react";

interface SchoolEvent {
  _id?: string;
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

export default function EventsCrudPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Form Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<SchoolEvent | null>(null);

  // Form Fields
  const [formTitle, setFormTitle] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formStartDate, setFormStartDate] = useState("");
  const [formEndDate, setFormEndDate] = useState("");
  const [formTime, setFormTime] = useState("");
  const [formLocation, setFormLocation] = useState("");
  const [formImage, setFormImage] = useState("");
  const [formStatus, setFormStatus] = useState<"upcoming" | "past">("upcoming");
  const [formHighlights, setFormHighlights] = useState<string[]>([]);
  const [formRegistrationForm, setFormRegistrationForm] = useState<any[]>([]);

  // Format Helper for dates range display
  const formatDisplayDate = (startStr: string, endStr: string) => {
    const start = new Date(startStr);
    const end = new Date(endStr);
    
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return startStr;
    }
    
    const startOptions: Intl.DateTimeFormatOptions = { month: "long", day: "numeric", year: "numeric" };
    
    if (startStr === endStr) {
      return start.toLocaleDateString("en-US", startOptions);
    }
    
    const startMonth = start.toLocaleDateString("en-US", { month: "long" });
    const endMonth = end.toLocaleDateString("en-US", { month: "long" });
    const startYear = start.getFullYear();
    const endYear = end.getFullYear();
    
    if (startYear === endYear) {
      if (startMonth === endMonth) {
        return `${startMonth} ${start.getDate()} - ${end.getDate()}, ${startYear}`;
      } else {
        return `${startMonth} ${start.getDate()} - ${endMonth} ${end.getDate()}, ${startYear}`;
      }
    } else {
      return `${start.toLocaleDateString("en-US", startOptions)} - ${end.toLocaleDateString("en-US", startOptions)}`;
    }
  };

  // Helpers
  const [imageUploading, setImageUploading] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  // Delete Confirm Modal
  const [deleteTarget, setDeleteTarget] = useState<SchoolEvent | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Fetch events
  const fetchEvents = async () => {
    setLoading(true);
    try {
      const q = searchTerm ? `?q=${encodeURIComponent(searchTerm)}` : "";
      const statusFilter = selectedStatus !== "all" ? `${q ? "&" : "?"}status=${encodeURIComponent(selectedStatus)}` : "";
      const res = await fetch(`/api/admin/events${q}${statusFilter}`);
      const json = await res.json();
      if (json.success) {
        setEvents(json.data);
      }
    } catch (err) {
      console.error("Failed to load events:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [searchTerm, selectedStatus]);

  // Open modal if URL query param `create=true` is present
  useEffect(() => {
    if (searchParams.get("create") === "true") {
      handleOpenCreateModal();
      router.replace("/admin/events");
    }
  }, [searchParams]);

  // Image Upload handler
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    
    setImageUploading(true);
    setFormError("");

    const formData = new FormData();
    formData.append("file", files[0]);

    try {
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (json.success) {
        setFormImage(json.url);
      } else {
        setFormError(json.error || "Failed to upload image.");
      }
    } catch (err) {
      setFormError("Error uploading file.");
    } finally {
      setImageUploading(false);
    }
  };

  const handleOpenCreateModal = () => {
    setEditingEvent(null);
    setFormTitle("");
    setFormDesc("");
    const today = new Date().toISOString().split("T")[0];
    setFormStartDate(today);
    setFormEndDate(today);
    setFormDate(today);
    setFormTime("10:00 AM - 1:00 PM");
    setFormLocation("");
    setFormImage("");
    setFormStatus("upcoming");
    setFormHighlights(["Interactive sessions", "Q&A with mentors"]);
    setFormRegistrationForm([
      { id: "name", type: "text", label: "Full Name", placeholder: "Enter your full name", required: true },
      { id: "email", type: "text", label: "Email Address", placeholder: "Enter your email address", required: true }
    ]);
    setFormError("");
    setFormSuccess("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (ev: SchoolEvent) => {
    setEditingEvent(ev);
    setFormTitle(ev.title || "");
    setFormDesc(ev.desc || "");
    setFormStartDate(ev.startDate || ev.date || "");
    setFormEndDate(ev.endDate || ev.date || "");
    setFormDate(ev.date || "");
    setFormTime(ev.time || "");
    setFormLocation(ev.location || "");
    setFormImage(ev.image || "");
    setFormStatus(ev.status || "upcoming");
    setFormHighlights(ev.highlights || []);
    setFormRegistrationForm(ev.registrationForm || []);
    setFormError("");
    setFormSuccess("");
    setIsModalOpen(true);
  };

  const handleAddHighlight = () => {
    setFormHighlights([...formHighlights, ""]);
  };

  const handleUpdateHighlight = (index: number, val: string) => {
    const updated = [...formHighlights];
    updated[index] = val;
    setFormHighlights(updated);
  };

  const handleRemoveHighlight = (index: number) => {
    setFormHighlights(formHighlights.filter((_, i) => i !== index));
  };

  const handleAddField = () => {
    const newField = {
      id: "field_" + Date.now(),
      type: "text",
      label: "New Field",
      placeholder: "",
      required: false,
      options: [],
    };
    setFormRegistrationForm([...formRegistrationForm, newField]);
  };

  const handleUpdateField = (index: number, key: string, val: any) => {
    const updated = [...formRegistrationForm];
    updated[index] = { ...updated[index], [key]: val };
    setFormRegistrationForm(updated);
  };

  const handleRemoveField = (index: number) => {
    setFormRegistrationForm(formRegistrationForm.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!formTitle || !formDesc || !formStartDate || !formEndDate || !formTime || !formLocation || !formImage) {
      setFormError("All fields marked with * are required.");
      return;
    }

    const formattedHumanDate = formatDisplayDate(formStartDate, formEndDate);

    const payload = {
      title: formTitle,
      desc: formDesc,
      date: formattedHumanDate,
      startDate: formStartDate,
      endDate: formEndDate,
      time: formTime,
      location: formLocation,
      image: formImage,
      status: formStatus,
      highlights: formHighlights.filter((h) => h.trim() !== ""),
      registrationForm: formRegistrationForm,
    };

    try {
      const method = editingEvent ? "PUT" : "POST";
      const endpoint = editingEvent ? `/api/admin/events/${editingEvent.id}` : "/api/admin/events";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setFormSuccess(editingEvent ? "Event updated successfully!" : "Event scheduled successfully!");
        fetchEvents();
        setTimeout(() => {
          setIsModalOpen(false);
        }, 1200);
      } else {
        setFormError(data.error || "Failed to save event.");
      }
    } catch (err) {
      setFormError("Network error occurred.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      const res = await fetch(`/api/admin/events/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        fetchEvents();
        setDeleteTarget(null);
      }
    } catch (err) {
      console.error("Failed to delete event:", err);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header and Add button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-heading font-black uppercase tracking-wider text-white">
            Scheduled Events List
          </h1>
          <p className="text-xs text-white/50">
            Schedule science expos, sporting meetups, graduation days, and parent workshops.
          </p>
        </div>
        <button
          onClick={handleOpenCreateModal}
          className="px-5 py-3.5 bg-brand-red hover:bg-brand-red-dark text-white rounded-2xl text-xs uppercase tracking-widest font-black transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-red/10 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Schedule New Event
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 bg-[#151515] border border-white/5 p-4 rounded-2xl shadow-sm">
        {/* Search */}
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search events by title, description or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all font-sans"
          />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-white/30" />
        </div>

        {/* Filter status tabs */}
        <div className="flex items-center gap-2">
          {[
            { label: "All Events", value: "all" },
            { label: "Upcoming", value: "upcoming" },
            { label: "Past Highlights", value: "past" },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSelectedStatus(opt.value)}
              className={`
                px-4 py-2 rounded-lg font-sans font-bold text-[10px] uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap
                ${selectedStatus === opt.value
                  ? "bg-brand-red text-white"
                  : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
                }
              `}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-red"></div>
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-20 bg-[#151515] border border-white/5 rounded-2xl">
          <p className="text-white/50 text-xs font-sans">No scheduled events found. Click 'Schedule New Event' to start!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="bg-[#151515] border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 flex flex-col justify-between shadow-lg relative group transition-all"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] bg-white/5 overflow-hidden">
                <Image
                  src={ev.image}
                  alt={ev.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-w-768px) 100vw, 33vw"
                />
                <span className={`
                  absolute top-3 left-3 text-white font-mono text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md z-10
                  ${ev.status === "upcoming" ? "bg-brand-red animate-pulse" : "bg-brand-dark/80"}
                `}>
                  {ev.status}
                </span>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex flex-col gap-1 text-[10px] text-white/40 font-semibold font-mono tracking-wide uppercase border-b border-white/5 pb-2">
                    <span>Date: {ev.date}</span>
                    <span>Time: {ev.time}</span>
                    <span className="truncate">Loc: {ev.location}</span>
                  </div>
                  <h3 className="font-heading font-black text-sm uppercase tracking-tight text-white line-clamp-2 leading-snug pt-1">
                    {ev.title}
                  </h3>
                  <p className="text-xs text-white/60 line-clamp-3 leading-relaxed font-sans">
                    {ev.desc}
                  </p>
                </div>

                {/* Footer buttons */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleOpenEditModal(ev)}
                    className="p-2 bg-white/5 border border-white/10 rounded-xl text-white/80 hover:text-brand-yellow hover:border-brand-yellow transition-all cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(ev)}
                    className="p-2 bg-white/5 border border-white/10 rounded-xl text-white/80 hover:text-brand-red hover:border-brand-red transition-all cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal (Drawer Layout) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-2xl h-full bg-[#13161c] border-l border-white/10 shadow-2xl flex flex-col z-10 animate-slide-in">
            {/* Header */}
            <div className="h-[70px] bg-[#171c24] border-b border-white/5 px-6 flex items-center justify-between">
              <span className="font-heading font-black text-xs uppercase tracking-wider text-white">
                {editingEvent ? "Edit Event Details" : "Schedule New Event"}
              </span>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form Scrollable Section */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
              {formError && (
                <div className="p-4 bg-brand-red/10 border border-brand-red/20 text-brand-red rounded-xl text-xs font-bold flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  {formError}
                </div>
              )}
              {formSuccess && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-bold flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  {formSuccess}
                </div>
              )}

              {/* Title & Status */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="BMIT Mapping & Parenting Workshop"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Event Status *
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as any)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans cursor-pointer"
                  >
                    <option value="upcoming" className="bg-[#171c24] text-white">Upcoming</option>
                    <option value="past" className="bg-[#171c24] text-white">Past Highlights</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                  Event Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Enter details about what is happening in the event, activities, goals, etc."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                />
              </div>

              {/* Dates, Time, Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={formStartDate}
                    onChange={(e) => {
                      setFormStartDate(e.target.value);
                      if (new Date(e.target.value) > new Date(formEndDate)) {
                        setFormEndDate(e.target.value);
                      }
                    }}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans cursor-pointer"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    End Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={formStartDate || new Date().toISOString().split("T")[0]}
                    value={formEndDate}
                    onChange={(e) => setFormEndDate(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Time *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
                    placeholder="10:00 AM - 1:00 PM"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    placeholder="Main Auditorium, Puducherry"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                  Event Banner Image URL / Upload *
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    required
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                  />
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={imageUploading}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <button
                      type="button"
                      disabled={imageUploading}
                      className="h-full px-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors"
                    >
                      {imageUploading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Upload className="w-3.5 h-3.5" />
                      )}
                      Upload
                    </button>
                  </div>
                </div>
                {formImage && (
                  <div className="mt-3 relative aspect-[21/9] w-full rounded-xl overflow-hidden border border-white/10 bg-white/5">
                    <Image src={formImage} alt="Event Preview" fill className="object-cover" />
                  </div>
                )}
              </div>

              {/* Dynamic Repeatable Highlights Form Fields */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Dynamic Repeatable Highlights (Add/Remove)
                  </label>
                  <button
                    type="button"
                    onClick={handleAddHighlight}
                    className="text-xs font-bold text-brand-yellow hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    Add Highlight
                  </button>
                </div>

                <div className="space-y-2.5">
                  {formHighlights.map((highlight, index) => (
                    <div key={index} className="flex gap-2 items-center">
                      <span className="text-xs font-mono font-bold text-white/40 w-5">#{index + 1}</span>
                      <input
                        type="text"
                        value={highlight}
                        onChange={(e) => handleUpdateHighlight(index, e.target.value)}
                        placeholder="e.g. Free admission advice sessions, Lunch provided"
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveHighlight(index)}
                        className="text-white/40 hover:text-brand-red transition-colors cursor-pointer"
                      >
                        <MinusCircle className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  {formHighlights.length === 0 && (
                    <p className="text-[10px] text-white/30 italic pl-1">No highlights added yet.</p>
                  )}
                </div>
              </div>

              {/* Configure Registration Form */}
              <div className="space-y-3 pt-4 border-t border-white/5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                    Configure Event Registration Form Fields
                  </label>
                  <button
                    type="button"
                    onClick={handleAddField}
                    className="text-xs font-bold text-brand-yellow hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    Add Registration Field
                  </button>
                </div>

                <div className="space-y-4">
                  {formRegistrationForm.map((field, index) => (
                    <div key={field.id || index} className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-3 relative group">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono font-bold text-white/40">Field #{index + 1}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveField(index)}
                          className="text-white/40 hover:text-brand-red transition-colors cursor-pointer"
                        >
                          <MinusCircle className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-white/40 uppercase tracking-wider">Field Type</label>
                          <select
                            value={field.type}
                            onChange={(e) => handleUpdateField(index, "type", e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red transition-all cursor-pointer font-sans"
                          >
                            <option value="text" className="bg-[#171c24] text-white">Name / Text</option>
                            <option value="number" className="bg-[#171c24] text-white">Number</option>
                            <option value="select" className="bg-[#171c24] text-white">Dropdown Select</option>
                            <option value="textarea" className="bg-[#171c24] text-white">Text Area</option>
                            <option value="file" className="bg-[#171c24] text-white">Image Upload</option>
                            <option value="time" className="bg-[#171c24] text-white">Clock Option (Time)</option>
                            <option value="daterange" className="bg-[#171c24] text-white">Date Range Option</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-white/40 uppercase tracking-wider">Field ID (Unique Key)</label>
                          <input
                            type="text"
                            value={field.id}
                            onChange={(e) => handleUpdateField(index, "id", e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
                            placeholder="e.g. phone_number"
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-white/40 uppercase tracking-wider">Field Label</label>
                          <input
                            type="text"
                            value={field.label}
                            onChange={(e) => handleUpdateField(index, "label", e.target.value)}
                            placeholder="e.g. Phone Number"
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-white/40 uppercase tracking-wider">Placeholder (Optional)</label>
                          <input
                            type="text"
                            value={field.placeholder || ""}
                            onChange={(e) => handleUpdateField(index, "placeholder", e.target.value)}
                            placeholder="e.g. Enter your mobile number"
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                          />
                        </div>
                      </div>

                      {field.type === "select" && (
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-white/40 uppercase tracking-wider">
                            Dropdown Options (comma-separated list)
                          </label>
                          <input
                            type="text"
                            value={field.options ? field.options.join(", ") : ""}
                            onChange={(e) =>
                              handleUpdateField(
                                index,
                                "options",
                                e.target.value.split(",").map((opt) => opt.trim()).filter(Boolean)
                              )
                            }
                            placeholder="e.g. Option 1, Option 2, Option 3"
                            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                          />
                        </div>
                      )}

                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="checkbox"
                          id={`required-${index}`}
                          checked={field.required || false}
                          onChange={(e) => handleUpdateField(index, "required", e.target.checked)}
                          className="rounded border-white/10 bg-white/5 text-brand-red focus:ring-brand-red focus:ring-opacity-25"
                        />
                        <label htmlFor={`required-${index}`} className="text-[10px] font-bold text-white/60 uppercase tracking-wider cursor-pointer">
                          Required field
                        </label>
                      </div>
                    </div>
                  ))}

                  {formRegistrationForm.length === 0 && (
                    <p className="text-[10px] text-white/30 italic pl-1">
                      No custom fields added. Default fields (Full Name, Email) will be loaded.
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-6 border-t border-white/5 flex gap-4 justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-xl text-xs uppercase tracking-widest font-black transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-brand-red hover:bg-brand-red-dark text-white rounded-xl text-xs uppercase tracking-widest font-black transition-colors cursor-pointer flex items-center gap-2"
                >
                  Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-xs"
            onClick={() => setDeleteTarget(null)}
          />
          <div className="relative max-w-sm w-full bg-[#171c24] border border-white/10 p-6 rounded-2xl shadow-2xl text-center space-y-6 z-10 animate-fade-in">
            <div className="inline-flex p-3 bg-brand-red/10 border border-brand-red/20 text-brand-red rounded-full">
              <AlertTriangle className="w-6 h-6 animate-bounce" />
            </div>
            <div className="space-y-2">
              <h3 className="font-heading font-black text-sm uppercase tracking-wider text-white">
                Delete Confirmation
              </h3>
              <p className="text-xs text-white/50 font-sans leading-relaxed">
                Are you sure you want to delete the scheduled event <strong className="text-white/80">"{deleteTarget.title}"</strong>? This action is permanent.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                No, Keep It
              </button>
              <button
                onClick={handleDelete}
                disabled={deleteLoading}
                className="py-3 bg-brand-red hover:bg-brand-red-dark rounded-xl text-xs font-black uppercase tracking-widest text-white transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                {deleteLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
