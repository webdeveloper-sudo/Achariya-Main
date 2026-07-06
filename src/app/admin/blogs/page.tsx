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
  PlusCircle,
  MinusCircle,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";

interface BlogSection {
  type: string;
  text?: string;
  items?: string[];
}

interface BlogPost {
  _id?: string;
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  author: string;
  authorRole: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  tags: string[];
  sections: BlogSection[];
  content?: string;
}

const categories = ["Methodology", "Technology", "Montessori", "Beyond Academics", "5 Arts", "Admissions"];

export default function BlogsCrudPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Form Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);

  // Form Fields
  const [formTitle, setFormTitle] = useState("");
  const [formExcerpt, setFormExcerpt] = useState("");
  const [formCategory, setFormCategory] = useState("Methodology");
  const [formImage, setFormImage] = useState("");
  const [formAuthor, setFormAuthor] = useState("Dr. J. Arawindhan");
  const [formAuthorRole, setFormAuthorRole] = useState("Founder & Chief Mentor");
  const [formAuthorAvatar, setFormAuthorAvatar] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formReadTime, setFormReadTime] = useState("5 min read");
  const [formTags, setFormTags] = useState<string[]>([]);
  const [formSections, setFormSections] = useState<BlogSection[]>([]);
  const [formContent, setFormContent] = useState("");
  const [generationMode, setGenerationMode] = useState<"manual" | "ai">("manual");
  const [aiPrompt, setAiPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiGeneratedSuccess, setAiGeneratedSuccess] = useState(false);

  // Helpers
  const [newTagInput, setNewTagInput] = useState("");
  const [imageUploading, setImageUploading] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  // Delete Confirm Modal
  const [deleteTarget, setDeleteTarget] = useState<BlogPost | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Fetch blogs
  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const q = searchTerm ? `?q=${encodeURIComponent(searchTerm)}` : "";
      const cat = selectedCategory !== "All" ? `${q ? "&" : "?"}category=${encodeURIComponent(selectedCategory)}` : "";
      const res = await fetch(`/api/admin/blogs${q}${cat}`);
      const json = await res.json();
      if (json.success) {
        setBlogs(json.data);
      }
    } catch (err) {
      console.error("Failed to load blogs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [searchTerm, selectedCategory]);

  // Open modal if URL query param `create=true` is present
  useEffect(() => {
    if (searchParams.get("create") === "true") {
      handleOpenCreateModal();
      // Clear search query param so it doesn't reopen
      router.replace("/admin/blogs");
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
    setEditingBlog(null);
    setFormTitle("");
    setFormExcerpt("");
    setFormCategory("Methodology");
    setFormImage("");
    setFormAuthor("Dr. J. Arawindhan");
    setFormAuthorRole("Founder & Chief Mentor");
    setFormAuthorAvatar("https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop");
    setFormDate(new Date().toISOString().split("T")[0]);
    setFormReadTime("5 min read");
    setFormTags(["Education", "ACHARIYA"]);
    setFormSections([
      { type: "heading", text: "Introduction Heading" },
      { type: "paragraph", text: "Enter description text here..." }
    ]);
    setFormContent("");
    setGenerationMode("manual");
    setAiPrompt("");
    setAiGeneratedSuccess(false);
    setIsGenerating(false);
    setFormError("");
    setFormSuccess("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (blog: BlogPost) => {
    setEditingBlog(blog);
    setFormTitle(blog.title || "");
    setFormExcerpt(blog.excerpt || "");
    setFormCategory(blog.category || "Methodology");
    setFormImage(blog.image || "");
    setFormAuthor(blog.author || "");
    setFormAuthorRole(blog.authorRole || "");
    setFormAuthorAvatar(blog.authorAvatar || "");
    // Format date string to YYYY-MM-DD
    let formattedDate = "";
    try {
      formattedDate = new Date(blog.date).toISOString().split("T")[0];
    } catch (e) {
      formattedDate = blog.date;
    }
    setFormDate(formattedDate);
    setFormReadTime(blog.readTime || "");
    setFormTags(blog.tags || []);
    setFormSections(blog.sections || []);
    setFormContent(blog.content || "");
    setGenerationMode("manual");
    setAiPrompt("");
    setAiGeneratedSuccess(false);
    setIsGenerating(false);
    setFormError("");
    setFormSuccess("");
    setIsModalOpen(true);
  };

  // Sections management helper functions
  const addSection = (type: string) => {
    const newSec: BlogSection = {
      type,
      text: type === "list" ? "" : "",
      items: type === "list" ? [""] : undefined,
    };
    setFormSections([...formSections, newSec]);
  };

  const removeSection = (index: number) => {
    setFormSections(formSections.filter((_, i) => i !== index));
  };

  const updateSectionText = (index: number, text: string) => {
    const updated = [...formSections];
    updated[index].text = text;
    setFormSections(updated);
  };

  const addBulletItem = (secIndex: number) => {
    const updated = [...formSections];
    if (updated[secIndex].items) {
      updated[secIndex].items!.push("");
      setFormSections(updated);
    }
  };

  const updateBulletItemText = (secIndex: number, itemIndex: number, text: string) => {
    const updated = [...formSections];
    if (updated[secIndex].items) {
      updated[secIndex].items![itemIndex] = text;
      setFormSections(updated);
    }
  };

  const removeBulletItem = (secIndex: number, itemIndex: number) => {
    const updated = [...formSections];
    if (updated[secIndex].items) {
      updated[secIndex].items = updated[secIndex].items!.filter((_, i) => i !== itemIndex);
      setFormSections(updated);
    }
  };

  // Tags management helpers
  const handleAddTag = () => {
    const cleaned = newTagInput.trim();
    if (cleaned && !formTags.includes(cleaned)) {
      setFormTags([...formTags, cleaned]);
      setNewTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormTags(formTags.filter((t) => t !== tagToRemove));
  };

  const handleGenerateAI = async () => {
    if (!aiPrompt.trim()) {
      setFormError("Please enter a prompt to generate the blog.");
      return;
    }
    setIsGenerating(true);
    setFormError("");
    setFormSuccess("");

    try {
      const res = await fetch("/api/admin/blogs/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: aiPrompt,
          category: formCategory,
          tags: formTags,
        }),
      });

      const json = await res.json();
      if (json.success) {
        const { title, excerpt, readTime, tags, content } = json.data;
        setFormTitle(title || "");
        setFormExcerpt(excerpt || "");
        setFormReadTime(readTime || "5 min read");
        setFormTags(tags || []);
        setFormContent(content || "");
        setAiGeneratedSuccess(true);
        setFormSuccess("AI Blog generated successfully! Review and edit the fields below.");
      } else {
        setFormError(json.error || "Failed to generate blog using AI.");
      }
    } catch (err) {
      console.error(err);
      setFormError("An error occurred during AI blog generation.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApplyAITags = (tags: string[]) => {
    setFormTags(tags);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!formTitle || !formExcerpt || !formImage || !formAuthor || !formDate || !formReadTime) {
      setFormError("All basic fields marked with * are required.");
      return;
    }

    // Format date to human readable form e.g. "June 15, 2026"
    let formattedHumanDate = formDate;
    try {
      const options: Intl.DateTimeFormatOptions = { year: "numeric", month: "long", day: "numeric" };
      formattedHumanDate = new Date(formDate).toLocaleDateString("en-US", options);
    } catch (e) {
      // Keep date as is
    }

    const payload = {
      title: formTitle,
      excerpt: formExcerpt,
      category: formCategory,
      image: formImage,
      author: formAuthor,
      authorRole: formAuthorRole,
      authorAvatar: formAuthorAvatar,
      date: formattedHumanDate,
      readTime: formReadTime,
      tags: formTags,
      sections: formSections,
      content: formContent,
    };

    try {
      const method = editingBlog ? "PUT" : "POST";
      const endpoint = editingBlog ? `/api/admin/blogs/${editingBlog.id}` : "/api/admin/blogs";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setFormSuccess(editingBlog ? "Blog updated successfully!" : "Blog created successfully!");
        fetchBlogs();
        setTimeout(() => {
          setIsModalOpen(false);
        }, 1200);
      } else {
        setFormError(data.error || "Failed to save blog post.");
      }
    } catch (err) {
      setFormError("Network error occurred.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      const res = await fetch(`/api/admin/blogs/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        fetchBlogs();
        setDeleteTarget(null);
      }
    } catch (err) {
      console.error("Failed to delete blog:", err);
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
            Blogs List
          </h1>
          <p className="text-xs text-white/50">
            Publish and manage curriculum methods, student stories, and academic notes.
          </p>
        </div>
        <button
          onClick={handleOpenCreateModal}
          className="px-5 py-3.5 bg-brand-red hover:bg-brand-red-dark text-white rounded-2xl text-xs uppercase tracking-widest font-black transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-red/10 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Create Blog Post
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 bg-[#151515] border border-white/5 p-4 rounded-2xl shadow-sm">
        {/* Search */}
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search blogs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all font-sans"
          />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-white/30" />
        </div>

        {/* Category filter tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          {["All", ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`
                px-4 py-2 rounded-lg font-sans font-bold text-[10px] uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer
                ${selectedCategory === cat
                  ? "bg-brand-red text-white"
                  : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blogs Table / List */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-red"></div>
        </div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-20 bg-[#151515] border border-white/5 rounded-2xl">
          <p className="text-white/50 text-xs font-sans">No blogs found. Get started by publishing your first article!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="bg-[#151515] border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 flex flex-col justify-between shadow-lg relative group transition-all"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] bg-white/5 overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-w-768px) 100vw, 33vw"
                />
                <span className="absolute top-3 left-3 bg-brand-red text-white font-mono text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md z-10">
                  {blog.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[9px] text-white/40 font-mono font-bold tracking-widest uppercase">
                    <span>{blog.date}</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h3 className="font-heading font-black text-sm uppercase tracking-tight text-white line-clamp-2 leading-snug">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-white/60 line-clamp-3 leading-relaxed font-sans">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Footer buttons */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] text-brand-gold font-mono font-semibold truncate max-w-[120px]">
                    By {blog.author}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenEditModal(blog)}
                      className="p-2 bg-white/5 border border-white/10 rounded-xl text-white/80 hover:text-brand-yellow hover:border-brand-yellow transition-all cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(blog)}
                      className="p-2 bg-white/5 border border-white/10 rounded-xl text-white/80 hover:text-brand-red hover:border-brand-red transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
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
          <div className="relative w-full max-w-3xl h-full bg-[#13161c] border-l border-white/10 shadow-2xl flex flex-col z-10 animate-slide-in">
            {/* Header */}
            <div className="h-[70px] bg-[#171c24] border-b border-white/5 px-6 flex items-center justify-between">
              <span className="font-heading font-black text-xs uppercase tracking-wider text-white">
                {editingBlog ? "Edit Blog Post" : "Create Blog Post"}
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

              {/* Generation Mode Choice */}
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-3">
                <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                  Blog Creation Method *
                </label>
                <div className="flex gap-6 text-xs font-sans">
                  <label className="flex items-center gap-2 cursor-pointer font-bold text-white/80">
                    <input
                      type="radio"
                      name="generationMode"
                      value="manual"
                      checked={generationMode === "manual"}
                      onChange={() => setGenerationMode("manual")}
                      className="text-brand-red focus:ring-brand-red cursor-pointer"
                    />
                    Manual Input
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer font-bold text-white/80">
                    <input
                      type="radio"
                      name="generationMode"
                      value="ai"
                      checked={generationMode === "ai"}
                      onChange={() => setGenerationMode("ai")}
                      className="text-brand-red focus:ring-brand-red cursor-pointer"
                    />
                    AI Generated (Gemini)
                  </label>
                </div>
              </div>

              {generationMode === "ai" ? (
                <>
                  {/* AI Generator Inputs Panel */}
                  <div className="space-y-4 p-5 bg-white/5 border border-white/10 rounded-2xl">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                        AI Generator Prompt *
                      </label>
                      <textarea
                        rows={4}
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="Describe the blog post topic (e.g., 'A guide on transition checklists for parents boarding their children at school')..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                          Category *
                        </label>
                        <select
                          value={formCategory}
                          onChange={(e) => setFormCategory(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans cursor-pointer"
                        >
                          {categories.map((cat) => (
                            <option key={cat} value={cat} className="bg-[#171c24] text-white">
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Tags cloud */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                          Tags
                        </label>
                        <div className="flex flex-wrap gap-2 p-3 bg-white/5 border border-white/10 rounded-xl">
                          {formTags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/10 rounded-lg text-xs font-bold text-white"
                            >
                              {tag}
                              <button
                                type="button"
                                onClick={() => handleRemoveTag(tag)}
                                className="text-white/40 hover:text-brand-red transition-colors font-black cursor-pointer"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                          <div className="flex gap-2 items-center ml-2">
                            <input
                              type="text"
                              placeholder="Add tag"
                              value={newTagInput}
                              onChange={(e) => setNewTagInput(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  handleAddTag();
                                }
                              }}
                              className="bg-transparent border-b border-white/20 px-1 py-0.5 text-xs text-white focus:outline-none focus:border-brand-red transition-all max-w-[100px]"
                            />
                            <button
                              type="button"
                              onClick={handleAddTag}
                              className="text-xs font-bold text-brand-yellow hover:text-white transition-colors cursor-pointer"
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Image Upload */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                        Cover Image URL / Upload *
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
                          <Image src={formImage} alt="Cover Preview" fill className="object-cover" />
                        </div>
                      )}
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={handleGenerateAI}
                        disabled={isGenerating}
                        className="px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-dark text-white text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-md disabled:opacity-50 transition-all cursor-pointer"
                      >
                        {isGenerating ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Generating blog content...
                          </>
                        ) : (
                          "Generate Blog"
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Generated Fields Panel */}
                  {aiGeneratedSuccess && (
                    <div className="space-y-6 pt-6 border-t border-white/10 animate-fade-in">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                          Generated Blog Title *
                        </label>
                        <input
                          type="text"
                          required
                          value={formTitle}
                          onChange={(e) => setFormTitle(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                          Generated Excerpt / Short Description *
                        </label>
                        <textarea
                          required
                          rows={2}
                          value={formExcerpt}
                          onChange={(e) => setFormExcerpt(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                            Generated Read Time *
                          </label>
                          <input
                            type="text"
                            required
                            value={formReadTime}
                            onChange={(e) => setFormReadTime(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                            Publish Date *
                          </label>
                          <input
                            type="date"
                            required
                            value={formDate}
                            onChange={(e) => setFormDate(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans cursor-pointer"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                            Author Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formAuthor}
                            onChange={(e) => setFormAuthor(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                            Author Role
                          </label>
                          <input
                            type="text"
                            value={formAuthorRole}
                            onChange={(e) => setFormAuthorRole(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                            Author Avatar URL
                          </label>
                          <input
                            type="text"
                            value={formAuthorAvatar}
                            onChange={(e) => setFormAuthorAvatar(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                          />
                        </div>
                      </div>

                      {/* Content editor block for AI content review */}
                      <div className="space-y-1.5 pt-4 border-t border-white/5">
                        <div className="flex justify-between items-center pl-1">
                          <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block">
                            Generated Content Editor (HTML Layout)
                          </label>
                          <span className="text-[9px] text-white/30 font-bold uppercase tracking-wider italic">
                            Verify or modify the generated HTML layout
                          </span>
                        </div>
                        <textarea
                          rows={12}
                          value={formContent}
                          onChange={(e) => setFormContent(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                        />
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {/* MANUAL FIELDS */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                        Blog Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        placeholder="Understanding BMIT Brain Mapping"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                        Category *
                      </label>
                      <select
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans cursor-pointer"
                      >
                        {categories.map((cat) => (
                          <option key={cat} value={cat} className="bg-[#171c24] text-white">
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Excerpt */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                      Excerpt / Short Description *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={formExcerpt}
                      onChange={(e) => setFormExcerpt(e.target.value)}
                      placeholder="Enter a brief, eye-catching summary of this article..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                    />
                  </div>

                  {/* Image Upload */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                      Cover Image URL / Upload *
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
                        <Image src={formImage} alt="Cover Preview" fill className="object-cover" />
                      </div>
                    )}
                  </div>

                  {/* Basic Fields Row 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                        Author Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formAuthor}
                        onChange={(e) => setFormAuthor(e.target.value)}
                        placeholder="Dr. J. Arawindhan"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                        Author Role
                      </label>
                      <input
                        type="text"
                        value={formAuthorRole}
                        onChange={(e) => setFormAuthorRole(e.target.value)}
                        placeholder="Founder & Chief Mentor"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                        Publish Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formDate}
                        onChange={(e) => setFormDate(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                        Read Time *
                      </label>
                      <input
                        type="text"
                        required
                        value={formReadTime}
                        onChange={(e) => setFormReadTime(e.target.value)}
                        placeholder="5 min read"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                        Author Avatar URL
                      </label>
                      <input
                        type="text"
                        value={formAuthorAvatar}
                        onChange={(e) => setFormAuthorAvatar(e.target.value)}
                        placeholder="https://images.unsplash.com/photo-..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                      />
                    </div>
                  </div>

                  {/* Dynamic Repeatable Tags */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1 block">
                      Repeatable Tags Cloud
                    </label>
                    <div className="flex flex-wrap gap-2 p-3 bg-white/5 border border-white/10 rounded-xl">
                      {formTags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/10 rounded-lg text-xs font-bold text-white"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => handleRemoveTag(tag)}
                            className="text-white/40 hover:text-brand-red transition-colors font-black cursor-pointer"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <div className="flex gap-2 items-center ml-2">
                        <input
                          type="text"
                          placeholder="Add tag"
                          value={newTagInput}
                          onChange={(e) => setNewTagInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleAddTag();
                            }
                          }}
                          className="bg-transparent border-b border-white/20 px-1 py-0.5 text-xs text-white focus:outline-none focus:border-brand-red transition-all max-w-[100px]"
                        />
                        <button
                          type="button"
                          onClick={handleAddTag}
                          className="text-xs font-bold text-brand-yellow hover:text-white transition-colors cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Blog Content Editor Box (HTML/Copy-Paste Copy editor) */}
                  <div className="space-y-1.5 pt-4 border-t border-white/5">
                    <div className="flex justify-between items-center pl-1">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest block">
                        Copy-Paste / Custom HTML Content Editor
                      </label>
                      <span className="text-[9px] text-white/30 font-bold uppercase tracking-wider italic">
                        Accepts paragraphs, HTML tags, or styled text
                      </span>
                    </div>
                    <textarea
                      rows={8}
                      value={formContent}
                      onChange={(e) => setFormContent(e.target.value)}
                      placeholder="Paste your blog content here. You can use standard paragraphs or HTML tags (e.g., <p>, <h3>, <strong>) to style it."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                    />
                  </div>

                  {/* Dynamic Repeatable Sections Block */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2">
                      <label className="text-[10px] font-bold text-white/50 uppercase tracking-widest pl-1">
                        Article Sections Content Layout
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => addSection("heading")}
                          className="px-2.5 py-1.5 bg-white/5 border border-white/10 hover:border-brand-red rounded-lg text-[9px] uppercase tracking-wider font-black text-white hover:text-brand-red transition-all cursor-pointer"
                        >
                          + Heading
                        </button>
                        <button
                          type="button"
                          onClick={() => addSection("paragraph")}
                          className="px-2.5 py-1.5 bg-white/5 border border-white/10 hover:border-brand-red rounded-lg text-[9px] uppercase tracking-wider font-black text-white hover:text-brand-red transition-all cursor-pointer"
                        >
                          + Paragraph
                        </button>
                        <button
                          type="button"
                          onClick={() => addSection("quote")}
                          className="px-2.5 py-1.5 bg-white/5 border border-white/10 hover:border-brand-red rounded-lg text-[9px] uppercase tracking-wider font-black text-white hover:text-brand-red transition-all cursor-pointer"
                        >
                          + Blockquote
                        </button>
                        <button
                          type="button"
                          onClick={() => addSection("list")}
                          className="px-2.5 py-1.5 bg-white/5 border border-white/10 hover:border-brand-red rounded-lg text-[9px] uppercase tracking-wider font-black text-white hover:text-brand-red transition-all cursor-pointer"
                        >
                          + Bullet List
                        </button>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {formSections.map((section, secIdx) => (
                        <div
                          key={secIdx}
                          className="p-4 bg-white/5 border border-white/5 rounded-2xl relative space-y-3"
                        >
                          {/* Close button */}
                          <button
                            type="button"
                            onClick={() => removeSection(secIdx)}
                            className="absolute top-4 right-4 p-1 hover:bg-brand-red/10 text-white/30 hover:text-brand-red rounded-lg transition-colors cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>

                          <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest pl-1">
                            {section.type === "heading" && "Heading Section"}
                            {section.type === "paragraph" && "Paragraph Section"}
                            {section.type === "quote" && "Blockquote Section"}
                            {section.type === "list" && "Bullet Points List"}
                          </div>

                          {section.type !== "list" ? (
                            <textarea
                              rows={section.type === "paragraph" ? 4 : 2}
                              value={section.text || ""}
                              onChange={(e) => updateSectionText(secIdx, e.target.value)}
                              placeholder={
                                section.type === "heading"
                                  ? "Enter sub-heading text..."
                                  : section.type === "quote"
                                  ? "Enter blockquote content..."
                                  : "Enter paragraph content..."
                              }
                              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                            />
                          ) : (
                            <div className="space-y-3">
                              <input
                                type="text"
                                value={section.text || ""}
                                onChange={(e) => updateSectionText(secIdx, e.target.value)}
                                placeholder="List Header/Intro (optional)"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans mb-1"
                              />
                              <div className="space-y-2 pl-4 border-l border-white/10">
                                {section.items && section.items.map((item, itemIdx) => (
                                  <div key={itemIdx} className="flex gap-2 items-center">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow flex-shrink-0" />
                                    <input
                                      type="text"
                                      value={item}
                                      onChange={(e) => updateBulletItemText(secIdx, itemIdx, e.target.value)}
                                      placeholder="List bullet details..."
                                      className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-red transition-all font-sans"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => removeBulletItem(secIdx, itemIdx)}
                                      className="text-white/40 hover:text-brand-red transition-colors cursor-pointer"
                                    >
                                      <MinusCircle className="w-4 h-4" />
                                    </button>
                                  </div>
                                ))}
                                <button
                                  type="button"
                                  onClick={() => addBulletItem(secIdx)}
                                  className="text-xs font-bold text-brand-yellow hover:text-white flex items-center gap-1 transition-colors mt-2 cursor-pointer"
                                >
                                  <PlusCircle className="w-3.5 h-3.5" />
                                  Add Bullet Point
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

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
                  Save Post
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
                Are you sure you want to delete the blog post <strong className="text-white/80">"{deleteTarget.title}"</strong>? This action is permanent.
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
