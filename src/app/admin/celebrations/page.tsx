"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import imageCompression from "browser-image-compression";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Upload,
  Loader2,
  PlusCircle,
  MinusCircle,
  AlertTriangle,
  CheckCircle,
  Sparkles,
  Award,
  Music,
  Gift,
  Flame,
  Activity,
  Heart,
  Smile,
  BookOpen,
} from "lucide-react";

interface CelebrationFest {
  _id?: string;
  id: number;
  slug: string;
  title: string;
  desc: string;
  inDepthDesc: string;
  date: string;
  highlights: string[];
  image: string;
  iconName: string;
  gallery: string[];
}

const iconsList = [
  "Sparkles",
  "Music",
  "Gift",
  "Award",
  "Flame",
  "Activity",
  "Heart",
  "Smile",
  "BookOpen",
];

const compressAndConvertImage = async (file: File): Promise<File> => {
  const options = {
    maxSizeMB: 0.48, // limit size to < 500 KB
    maxWidthOrHeight: 1920,
    useWebWorker: true,
    fileType: "image/webp",
  };
  try {
    const compressedFile = await imageCompression(file, options);
    const webpFile = new File([compressedFile], `${file.name.substring(0, file.name.lastIndexOf(".")) || file.name}.webp`, {
      type: "image/webp",
    });
    return webpFile;
  } catch (error) {
    console.error("Compression failed:", error);
    throw error;
  }
};

export default function CelebrationsCrudPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [fests, setFests] = useState<CelebrationFest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Form Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFest, setEditingFest] = useState<CelebrationFest | null>(null);

  // Form Fields
  const [formTitle, setFormTitle] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formInDepthDesc, setFormInDepthDesc] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formImage, setFormImage] = useState("");
  const [formIconName, setFormIconName] = useState("Sparkles");
  const [formHighlights, setFormHighlights] = useState<string[]>([]);
  const [formGallery, setFormGallery] = useState<string[]>([]);

  // Helpers
  const [newHighlightInput, setNewHighlightInput] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  // Bulk Upload states
  const [bulkProgress, setBulkProgress] = useState<{
    total: number;
    current: number;
    status: string;
    percentage: number;
  } | null>(null);

  // Delete Confirm Modal
  const [deleteTarget, setDeleteTarget] = useState<CelebrationFest | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Fetch fests
  const fetchFests = async () => {
    setLoading(true);
    try {
      const q = searchTerm ? `?q=${encodeURIComponent(searchTerm)}` : "";
      const res = await fetch(`/api/admin/celebrations${q}`);
      const json = await res.json();
      if (json.success) {
        setFests(json.data);
      }
    } catch (err) {
      console.error("Failed to load fests:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFests();
  }, [searchTerm]);

  // Open modal if URL query param `create=true` is present
  useEffect(() => {
    if (searchParams.get("create") === "true") {
      handleOpenCreateModal();
      router.replace("/admin/celebrations");
    }
  }, [searchParams]);

  // Single Image Upload handler (for cover image)
  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setImageUploading(true);
    setFormError("");

    try {
      const optimizedFile = await compressAndConvertImage(files[0]);
      const formData = new FormData();
      formData.append("file", optimizedFile);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (json.success) {
        setFormImage(json.url);
      } else {
        setFormError(json.error || "Failed to upload cover image.");
      }
    } catch (err) {
      setFormError("Error processing cover image file.");
    } finally {
      setImageUploading(false);
    }
  };

  // Bulk Gallery Upload handler
  const handleBulkGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setBulkProgress({
      total: files.length,
      current: 0,
      status: "Starting optimization & upload...",
      percentage: 0,
    });

    const uploadedUrls: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const pct = Math.round((i / files.length) * 100);

      setBulkProgress({
        total: files.length,
        current: i + 1,
        status: `Converting & compressing "${file.name}" to WebP (<500KB)...`,
        percentage: pct,
      });

      try {
        const optimizedFile = await compressAndConvertImage(file);
        const formData = new FormData();
        formData.append("file", optimizedFile);

        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });

        const json = await res.json();
        if (json.success) {
          uploadedUrls.push(json.url);
        } else {
          console.error("Cloudinary upload failed for file:", file.name, json.error);
        }
      } catch (err) {
        console.error("Failed to process file:", file.name, err);
      }
    }

    setFormGallery((prev) => [...prev, ...uploadedUrls]);
    setBulkProgress({
      total: files.length,
      current: files.length,
      status: `Successfully optimized and uploaded ${uploadedUrls.length} images!`,
      percentage: 100,
    });

    setTimeout(() => {
      setBulkProgress(null);
    }, 3000);
  };

  const handleRemoveGalleryImage = (idx: number) => {
    setFormGallery((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleOpenCreateModal = () => {
    setEditingFest(null);
    setFormTitle("");
    setFormDesc("");
    setFormInDepthDesc("");
    setFormDate("");
    setFormImage("");
    setFormIconName("Sparkles");
    setFormHighlights(["Excellence Awards", "Live Events"]);
    setFormGallery([]);
    setFormError("");
    setFormSuccess("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (fest: CelebrationFest) => {
    setEditingFest(fest);
    setFormTitle(fest.title || "");
    setFormDesc(fest.desc || "");
    setFormInDepthDesc(fest.inDepthDesc || "");
    setFormDate(fest.date || "");
    setFormImage(fest.image || "");
    setFormIconName(fest.iconName || "Sparkles");
    setFormHighlights(fest.highlights || []);
    setFormGallery(fest.gallery || []);
    setFormError("");
    setFormSuccess("");
    setIsModalOpen(true);
  };

  const handleAddHighlight = () => {
    if (newHighlightInput.trim()) {
      setFormHighlights((prev) => [...prev, newHighlightInput.trim()]);
      setNewHighlightInput("");
    }
  };

  const handleRemoveHighlight = (idx: number) => {
    setFormHighlights((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!formTitle || !formDesc || !formInDepthDesc || !formDate || !formImage) {
      setFormError("Please fill in all required fields (title, desc, in-depth desc, date, cover image).");
      return;
    }

    const payload = {
      title: formTitle,
      desc: formDesc,
      inDepthDesc: formInDepthDesc,
      date: formDate,
      image: formImage,
      iconName: formIconName,
      highlights: formHighlights,
      gallery: formGallery,
    };

    try {
      const endpoint = editingFest ? `/api/admin/celebrations/${editingFest.id}` : "/api/admin/celebrations";
      const method = editingFest ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        setFormSuccess(editingFest ? "Celebration updated successfully!" : "Celebration created successfully!");
        fetchFests();
        setTimeout(() => {
          setIsModalOpen(false);
        }, 1500);
      } else {
        setFormError(json.error || "Something went wrong.");
      }
    } catch (err) {
      setFormError("API Request Failed.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);

    try {
      const res = await fetch(`/api/admin/celebrations/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (json.success) {
        setDeleteTarget(null);
        fetchFests();
      } else {
        alert(json.error || "Failed to delete celebration");
      }
    } catch (err) {
      console.error(err);
      alert("Error occurred deleting celebration");
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="space-y-6 font-sans text-white">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-heading font-black uppercase tracking-wider">
            Celebrations & Fests CRUD
          </h1>
          <p className="text-xs text-white/50">
            Manage your school fests, dates, dynamic info highlights, and visual photo galleries.
          </p>
        </div>
        <button
          onClick={handleOpenCreateModal}
          className="px-5 py-3 bg-brand-red hover:bg-brand-red-dark text-white rounded-2xl text-xs uppercase tracking-wider font-bold transition-all flex items-center gap-2 cursor-pointer self-start"
        >
          <Plus className="w-4 h-4" />
          Add Celebration
        </button>
      </div>

      {/* Filter Row */}
      <div className="bg-[#151515] border border-white/5 rounded-3xl p-4 flex items-center">
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-white/40" />
          </span>
          <input
            type="text"
            placeholder="Search fests by title, summary, or details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#0f0f10] text-white text-xs font-semibold rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
          />
        </div>
      </div>

      {/* Main content table */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 text-brand-red animate-spin" />
        </div>
      ) : fests.length === 0 ? (
        <div className="bg-[#151515] border border-white/5 rounded-3xl p-12 text-center text-white/40">
          <p className="text-sm">No fests found. Create one to get started!</p>
        </div>
      ) : (
        <div className="bg-[#151515] border border-white/5 rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-white/2 text-[10px] uppercase font-mono tracking-wider text-white/40">
                  <th className="px-6 py-4">Cover</th>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Schedule Date</th>
                  <th className="px-6 py-4">Gallery Images</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {fests.map((fest) => (
                  <tr key={fest.id} className="hover:bg-white/1 transition-colors text-xs font-medium">
                    <td className="px-6 py-4">
                      <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-white/5">
                        <Image
                          src={fest.image || "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4"}
                          alt={fest.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-heading font-black uppercase text-white tracking-wide">
                        {fest.title}
                      </div>
                      <div className="text-[10px] text-white/40 truncate max-w-xs mt-1">
                        {fest.desc}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-brand-yellow font-mono font-bold">
                      {fest.date}
                    </td>
                    <td className="px-6 py-4 text-white/60 font-mono">
                      {fest.gallery?.length || 0} images
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEditModal(fest)}
                        className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all cursor-pointer inline-flex"
                        title="Edit Celebration"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(fest)}
                        className="p-2 bg-brand-red/10 hover:bg-brand-red text-white rounded-xl transition-all cursor-pointer inline-flex"
                        title="Delete Celebration"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CRUD Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs overflow-y-auto">
          <div className="bg-[#151515] border border-white/10 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-8 space-y-6 relative">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <h2 className="text-lg font-heading font-black uppercase tracking-wider text-white">
                {editingFest ? `Edit Celebration: ${formTitle}` : "Create New Celebration"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-white/55 hover:text-white rounded-full bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Error / Success Banners */}
            {formError && (
              <div className="p-4 bg-brand-red/10 border border-brand-red/35 rounded-2xl text-xs text-brand-red flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                <span>{formError}</span>
              </div>
            )}
            {formSuccess && (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/35 rounded-2xl text-xs text-emerald-400 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span>{formSuccess}</span>
              </div>
            )}

            {/* Form Content */}
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Title */}
                <div className="space-y-2">
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-white/60">
                    Celebration Title <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Annual Day Showcase"
                    className="w-full px-4 py-3 bg-[#0f0f10] text-white text-xs font-semibold rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                  />
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <label className="block text-[10px] uppercase font-mono tracking-widest text-white/60">
                    Date / Schedule <span className="text-brand-red">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    placeholder="e.g. December Annually"
                    className="w-full px-4 py-3 bg-[#0f0f10] text-white text-xs font-semibold rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                  />
                </div>
              </div>

              {/* Brief Summary Description */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-mono tracking-widest text-white/60">
                  Brief Summary <span className="text-brand-red">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="A short card synopsis of the festival event..."
                  className="w-full px-4 py-3 bg-[#0f0f10] text-white text-xs font-semibold rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                />
              </div>

              {/* In-depth Detailed Content */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-mono tracking-widest text-white/60">
                  In-Depth Details (Full description) <span className="text-brand-red">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={formInDepthDesc}
                  onChange={(e) => setFormInDepthDesc(e.target.value)}
                  placeholder="Write a comprehensive overview of the event, its history, organization, and participation details..."
                  className="w-full px-4 py-3 bg-[#0f0f10] text-white text-xs font-semibold rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                />
              </div>

              {/* Icon Name Selection */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-mono tracking-widest text-white/60">
                  Display Icon Theme
                </label>
                <select
                  value={formIconName}
                  onChange={(e) => setFormIconName(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0f0f10] text-white text-xs font-semibold rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all cursor-pointer"
                >
                  {iconsList.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </div>

              {/* Image Cover Photo Upload */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-mono tracking-widest text-white/60">
                  Cover Image URL <span className="text-brand-red">*</span>
                </label>
                <div className="flex gap-4 items-start">
                  <input
                    type="text"
                    required
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    placeholder="https://images.unsplash.com/... or upload an optimized image below"
                    className="flex-1 px-4 py-3 bg-[#0f0f10] text-white text-xs font-semibold rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                  />
                  <label className="px-5 py-3 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-xs uppercase tracking-wider font-bold border border-white/10 transition-all flex items-center gap-2 cursor-pointer flex-shrink-0">
                    {imageUploading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-brand-yellow" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCoverUpload}
                      disabled={imageUploading}
                      className="hidden"
                    />
                  </label>
                </div>
                {formImage && (
                  <div className="relative w-40 h-24 rounded-2xl overflow-hidden border border-white/10 bg-[#0f0f10] mt-2">
                    <Image src={formImage} alt="Cover preview" fill className="object-cover" />
                  </div>
                )}
              </div>

              {/* Event Highlights Tag List */}
              <div className="space-y-3">
                <label className="block text-[10px] uppercase font-mono tracking-widest text-white/60">
                  Key Highlights
                </label>
                <div className="flex flex-wrap gap-2">
                  {formHighlights.map((hl, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-brand-red/10 border border-brand-red/30 rounded-xl text-xs font-semibold text-brand-light"
                    >
                      {hl}
                      <button
                        type="button"
                        onClick={() => handleRemoveHighlight(i)}
                        className="text-brand-red hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <input
                    type="text"
                    value={newHighlightInput}
                    onChange={(e) => setNewHighlightInput(e.target.value)}
                    placeholder="Add an event highlight (e.g. Award Ceremony)"
                    className="flex-1 px-4 py-3 bg-[#0f0f10] text-white text-xs font-semibold rounded-2xl border border-white/5 focus:outline-none focus:border-brand-red transition-all"
                  />
                  <button
                    type="button"
                    onClick={handleAddHighlight}
                    className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-2xl border border-white/10 transition-all cursor-pointer"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Fest Gallery & Bulk Upload Section */}
              <div className="border-t border-white/5 pt-6 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-widest text-white/60">
                      Visual Gallery Photo Pool
                    </label>
                    <p className="text-[10px] text-white/40 mt-1">
                      Upload multiple images. They are automatically optimized (WebP) and compressed to &lt; 500 KB before uploading.
                    </p>
                  </div>
                  <label className="px-5 py-3 bg-brand-yellow/15 hover:bg-brand-yellow/25 text-brand-yellow rounded-2xl text-xs uppercase tracking-wider font-bold border border-brand-yellow/30 transition-all flex items-center gap-2 cursor-pointer">
                    <Upload className="w-4 h-4" />
                    Bulk Upload
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleBulkGalleryUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Bulk Progress Indicator */}
                {bulkProgress && (
                  <div className="p-4 bg-brand-yellow/5 border border-brand-yellow/20 rounded-2xl space-y-2">
                    <div className="flex justify-between text-xs font-bold text-brand-yellow uppercase tracking-wider">
                      <span>{bulkProgress.status}</span>
                      <span>
                        {bulkProgress.current} / {bulkProgress.total} Files
                      </span>
                    </div>
                    <div className="w-full bg-[#0f0f10] h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-brand-yellow h-full transition-all duration-300"
                        style={{ width: `${bulkProgress.percentage}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Gallery Images Preview Grid */}
                {formGallery.length === 0 ? (
                  <div className="p-8 text-center text-white/30 text-xs border border-dashed border-white/10 rounded-2xl">
                    No images in the gallery. Use Bulk Upload to populate the memory pool!
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
                    {formGallery.map((url, i) => (
                      <div
                        key={i}
                        className="relative aspect-video rounded-xl overflow-hidden border border-white/5 group"
                      >
                        <Image src={url} alt={`Gallery ${i}`} fill className="object-cover" />
                        <button
                          type="button"
                          onClick={() => handleRemoveGalleryImage(i)}
                          className="absolute top-2 right-2 p-1.5 bg-brand-red rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer shadow-md"
                          title="Remove Image"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit Buttons */}
              <div className="border-t border-white/5 pt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-3 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-xs uppercase tracking-wider font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-white rounded-2xl text-xs uppercase tracking-wider font-bold transition-all cursor-pointer"
                >
                  {editingFest ? "Save Changes" : "Create Celebration"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="bg-[#151515] border border-white/10 rounded-3xl w-full max-w-md p-6 space-y-6 shadow-2xl">
            <h3 className="font-heading font-black text-sm uppercase tracking-wider text-white border-b border-white/5 pb-3">
              Confirm Delete
            </h3>
            <p className="text-xs text-white/70 leading-relaxed">
              Are you sure you want to permanently delete the celebration{" "}
              <strong className="text-white">"{deleteTarget.title}"</strong>? This action cannot be
              undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={deleteLoading}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs uppercase tracking-wider font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleteLoading}
                className="px-4 py-2 bg-brand-red text-white hover:bg-brand-red-dark rounded-xl text-xs uppercase tracking-wider font-bold cursor-pointer flex items-center gap-2"
              >
                {deleteLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
