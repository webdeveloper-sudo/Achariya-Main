"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { cbseSyllabusData } from "@/data/cbseSyllabusData";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import Heading from "@/components/ui/Heading";
import AdmissionForm from "@/components/home/AdmissionForm";
import { 
  BookOpen, 
  Award, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  FileText, 
  CheckCircle,
  Clock,
  ChevronRight,
  GraduationCap
} from "lucide-react";

export default function CbseClassSyllabusPage() {
  const params = useParams();
  const classSlug = (params?.classSlug as string) || "class-10";

  // Find the matching syllabus dataset
  const syllabus = useMemo(() => {
    return cbseSyllabusData[classSlug] || null;
  }, [classSlug]);

  // Handle collapsible subject topics
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({});

  const toggleSubject = (name: string) => {
    setExpandedSubjects((prev) => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  // Handle FAQ accordions
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // List of all classes for links in case of 404/Not Found
  const allClassList = Array.from({ length: 12 }, (_, i) => ({
    slug: `class-${i + 1}`,
    name: `Class ${i + 1}`
  }));

  if (!syllabus) {
    return (
      <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
        <BannerAndBreadCrumb title="Syllabus Not Found" />
        <div className="container mx-auto px-6 py-20 text-center space-y-6 max-w-2xl">
          <HelpCircle className="w-16 h-16 text-brand-red mx-auto animate-bounce" />
          <h2 className="text-3xl font-heading font-black text-brand-dark dark:text-white uppercase">
            Class Syllabus Not Found
          </h2>
          <p className="text-sm font-sans text-brand-dark/60 dark:text-brand-light/60">
            The syllabus class level you are looking for does not exist. Please choose from one of the active CBSE classes below:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            {allClassList.map((cls) => (
              <Link
                key={cls.slug}
                href={`/academics/cbse-syllabus/${cls.slug}`}
                className="p-3 bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 hover:border-brand-red text-center font-bold text-xs uppercase rounded-xl transition-all shadow-xs"
              >
                {cls.name} Syllabus
              </Link>
            ))}
          </div>

          <div className="pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
            >
              Go back Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 pb-24 font-sans text-brand-dark dark:text-white">
      {/* Dynamic Header Banner */}
      <BannerAndBreadCrumb title={`${syllabus.className} Syllabus`} />

      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* ── Left Column: Syllabus details ───────────────────────────── */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Header intro */}
            <div className="space-y-4">
              <Heading
                smallTag={`CBSE Academic Year ${syllabus.academicYear}`}
                title={`Curriculum Overview for ${syllabus.className}`}
                align="left"
              />
              <p className="text-brand-dark/70 dark:text-brand-light/80 leading-relaxed text-sm md:text-base font-medium">
                {syllabus.description}
              </p>
            </div>

            {/* Subjects and Topics listing */}
            <div className="space-y-6">
              <h3 className="text-sm font-heading font-black text-brand-dark dark:text-white uppercase tracking-wider border-b border-brand-dark/5 dark:border-white/5 pb-2 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-brand-red" />
                Prescribed Academic Subjects ({syllabus.subjects.length})
              </h3>

              <div className="space-y-4">
                {syllabus.subjects.map((sub) => {
                  const isExpanded = !!expandedSubjects[sub.name];
                  return (
                    <div
                      key={sub.name}
                      className="bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300"
                    >
                      {/* Accordion header */}
                      <button
                        onClick={() => toggleSubject(sub.name)}
                        className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer focus:outline-none hover:bg-brand-dark/1/2"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            {sub.code && (
                              <span className="bg-brand-red/10 text-brand-red font-mono text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                                {sub.code}
                              </span>
                            )}
                            <h4 className="font-heading font-bold text-sm md:text-base uppercase tracking-tight text-brand-dark dark:text-white">
                              {sub.name}
                            </h4>
                          </div>
                          <p className="text-xs text-brand-dark/50 dark:text-brand-light/50 font-medium">
                            {sub.chaptersCount} Core Units / Chapters
                          </p>
                        </div>

                        <div className="p-2 bg-brand-dark/5 dark:bg-white/5 rounded-xl">
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-brand-red" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-brand-red" />
                          )}
                        </div>
                      </button>

                      {/* Accordion body */}
                      {isExpanded && (
                        <div className="px-6 pb-6 pt-2 border-t border-brand-dark/5 dark:border-white/5 space-y-4 bg-brand-light/5 dark:bg-brand-dark/10">
                          <p className="text-xs md:text-sm text-brand-dark/70 dark:text-brand-light/80 leading-relaxed font-sans">
                            {sub.description}
                          </p>

                          <div className="space-y-2">
                            <h5 className="text-[10px] font-bold text-white/40 uppercase tracking-widest pl-1 font-mono">
                              Highlighted Topics & Chapters
                            </h5>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {sub.topics.map((topic, index) => (
                                <div
                                  key={index}
                                  className="flex items-center gap-2 p-2.5 bg-white dark:bg-[#202020] rounded-xl border border-brand-dark/5 dark:border-white/5 text-xs text-brand-dark/80 dark:text-brand-light/90 font-medium"
                                >
                                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                                  <span>{topic}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Marking Scheme and Assessment Pattern */}
            <div className="bg-gradient-to-br from-brand-red to-brand-red-dark text-white rounded-3xl p-8 border border-white/10 shadow-lg space-y-6">
              <h3 className="text-xs font-heading font-black uppercase tracking-wider text-brand-yellow flex items-center gap-2">
                <Award className="w-5 h-5 text-brand-yellow" />
                Assessment & Examination Weightage
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4 border-b border-white/15">
                <div className="p-4 bg-white/10 rounded-2xl border border-white/5 text-center">
                  <span className="block text-[9px] uppercase tracking-widest text-white/60 font-mono">
                    Internal Assessment
                  </span>
                  <span className="block text-3xl font-heading font-black text-brand-yellow mt-1">
                    {syllabus.markingScheme.internalAssessment}
                  </span>
                </div>
                <div className="p-4 bg-white/10 rounded-2xl border border-white/5 text-center">
                  <span className="block text-[9px] uppercase tracking-widest text-white/60 font-mono">
                    Term End Written / Theory
                  </span>
                  <span className="block text-3xl font-heading font-black text-brand-yellow mt-1">
                    {syllabus.markingScheme.theoryExam}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                  Evaluation Guidelines
                </h4>
                <p className="text-xs md:text-sm text-brand-light/90 leading-relaxed font-sans font-medium">
                  {syllabus.markingScheme.details}
                </p>
              </div>
            </div>

            {/* FAQs Accordion */}
            <div className="space-y-6">
              <h3 className="text-sm font-heading font-black text-brand-dark dark:text-white uppercase tracking-wider border-b border-brand-dark/5 dark:border-white/5 pb-2 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-brand-red" />
                Syllabus & Curriculum FAQs
              </h3>

              <div className="space-y-3">
                {syllabus.faqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={index}
                      className="bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 rounded-2xl overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => toggleFaq(index)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer focus:outline-none"
                      >
                        <span className="font-heading font-semibold text-xs md:text-sm uppercase tracking-tight text-brand-dark dark:text-white">
                          {faq.question}
                        </span>
                        <span className="p-1 bg-brand-dark/5 dark:bg-white/5 rounded-lg">
                          {isOpen ? (
                            <ChevronUp size={14} className="text-brand-red" />
                          ) : (
                            <ChevronDown size={14} className="text-brand-red" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-4 text-xs md:text-sm text-brand-dark/60 dark:text-brand-light/60 font-sans border-t border-brand-dark/5 dark:border-white/5 pt-3 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* ── Right Column: Admission Form ────────────────────────────── */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <AdmissionForm
              defaultRegion="CBSE Admissions"
              sourcePage={`${syllabus.className} CBSE Syllabus Page`}
            />
          </div>

        </div>
      </section>
    </main>
  );
}
