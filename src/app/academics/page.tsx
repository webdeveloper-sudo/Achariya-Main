import React from "react";
import Image from "next/image";
import Link from "next/link";
import Overview from "@/components/academics/Overview";
import Methodology from "@/components/academics/Methodology";
import Faculty from "@/components/academics/Faculty";
import Jaiho from "@/components/academics/Jaiho";

// Import UI elements
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";

// Import icons
import {
  Sparkles,
  Brain,
  BookOpen,
  UserCheck,
  Coins,
  Compass,
} from "lucide-react";

// Import images
import heroBannerBg from "@/assets/images/bg/New-banner-BG.jpg";

export const metadata = {
  title: "ACHARIYA Academics | Building Confident & Skilled Learners",
  description:
    "Explore ACHARIYA's pioneering curriculum: Montessori education, BMIT brain mapping, 3D learning, JAIHO entrepreneurship, and world-class faculty.",
};

import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";

export default function AcademicsPage() {
  const sections = [
    { name: "Overview", id: "#overview", icon: <BookOpen size={14} /> },
    { name: "Methodology", id: "#methodology", icon: <Compass size={14} /> },
    { name: "Curriculum Stages", id: "#curriculum", icon: <Brain size={14} /> },
    { name: "Faculty", id: "#faculty", icon: <UserCheck size={14} /> },
    { name: "JAIHO Club", id: "#jaiho", icon: <Coins size={14} /> },
  ];

  return (
    <main className="flex-1 flex flex-col bg-brand-dark/5/50 dark:bg-brand-dark/95/20">
      {/* 1. HERO BANNER */}
      <BannerAndBreadCrumb title="Academics" img={heroBannerBg} />

      {/* 2. SECTION ANCHOR NAVIBAR (Sticky Sub-nav) */}
      <div className="w-full bg-white dark:bg-brand-dark/90 border-b border-brand-dark/8 dark:border-brand-dark/5 sticky top-[72px] z-30 shadow-sm backdrop-blur-md bg-white/95 dark:bg-brand-dark/90/95">
        <div className="container mx-auto px-6 overflow-x-auto py-3 scrollbar-none">
          <div className="flex items-center space-x-6 lg:justify-center min-w-max">
            {sections.map((sec, idx) => (
              <a
                key={idx}
                href={sec.id}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-brand-dark/60 dark:text-brand-light/80 hover:text-brand-red dark:hover:text-brand-yellow hover:bg-brand-dark/5 dark:hover:bg-brand-dark/80 transition-all"
              >
                {sec.icon}
                <span>{sec.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 3. SECTIONS CONTENT */}
      <div className="divide-y divide-brand-dark/5 dark:divide-slate-900">
        <Overview />
      

        {/* Curriculum Stage Link Section */}
        <section
          id="curriculum"
          className="py-20 md:py-28 container mx-auto px-6 scroll-mt-20"
        >
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Heading
              smallTag="ACHARIYA Curriculum"
              title="Stage-Wise Learning Pathway"
              subtitle="From early preschool foundations to board-level higher education readiness."
              tagColor="text-brand-magenta"
              align="center"
            />
            <p className="text-sm md:text-base text-brand-dark/65 dark:text-brand-light/75 leading-relaxed font-medium">
              We offer comprehensive, stage-specific curriculum programs across
              Preschool, Primary, Middle School, and High School levels. Our
              academic model integrates Multiple Intelligence learning to
              prepare students for logical and creative problem-solving.
            </p>
            <div className="pt-6">
              <Link
                href="/academics/curriculam"
                className="inline-flex items-center gap-2 px-8 py-3 bg-brand-red text-white hover:bg-brand-red-dark font-sans font-black text-xs uppercase tracking-widest rounded-xl transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
              >
                Explore Full Curriculum
                <Sparkles size={14} className="animate-pulse" />
              </Link>
            </div>
          </div>
        </section>

        <Faculty />
        <Jaiho />
      </div>

      {/* 4. CALL TO ACTION FOR ADMISSIONS */}
      <section className="py-16 md:py-24 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-brand-red to-brand-red-dark text-white rounded-3xl shadow-xl p-8 md:p-16 relative overflow-hidden group">
          {/* Subtle decorations */}
          <div className="absolute -left-12 -top-12 w-24 h-24 bg-white/5 rounded-full blur-xl pointer-events-none" />
          <div className="absolute -right-12 -bottom-12 w-24 h-24 bg-brand-yellow/10 rounded-full blur-xl pointer-events-none" />

          <div className="space-y-6 relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-brand-yellow text-xs font-bold font-mono tracking-widest uppercase">
              Admissions Open 2026-2027
            </span>

            <h2 className="text-3xl md:text-4xl font-heading font-black uppercase leading-tight text-white">
              Enroll Your Child at ACHARIYA
            </h2>

            <p className="text-white/80 font-medium max-w-xl mx-auto leading-relaxed text-sm md:text-base">
              Experience the power of Multiple Intelligence based learning and
              give your child a foundation for lifelong success.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <Button btnText="Select a Campus" link="/#find-campuses" />
              <Button
                btnText="Enquire Now"
                link="/#contact"
                variant="secondary"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
