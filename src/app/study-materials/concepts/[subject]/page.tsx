"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import Heading from "@/components/ui/Heading";
import { ArrowRight, BookOpen, HelpCircle } from "lucide-react";

interface Topic {
  id: number;
  title: string;
  slug: string;
}

interface Subject {
  id: number;
  name: string;
  slug: string;
  description: string;
  topics: Topic[];
}

export default function ConceptSubjectPage() {
  const params = useParams();
  const subjectSlug = (params?.subject as string) || "maths";

  const [subject, setSubject] = useState<Subject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSubjectData() {
      try {
        setLoading(true);
        const res = await fetch(`/api/concepts/${subjectSlug}`);
        const json = await res.json();
        if (json.success && json.data) {
          setSubject(json.data);
        }
      } catch (err) {
        console.error("Failed to load subject details:", err);
      } finally {
        setLoading(false);
      }
    }
    loadSubjectData();
  }, [subjectSlug]);

  if (loading) {
    return (
      <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
        <BannerAndBreadCrumb title="Learning Concepts" />
        <div className="flex justify-center items-center py-32">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-brand-red"></div>
        </div>
      </main>
    );
  }

  if (!subject) {
    return (
      <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
        <BannerAndBreadCrumb title="Subject Not Found" />
        <div className="container mx-auto px-6 py-20 text-center space-y-4">
          <HelpCircle className="w-16 h-16 text-brand-red mx-auto" />
          <h2 className="text-2xl font-heading font-black text-brand-dark dark:text-white uppercase">
            Subject Not Found
          </h2>
          <p className="text-sm font-sans text-brand-dark/60 dark:text-brand-light/60 max-w-md mx-auto">
            The subject category you are looking for does not exist or has been removed. Please explore our other materials.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
          >
            Go back Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 font-sans pb-24">
      {/* Dynamic Header Banner and Breadcrumb */}
      <BannerAndBreadCrumb title={`${subject.name} Concepts`} />

      <section className="container mx-auto px-6 py-16 space-y-12">
        {/* Intro Section */}
        <div className="space-y-6">
          <Heading
            smallTag="study resource guides"
            title={`Comprehensive ${subject.name} Learning Concepts`}
            align="center"
            tagColor="text-brand-black"
            titleColor="text-brand-red"
          />
          <p className="text-brand-dark/75 dark:text-brand-light/75 text-center text-base md:text-lg leading-relaxed max-w-6xl mx-auto whitespace-pre-line font-medium">
            {subject.description}
          </p>
          <div className="border-t text-center border-brand-dark/10 dark:border-white/10 pt-6">
            <p className="text-sm  text-brand-dark/70 dark:text-brand-light/50">
              Below we have given our comprehensive resources for {subject.name.toLowerCase()} topics. Check those, and happy learning!
            </p>
          </div>
        </div>

        {/* Dynamic Topic tags grid/list */}
        <div className="space-y-6">
          <h3 className="text-xs text-brand-dark/50 dark:text-brand-light/50 font-black uppercase tracking-widest flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-brand-red" />
            Available concept topics ({subject.topics.length})
          </h3>

          {subject.topics.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-[#1a1a1a] rounded-2xl border border-brand-dark/5 dark:border-white/5 italic text-brand-dark/40 dark:text-white/40">
              No learning concepts or step-by-step topic solutions have been added to this subject area yet.
            </div>
          ) : (
            <div className="flex flex-wrap gap-4">
              {subject.topics.map((topic) => (
                <Link
                  key={topic.id}
                  href={`/study-materials/concepts/${subject.slug}/${topic.slug}`}
                  className="px-5 py-3.5 bg-white dark:bg-[#151515] border border-brand-dark/10 dark:border-white/5 hover:border-brand-red dark:hover:border-brand-yellow hover:text-brand-red dark:hover:text-brand-yellow font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-xs hover:shadow-md cursor-pointer flex items-center gap-2 group"
                >
                  <span>{topic.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
