"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import AdmissionForm from "@/components/home/AdmissionForm";
import Heading from "@/components/ui/Heading";
import { 
  BookOpen, 
  HelpCircle, 
  List, 
  ArrowRight, 
  ChevronRight, 
  ArrowLeft,
  Calendar
} from "lucide-react";

interface SiblingTopic {
  id: number;
  title: string;
  slug: string;
}

interface Topic {
  id: number;
  title: string;
  slug: string;
  content: string;
  createdAt: string;
  subject: {
    name: string;
    slug: string;
  };
}

export default function ConceptTopicDetailsPage() {
  const params = useParams();
  const subjectSlug = (params?.subject as string) || "maths";
  const topicSlug = (params?.topicSlug as string) || "";

  const [topic, setTopic] = useState<Topic | null>(null);
  const [siblings, setSiblings] = useState<SiblingTopic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTopicData() {
      try {
        setLoading(true);
        const res = await fetch(`/api/concepts/${subjectSlug}/${topicSlug}`);
        const json = await res.json();
        if (json.success && json.data) {
          setTopic(json.data.topic);
          setSiblings(json.data.relatedTopics || []);
        }
      } catch (err) {
        console.error("Failed to load topic details:", err);
      } finally {
        setLoading(false);
      }
    }
    if (topicSlug) {
      loadTopicData();
    }
  }, [subjectSlug, topicSlug]);

  // Dynamically extract H2 headers from content to construct Table of Contents
  const { headings, processedHtml } = useMemo(() => {
    if (!topic || !topic.content) return { headings: [], processedHtml: "" };

    const rawContent = topic.content;
    const headingsList: { text: string; id: string }[] = [];
    
    // Scan for H2 headers
    // Handles h2 with any spacing or tags inside
    const h2Regex = /<h2[^>]*>(.*?)<\/h2>/gi;
    let match;
    let tempContent = rawContent;

    while ((match = h2Regex.exec(rawContent)) !== null) {
      const text = match[1].replace(/<[^>]*>/g, "").trim(); // Strip HTML tags
      if (text) {
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
        headingsList.push({ text, id });
      }
    }

    // Insert IDs to matches in HTML content to make anchor jumps work
    headingsList.forEach((h) => {
      // Find matching H2 text and append ID
      const targetRegex = new RegExp(`(<h2[^>]*>)${escapeRegExp(h.text)}(</h2>)`, "i");
      tempContent = tempContent.replace(targetRegex, `$1<span id="${h.id}" class="scroll-mt-28 inline-block w-full">${h.text}</span>$2`);
    });

    return { headings: headingsList, processedHtml: tempContent };
  }, [topic]);

  function escapeRegExp(string: string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  if (loading) {
    return (
      <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
        <BannerAndBreadCrumb title="Learning Topic" />
        <div className="flex justify-center items-center py-32">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-brand-red"></div>
        </div>
      </main>
    );
  }

  if (!topic) {
    return (
      <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
        <BannerAndBreadCrumb title="Topic Not Found" />
        <div className="container mx-auto px-6 py-20 text-center space-y-4">
          <HelpCircle className="w-16 h-16 text-brand-red mx-auto" />
          <h2 className="text-2xl font-heading font-black text-brand-dark dark:text-white uppercase">
            Topic Not Found
          </h2>
          <p className="text-sm font-sans text-brand-dark/60 dark:text-brand-light/60 max-w-md mx-auto">
            The study material topic you are looking for does not exist or has been removed.
          </p>
          <Link
            href={`/study-materials/concepts/${subjectSlug}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
          >
            Back to Category
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 font-sans pb-24">
      {/* Header and Breadcrumbs */}
      <BannerAndBreadCrumb title={topic.subject.name} />

      <section className="container mx-auto px-6 py-16 ">
        {/* Navigation Back */}
        <div className="mb-8">
          <Link
            href={`/study-materials/concepts/${topic.subject.slug}`}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-magenta hover:text-brand-red transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to {topic.subject.name} Syllabus
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
          {/* ── Left Column: Topic Article Content ────────────────────── */}
          <div className="lg:col-span-8 min-w-0 space-y-8 bg-white dark:bg-[#151515] p-6 md:p-10 rounded-3xl border border-brand-dark/5 dark:border-white/5 shadow-md break-words">
            
            {/* Title & Metadata */}
            <div className="space-y-4 border-b border-brand-dark/5 dark:border-white/5 pb-6">
              <h1 className="text-2xl md:text-4xl font-heading font-black text-brand-dark dark:text-white uppercase tracking-tight leading-tight">
                {topic.title}
              </h1>
              <div className="flex items-center gap-3 text-xs text-brand-dark/40 dark:text-white/40 font-mono">
                <Calendar className="w-4 h-4" />
                <span>
                  POSTED ON:{" "}
                  {new Date(topic.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>

            {/* Table of Contents (renders only if there are H2 sections) */}
            {headings.length > 0 && (
              <div className="bg-brand-light/40 dark:bg-white/2 border border-brand-dark/5 dark:border-white/5 rounded-2xl p-6 space-y-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-brand-dark/80 dark:text-white/70 flex items-center gap-2">
                  <List className="w-4 h-4 text-brand-red" />
                  Table of Contents
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-brand-magenta dark:text-brand-yellow">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="hover:underline flex items-center gap-1 group">
                        <ChevronRight className="w-3.5 h-3.5 flex-shrink-0 opacity-40 group-hover:opacity-100 transition-opacity" />
                        <span className="truncate">{h.text}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Promotional Hero Banner widget */}
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-brand-red to-brand-magenta p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg border border-white/10">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-[9px] font-black uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded-full">
                  Achariya admissions 2026-27
                </span>
                <h4 className="text-base font-heading font-black uppercase tracking-wide">
                  Achieve Academic Excellence
                </h4>
                <p className="text-[11px] opacity-75 max-w-md leading-relaxed font-medium">
                  Enroll your child at our state-of-the-art campuses. Expert faculty, advanced digital labs, and holistic MI-based coaching.
                </p>
              </div>
              <a
                href="#admissions-form"
                className="px-4 py-2.5 bg-white text-brand-red font-sans font-bold text-[10px] uppercase tracking-wider rounded-xl hover:bg-brand-light transition-all flex-shrink-0 cursor-pointer shadow-md"
              >
                Inquire Now
              </a>
            </div>

            {/* Structured Rich Body HTML content */}
            <article 
              className="prose prose-sm md:prose-base dark:prose-invert max-w-none text-brand-dark/85 dark:text-brand-light/90 leading-relaxed font-sans space-y-6 break-words overflow-hidden
                prose-headings:font-heading prose-headings:uppercase prose-headings:font-black prose-headings:tracking-tight
                prose-h2:text-xl prose-h2:md:text-2xl prose-h2:text-brand-dark prose-h2:dark:text-white prose-h2:border-b prose-h2:border-brand-dark/5 prose-h2:dark:border-white/5 prose-h2:pb-2 prose-h2:mt-10
                prose-p:text-sm prose-p:md:text-base prose-p:leading-relaxed prose-p:font-medium
                prose-ul:list-disc prose-ul:pl-6 prose-ul:space-y-1.5 prose-ul:font-medium
                prose-ol:list-decimal prose-ol:pl-6 prose-ol:space-y-1.5 prose-ol:font-medium
                prose-li:text-sm prose-li:md:text-base
                prose-img:rounded-2xl prose-img:border prose-img:border-brand-dark/10 prose-img:dark:border-white/5 prose-img:shadow-md prose-img:mx-auto prose-img:my-6
                prose-a:text-brand-magenta prose-a:dark:text-brand-yellow prose-a:font-bold prose-a:underline
                prose-table:w-full prose-table:border-collapse prose-table:my-6
                prose-th:bg-brand-dark/5 prose-th:dark:bg-white/5 prose-th:p-3 prose-th:border prose-th:border-brand-dark/10 prose-th:dark:border-white/10 prose-th:text-xs prose-th:font-black prose-th:uppercase prose-th:tracking-wider
                prose-td:p-3 prose-td:border prose-td:border-brand-dark/10 prose-td:dark:border-white/10 prose-td:text-xs prose-td:font-semibold
              "
              dangerouslySetInnerHTML={{ __html: processedHtml }}
            />

          </div>

          {/* ── Right Column: Sidebar (Enquiry Form & Related Topics) ── */}
          <div className="lg:col-span-4 min-w-0 space-y-8 sticky top-24 w-full">
            
            {/* Admissions Enquiry widget in Sidebar */}
            <div id="admissions-form">
              <AdmissionForm 
                defaultRegion={""} 
                sourcePage={`${topic.title} details page`}
              />
            </div>

            {/* Related Topics list */}
            {siblings.length > 0 && (
              <div className="bg-white dark:bg-[#151515] border border-brand-dark/5 dark:border-white/5 rounded-3xl p-6 md:p-8 space-y-6 shadow-md">
                <h3 className="text-xs font-black uppercase tracking-widest text-brand-dark dark:text-white border-b border-brand-dark/5 dark:border-white/5 pb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-brand-magenta" />
                  Related {topic.subject.name} Topics
                </h3>
                <div className="flex flex-col gap-3 font-sans">
                  {siblings.map((sibling) => (
                    <Link
                      key={sibling.id}
                      href={`/study-materials/concepts/${topic.subject.slug}/${sibling.slug}`}
                      className="group p-4 bg-brand-light/30 dark:bg-white/2 hover:bg-brand-magenta/5 dark:hover:bg-brand-yellow/5 border border-brand-dark/5 dark:border-white/5 rounded-2xl hover:border-brand-magenta dark:hover:border-brand-yellow transition-all flex justify-between items-center gap-3 cursor-pointer"
                    >
                      <span className="text-xs font-bold text-brand-dark dark:text-white group-hover:text-brand-magenta dark:group-hover:text-brand-yellow transition-colors leading-snug line-clamp-2">
                        {sibling.title}
                      </span>
                      <ArrowRight className="w-4 h-4 text-brand-dark/30 dark:text-white/30 group-hover:text-brand-magenta dark:group-hover:text-brand-yellow group-hover:translate-x-1 transition-all flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </section>
    </main>
  );
}
