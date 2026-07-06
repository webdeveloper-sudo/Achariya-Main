"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import { Calendar, User, ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
}

const categories = ["All", "Methodology", "Technology", "Montessori", "Beyond Academics", "5 Arts", "Admissions"];

export default function BlogsPage() {
  const [selectedCat, setSelectedCat] = useState("All");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch("/api/blogs");
        const json = await res.json();
        if (json.success) {
          setPosts(json.data);
        }
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchBlogs();
  }, []);

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCat === "All" || post.category === selectedCat;
    const matchesSearch = searchQuery === "" || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 min-h-[60vh]">
      {/* Banner */}
      <BannerAndBreadCrumb title="Blogs & Articles" />

      {/* ── Filter & Search Container ── */}
      <section className="py-10 container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 border-b border-brand-dark/5 dark:border-white/5 pb-6">
          
          {/* Categories for Large Screens (hidden on mobile, shown as a row on md+) */}
          <div className="hidden md:flex flex-wrap items-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`
                  px-5 py-2 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer
                  ${selectedCat === cat
                    ? "bg-brand-red text-white shadow-md scale-105"
                    : "bg-white dark:bg-[#1a1a1a] text-brand-dark/70 dark:text-white/70 border border-brand-dark/10 dark:border-white/10 hover:border-brand-red dark:hover:border-brand-yellow"
                  }
                `}
              >
                {cat}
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
                placeholder="Search blogs..."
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
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`
                  px-4 py-2 rounded-full font-sans font-bold text-[11px] uppercase tracking-wider transition-all duration-200 cursor-pointer
                  ${selectedCat === cat
                    ? "bg-brand-red text-white shadow-sm"
                    : "bg-white dark:bg-[#1a1a1a] text-brand-dark/70 dark:text-white/70 border border-brand-dark/10 dark:border-white/10"
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* ── Blogs Grid ── */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-red"></div>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-brand-dark/60 dark:text-brand-light/60 font-sans">No blogs found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-white dark:bg-[#1a1a1a] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-brand-dark/5 dark:border-white/5 flex flex-col h-full transition-all duration-300"
              >
                {/* Blog Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                  />
                  <span className="absolute top-4 left-4 z-10 bg-brand-red dark:bg-brand-yellow text-white dark:text-brand-dark font-mono text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm">
                    {post.category}
                  </span>
                </div>

                {/* Blog Content */}
                <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                  <div className="space-y-2">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-brand-dark/40 dark:text-white/40 font-mono text-[10px] uppercase font-bold tracking-wider">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {post.author}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-heading font-black text-brand-dark dark:text-white text-lg uppercase tracking-tight leading-snug group-hover:text-brand-red dark:group-hover:text-brand-yellow transition-colors duration-200 line-clamp-2">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="font-sans text-sm text-brand-dark/60 dark:text-brand-light/60 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-brand-dark/5 dark:border-white/5 flex items-center justify-between">
                    <span className="font-mono text-[10px] text-brand-dark/40 dark:text-white/40 uppercase font-black tracking-widest">
                      {post.readTime}
                    </span>
                    <Link
                      href={`/blogs/${post.slug}`}
                      className="inline-flex items-center gap-1.5 font-sans font-bold text-xs uppercase text-brand-red dark:text-brand-yellow group-hover:translate-x-1 transition-transform duration-200"
                    >
                      Read More
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
