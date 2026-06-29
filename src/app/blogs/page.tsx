"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import { Calendar, User, ArrowRight, BookOpen, Brain, Sparkles } from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
}

const mockPosts: BlogPost[] = [
  {
    id: 1,
    title: "Understanding BMIT Brain Mapping in Modern Schooling",
    excerpt: "Discover how Brain Map profiling helps us recognize and nurture each student's unique inherent abilities.",
    content: "BMIT mapping evaluates brain patterns to understand visual, auditory, and kinesthetic capabilities...",
    category: "Methodology",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    author: "Dr. J. Arawindhan",
    date: "June 15, 2026",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Transitioning to 21st-Century Intelligence Based Classrooms",
    excerpt: "Moving away from rote information loading to dynamic, skill-based curriculum and AI-powered workstations.",
    content: "Our classrooms integrate smart whiteboards and personalized learning concepts designed to engage students...",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1571844307560-f55a50d78a36?q=80&w=800&auto=format&fit=crop",
    author: "Dean Academics",
    date: "May 28, 2026",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "The Montessori Environment: serentity and self-education",
    excerpt: "Explore the philosophy behind our Montessori campuses, designed to encourage kids to self-correct and grow.",
    content: "Montessori classrooms at Achariya are equipped with sensory materials that bring mathematical concepts to life...",
    category: "Montessori",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop",
    author: "Montessori Coordinator",
    date: "May 10, 2026",
    readTime: "3 min read",
  },
  {
    id: 4,
    title: "Cultivating Leadership through Community Service Projects",
    excerpt: "How our children learn empathy, spatial reasoning, and social responsibilities through local service.",
    content: "Participating in active community programs provides kids with a broader view of world affairs...",
    category: "Beyond Academics",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=800&auto=format&fit=crop",
    author: "Activity Lead",
    date: "April 24, 2026",
    readTime: "4 min read",
  },
  {
    id: 5,
    title: "Role of Fine Arts in Nurturing Balanced Brain Hemispheres",
    excerpt: "Why the 5 Arts curriculum is integrated with academic courses to encourage creativity and mastery.",
    content: "Developing musical, artistic, and design skills stimulates right-brain performance...",
    category: "5 Arts",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop",
    author: "Creative Director",
    date: "March 18, 2026",
    readTime: "6 min read",
  },
  {
    id: 6,
    title: "Admissions Checklist: Nurturing Your Child's Next Stage",
    excerpt: "A comprehensive guide for parents preparing their children for secondary education and boarding.",
    content: "Transitioning to boarding or primary schools requires alignment between parents and teachers...",
    category: "Admissions",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800&auto=format&fit=crop",
    author: "Admissions Office",
    date: "February 04, 2026",
    readTime: "3 min read",
  },
];

const categories = ["All", "Methodology", "Technology", "Montessori", "Beyond Academics", "5 Arts", "Admissions"];

export default function BlogsPage() {
  const [selectedCat, setSelectedCat] = useState("All");

  const filteredPosts = selectedCat === "All"
    ? mockPosts
    : mockPosts.filter((post) => post.category === selectedCat);

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="Blogs & Articles" />

      {/* ── Filter Tabs ── */}
      <section className="py-10 container mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-3 border-b border-brand-dark/5 dark:border-white/5 pb-6">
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

        {/* ── Blogs Grid ── */}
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
                    href={`/blogs/${post.id}`}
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
      </section>
    </main>
  );
}
