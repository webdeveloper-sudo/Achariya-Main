"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowLeft, Search } from "lucide-react";

interface BlogSection {
  type: string;
  text?: string;
  items?: string[];
}

interface BlogPost {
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
  commentsCount: number;
  archiveMonth: string;
  tags: string[];
  sections: BlogSection[];
  content?: string;
}

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAllBlogs() {
      try {
        const res = await fetch("/api/blogs");
        const json = await res.json();
        if (json.success) {
          setPosts(json.data);
        }
      } catch (error) {
        console.error("Failed to load blogs for detail page:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchAllBlogs();
  }, []);

  // 1. Find Current Post
  const currentIdx = useMemo(() => {
    return posts.findIndex((p) => p.slug === slug);
  }, [posts, slug]);

  const post = useMemo(() => {
    return currentIdx !== -1 ? posts[currentIdx] : null;
  }, [posts, currentIdx]);

  // 2. Navigation Posts (Previous and Next with wrapping index logic)
  const prevPost = useMemo(() => {
    if (currentIdx === -1 || posts.length === 0) return null;
    const prevIndex = currentIdx === 0 ? posts.length - 1 : currentIdx - 1;
    return posts[prevIndex];
  }, [posts, currentIdx]);

  const nextPost = useMemo(() => {
    if (currentIdx === -1 || posts.length === 0) return null;
    const nextIndex = currentIdx === posts.length - 1 ? 0 : currentIdx + 1;
    return posts[nextIndex];
  }, [posts, currentIdx]);

  // 3. Aggregated Categories count
  const categoryCounts = useMemo(() => {
    const countsMap: { [key: string]: number } = {};
    posts.forEach((p) => {
      countsMap[p.category] = (countsMap[p.category] || 0) + 1;
    });
    return Object.entries(countsMap).map(([name, count]) => ({ name, count }));
  }, [posts]);

  // 4. Aggregated Archives count
  const archiveCounts = useMemo(() => {
    const countsMap: { [key: string]: number } = {};
    posts.forEach((p) => {
      const month = p.archiveMonth || "Archived";
      countsMap[month] = (countsMap[month] || 0) + 1;
    });
    return Object.entries(countsMap).map(([month, count]) => ({ month, count }));
  }, [posts]);

  // 5. Recent Posts list (limit to 3)
  const recentPosts = useMemo(() => {
    return posts.slice(0, 3);
  }, [posts]);

  // 6. Distinct Tags Cloud
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    posts.forEach((p) => {
      if (p.tags && Array.isArray(p.tags)) {
        p.tags.forEach((t) => tagsSet.add(t));
      }
    });
    return Array.from(tagsSet);
  }, [posts]);

  if (loading) {
    return (
      <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 py-24 text-center">
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-red"></div>
        </div>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 py-24 text-center">
        <div className="max-w-md mx-auto space-y-6 px-6">
          <h2 className="text-3xl font-heading font-black text-brand-dark dark:text-white uppercase tracking-wide">
            Article Not Found
          </h2>
          <p className="text-sm font-sans text-brand-dark/60 dark:text-brand-light/60">
            The article you are looking for might have been moved or deleted.
          </p>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-red text-white text-xs uppercase font-sans font-black tracking-widest rounded-xl hover:bg-brand-red-dark transition-all duration-200 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blogs
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-[#0c0c0c] font-sans pb-24">
      {/* ── Custom Top Hero Banner matching the green/dark green theme but in Achariya branding colors ── */}
      <section className="w-full bg-[#1b222c] dark:bg-[#0f141a] text-white py-16 md:py-24 text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-red/5 to-transparent z-0 pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          {/* Centered Category Capsule */}
          <div className="inline-block px-4 py-1 text-[10px] font-sans font-black uppercase tracking-widest text-brand-yellow border border-brand-yellow/30 bg-brand-yellow/5 rounded-full">
            {post.category}
          </div>

          {/* Centered Blog Title */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-black uppercase tracking-tight leading-tight text-white drop-shadow-md">
            {post.title}
          </h1>

          {/* Metadata Sub-Bar */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[10px] md:text-xs font-mono font-bold uppercase tracking-widest text-white/60">
            <span className="flex items-center gap-1.5">
              BY {post.author?.toUpperCase()}
            </span>
            {post.readTime && (
              <>
                <span className="text-white/20">|</span>
                <span className="flex items-center gap-1.5">
                  {post.readTime}
                </span>
              </>
            )}
            <span className="text-white/20">|</span>
            <span className="flex items-center gap-1.5">
              {post.commentsCount || 0} Comments
            </span>
          </div>
        </div>
      </section>

      {/* ── Breadcrumbs bar ── */}
      <div className="w-full bg-white dark:bg-[#111] border-b border-brand-dark/5 dark:border-white/5 py-3">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-2 text-[11px] font-sans font-bold uppercase tracking-wider text-brand-dark/50 dark:text-brand-light/50">
          <Link href="/" className="hover:text-brand-red dark:hover:text-brand-yellow">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-brand-dark/30 dark:text-white/20" />
          <Link href="/blogs" className="hover:text-brand-red dark:hover:text-brand-yellow">Blogs</Link>
          <ChevronRight className="w-3.5 h-3.5 text-brand-dark/30 dark:text-white/20" />
          <span className="text-brand-red dark:text-brand-yellow truncate max-w-xs">{post.title}</span>
        </div>
      </div>

      {/* ── Main Layout Grid ── */}
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* ── LEFT COLUMN: Article Details ── */}
          <div className="lg:col-span-8 space-y-8">
            <article className="bg-white dark:bg-[#1a1a1a] rounded-2xl border border-brand-dark/5 dark:border-white/5 shadow-sm overflow-hidden p-6 md:p-10 space-y-6">
              
              {/* Featured Image */}
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden shadow-sm">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-w-1024px) 100vw, 66vw"
                />
              </div>

              {/* Text Editor Content */}
              {post.content && (
                <div 
                  className="prose dark:prose-invert max-w-none text-brand-dark/70 dark:text-brand-light/75 font-sans leading-relaxed text-[15px] md:text-base prose-headings:font-heading prose-headings:uppercase prose-headings:tracking-tight prose-headings:text-brand-dark dark:prose-headings:text-white prose-strong:text-brand-dark dark:prose-strong:text-white mb-6"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              )}

              {/* Dynamic Sections rendering */}
              {post.sections && post.sections.length > 0 && (
                <div className="space-y-6 leading-relaxed text-brand-dark/80 dark:text-brand-light/90 pt-4">
                  {post.sections.map((section, idx) => {
                    if (section.type === "heading") {
                      return (
                        <h2
                          key={idx}
                          className="text-xl md:text-2xl font-heading font-black text-brand-dark dark:text-white uppercase tracking-tight leading-snug pt-6 pb-2"
                        >
                          {section.text}
                        </h2>
                      );
                    }

                    if (section.type === "paragraph") {
                      return (
                        <p
                          key={idx}
                          className="font-sans text-[15px] md:text-base text-brand-dark/70 dark:text-brand-light/75 font-medium leading-relaxed"
                        >
                          {section.text}
                        </p>
                      );
                    }

                    if (section.type === "quote") {
                      return (
                        <blockquote
                          key={idx}
                          className="my-8 p-8 bg-brand-light/40 dark:bg-white/5 border-l-4 border-brand-red dark:border-brand-yellow rounded-r-2xl shadow-sm text-center md:text-left relative overflow-hidden"
                        >
                          <span className="absolute -left-2 -top-6 text-9xl font-serif text-brand-red/5 dark:text-white/5 select-none pointer-events-none">“</span>
                          <p className="font-sans italic font-bold text-brand-dark dark:text-brand-light text-base md:text-lg leading-relaxed mb-3 relative z-10">
                            "{section.text}"
                          </p>
                          <cite className="font-mono text-xs font-black text-brand-red dark:text-brand-yellow uppercase tracking-wider block">
                            BY {post.author?.toUpperCase()} | {post.authorRole?.toUpperCase() || "CONTRIBUTOR"}
                          </cite>
                        </blockquote>
                      );
                    }

                    if (section.type === "list" && section.items) {
                      return (
                        <ul key={idx} className="space-y-3 pl-2 py-2 mb-6">
                          {section.items.map((item, itemIdx) => (
                            <li key={itemIdx} className="flex items-start gap-3">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-red dark:bg-brand-yellow flex-shrink-0 mt-2.5" />
                              <span className="font-sans text-[15px] md:text-base text-brand-dark/70 dark:text-brand-light/75 font-medium leading-relaxed">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      );
                    }

                    return null;
                  })}
                </div>
              )}

              {/* Tags Row */}
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-6 pb-6 border-t border-brand-dark/5 dark:border-white/5 text-xs font-sans font-bold">
                  <span className="text-brand-dark/50 dark:text-brand-light/50 uppercase tracking-wider">TAGS:</span>
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-brand-dark/5 dark:bg-white/5 hover:bg-brand-red/10 dark:hover:bg-brand-yellow/10 text-brand-dark/70 dark:text-white/70 hover:text-brand-red dark:hover:text-brand-yellow border border-brand-dark/10 dark:border-white/10 rounded-md cursor-pointer transition-colors duration-150"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>

            {/* Navigation Posts (Previous and Next) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevPost && (
                <Link
                  href={`/blogs/${prevPost.slug}`}
                  className="group flex flex-col p-5 border border-brand-dark/10 dark:border-white/10 rounded-xl hover:border-brand-red dark:hover:border-brand-yellow transition-all duration-200 bg-white dark:bg-[#1a1a1a] shadow-sm hover:shadow-md cursor-pointer"
                >
                  <span className="text-[10px] font-sans font-black text-brand-dark/40 dark:text-white/40 uppercase tracking-widest mb-1 group-hover:text-brand-red dark:group-hover:text-brand-yellow transition-colors">
                    &lt; PREVIOUS POST
                  </span>
                  <span className="font-heading font-black text-xs md:text-sm uppercase tracking-tight text-brand-dark dark:text-white group-hover:text-brand-red dark:group-hover:text-brand-yellow transition-colors leading-snug line-clamp-2">
                    {prevPost.title}
                  </span>
                </Link>
              )}
              {nextPost && (
                <Link
                  href={`/blogs/${nextPost.slug}`}
                  className="group flex flex-col p-5 border border-brand-dark/10 dark:border-white/10 rounded-xl hover:border-brand-red dark:hover:border-brand-yellow transition-all duration-200 bg-white dark:bg-[#1a1a1a] shadow-sm hover:shadow-md text-right cursor-pointer"
                >
                  <span className="text-[10px] font-sans font-black text-brand-dark/40 dark:text-white/40 uppercase tracking-widest mb-1 group-hover:text-brand-red dark:group-hover:text-brand-yellow transition-colors justify-end flex items-center">
                    NEXT POST &gt;
                  </span>
                  <span className="font-heading font-black text-xs md:text-sm uppercase tracking-tight text-brand-dark dark:text-white group-hover:text-brand-red dark:group-hover:text-brand-yellow transition-colors leading-snug line-clamp-2">
                    {nextPost.title}
                  </span>
                </Link>
              )}
            </div>
          </div>

          {/* ── RIGHT COLUMN: Sidebar ── */}
          <aside className="lg:col-span-4 space-y-10">
            
            {/* Search Widget */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-white dark:bg-[#1a1a1a] border border-brand-dark/10 dark:border-white/10 rounded-xl pl-4 pr-10 py-2.5 text-sm focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow font-sans text-brand-dark dark:text-white transition-all shadow-sm"
              />
              <Search className="absolute right-3.5 top-3 w-4 h-4 text-brand-dark/40 dark:text-white/40" />
            </div>

            {/* Categories Widget */}
            <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl border border-brand-dark/5 dark:border-white/5 shadow-sm p-6 space-y-4">
              <h4 className="font-heading font-black text-brand-dark dark:text-white text-xs uppercase tracking-wider pb-3 border-b border-brand-dark/5 dark:border-white/5">
                Categories
              </h4>
              <div className="space-y-3 font-sans text-xs">
                {categoryCounts.map(({ name, count }) => (
                  <div
                    key={name}
                    className="flex justify-between items-center text-brand-dark/75 dark:text-brand-light/75 hover:text-brand-red dark:hover:text-brand-yellow transition-colors cursor-pointer group font-bold"
                  >
                    <span>{name}</span>
                    <span className="w-5 h-5 rounded-full bg-brand-dark/5 dark:bg-white/5 text-brand-dark/50 dark:text-white/40 text-[9px] font-mono font-bold flex items-center justify-center border border-brand-dark/10 group-hover:border-brand-red dark:group-hover:border-brand-yellow transition-all">
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Archives Widget */}
            <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl border border-brand-dark/5 dark:border-white/5 shadow-sm p-6 space-y-4">
              <h4 className="font-heading font-black text-brand-dark dark:text-white text-xs uppercase tracking-wider pb-3 border-b border-brand-dark/5 dark:border-white/5">
                Archives
              </h4>
              <div className="space-y-3 font-sans text-xs">
                {archiveCounts.map(({ month, count }) => (
                  <div
                    key={month}
                    className="flex justify-between items-center text-brand-dark/75 dark:text-brand-light/75 hover:text-brand-red dark:hover:text-brand-yellow transition-colors cursor-pointer group font-bold"
                  >
                    <span>{month}</span>
                    <span className="w-5 h-5 rounded-full bg-brand-dark/5 dark:bg-white/5 text-brand-dark/50 dark:text-white/40 text-[9px] font-mono font-bold flex items-center justify-center border border-brand-dark/10 group-hover:border-brand-red dark:group-hover:border-brand-yellow transition-all">
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Posts Widget */}
            <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl border border-brand-dark/5 dark:border-white/5 shadow-sm p-6 space-y-4">
              <h4 className="font-heading font-black text-brand-dark dark:text-white text-xs uppercase tracking-wider pb-3 border-b border-brand-dark/5 dark:border-white/5">
                Recent Posts
              </h4>
              <div className="space-y-4">
                {recentPosts.map((rPost) => (
                  <Link
                    key={rPost.id}
                    href={`/blogs/${rPost.slug}`}
                    className="flex gap-4 group cursor-pointer"
                  >
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-brand-dark/10">
                      <Image
                        src={rPost.image}
                        alt={rPost.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="space-y-1 justify-center flex flex-col">
                      <h5 className="font-heading font-black text-brand-dark dark:text-white text-[11px] uppercase tracking-tight group-hover:text-brand-red dark:group-hover:text-brand-yellow transition-colors leading-tight line-clamp-2">
                        {rPost.title}
                      </h5>
                      <span className="font-mono text-[9px] text-brand-dark/45 dark:text-white/40 uppercase tracking-widest block mt-0.5">
                        {rPost.date}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Gallery Widget */}
            <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl border border-brand-dark/5 dark:border-white/5 shadow-sm p-6 space-y-4">
              <h4 className="font-heading font-black text-brand-dark dark:text-white text-xs uppercase tracking-wider pb-3 border-b border-brand-dark/5 dark:border-white/5">
                Gallery
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {posts.slice(0, 9).map((gPost) => (
                  <Link
                    key={gPost.id}
                    href={`/blogs/${gPost.slug}`}
                    className="relative aspect-square rounded-lg overflow-hidden border border-brand-dark/10 dark:border-white/10 hover:border-brand-red dark:hover:border-brand-yellow transition-all group"
                  >
                    <Image
                      src={gPost.image}
                      alt={gPost.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* Tags Cloud Widget */}
            {allTags.length > 0 && (
              <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl border border-brand-dark/5 dark:border-white/5 shadow-sm p-6 space-y-4">
                <h4 className="font-heading font-black text-brand-dark dark:text-white text-xs uppercase tracking-wider pb-3 border-b border-brand-dark/5 dark:border-white/5">
                  Tags
                </h4>
                <div className="flex flex-wrap gap-2">
                  {allTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-white dark:bg-[#1b1b1b] text-brand-dark/65 dark:text-brand-light/75 text-[10px] font-sans font-bold uppercase tracking-wider border border-brand-dark/10 dark:border-white/10 rounded-md hover:border-brand-red dark:hover:border-brand-yellow hover:text-brand-red dark:hover:text-brand-yellow cursor-pointer transition-colors duration-150"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </aside>

        </div>
      </div>
    </main>
  );
}

// ChevronRight helper component inline
function ChevronRight({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2.5}
      stroke="currentColor"
      className={className}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );
}
