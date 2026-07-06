"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Heading from "@/components/ui/Heading";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";

// Icons from lucide-react
import {
  Fingerprint,
  BookOpen,
  Heart,
  Users,
  Palette,
  Trees,
  Award,
  Binary,
  Brain,
  Sparkles,
  Compass,
  GraduationCap,
  Zap,
  Activity,
  Globe,
  Briefcase,
  BarChart,
  ChevronRight,
  ArrowRight,
  Target,
} from "lucide-react";

// Image Imports
import montessoriPoster from "@/assets/images/banners-and-poster/New-International-Montessori-Poster-08-02.jpg";
import primaryImg from "@/assets/images/academics/Academics-front.jpg";
import middleImg from "@/assets/images/students/Middle.jpg";
import seniorImg from "@/assets/images/students/Higher.jpg";
import heroBannerBg from "@/assets/images/bg/New-banner-BG.jpg";

// Overlapping Pastel Border Image Frame Component
const DecorativeImageFrame = ({ src, alt }: { src: any; alt: string }) => {
  return (
    <div className="relative p-6 w-full max-w-[540px] mx-auto group">
      {/* Decorative colored offset shadow blocks */}
      <div className="absolute left-2 top-4 w-[92%] h-[92%] bg-emerald-400/15 dark:bg-emerald-900/10 rounded-[2rem] transform -rotate-3 transition-transform duration-300 group-hover:-rotate-4" />
      <div className="absolute left-6 bottom-2 w-[92%] h-[92%] bg-amber-300/20 dark:bg-amber-850/10 rounded-[2rem] transform rotate-2 transition-transform duration-300 group-hover:rotate-3" />
      <div className="absolute right-2 bottom-5 w-[92%] h-[92%] bg-pink-300/20 dark:bg-pink-850/10 rounded-[2rem] transform rotate-3 transition-transform duration-300 group-hover:rotate-4" />
      <div className="absolute right-5 top-2 w-[92%] h-[92%] bg-blue-300/15 dark:bg-blue-800/10 rounded-[2rem] transform -rotate-2 transition-transform duration-300 group-hover:-rotate-3" />

      {/* Main image container */}
      <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-lg border-[6px] border-white dark:border-[#1a1a1a] z-10">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-center"
        />
      </div>
    </div>
  );
};

export default function CurriculamPage() {
  // Montessori Activities Card Data
  const montCategories = [
    {
      title: "Sensorial Intelligence",
      icon: (
        <Fingerprint className="w-8 h-8 text-purple-700 dark:text-purple-400" />
      ),
      subtext: "Refines the senses through hands-on exploration and discovery.",
      bgCircle: "bg-purple-100 dark:bg-purple-950/40",
    },
    {
      title: "Cognitive & Language",
      icon: <BookOpen className="w-8 h-8 text-blue-700 dark:text-blue-400" />,
      subtext: "Enhances communication, early literacy, and logical thinking.",
      bgCircle: "bg-blue-100 dark:bg-blue-950/40",
    },
    {
      title: "Emotional & Life Skills",
      icon: <Heart className="w-8 h-8 text-amber-750 dark:text-amber-400" />,
      subtext:
        "Develops emotional regulation, empathy, and confidence in daily life.",
      bgCircle: "bg-amber-100 dark:bg-amber-950/40",
    },
    {
      title: "Social & Value Based",
      icon: <Users className="w-8 h-8 text-teal-700 dark:text-teal-400" />,
      subtext:
        "Encourages sharing, cooperation, respect, and responsible behavior.",
      bgCircle: "bg-teal-100 dark:bg-teal-950/40",
    },
    {
      title: "Creativity & Expression",
      icon: <Palette className="w-8 h-8 text-brand-magenta" />,
      subtext:
        "Encourages imagination, music, movement, and artistic expression.",
      bgCircle: "bg-pink-100 dark:bg-pink-950/40",
    },
    {
      title: "Environmental & Cultural",
      icon: (
        <Trees className="w-8 h-8 text-emerald-700 dark:text-emerald-400" />
      ),
      subtext: "Builds awareness of nature, diversity, and sustainable living.",
      bgCircle: "bg-emerald-100 dark:bg-emerald-950/40",
    },
  ];

  // Primary Activities Card Data
  const primaryCategories = [
    {
      title: "Learning Excellence",
      icon: <Award className="w-8 h-8 text-brand-red" />,
      subtext: "Behavioral learning outcomes with experiential activities.",
      bgCircle: "bg-red-100 dark:bg-red-950/40",
    },
    {
      title: "Academic Development",
      icon: <Binary className="w-8 h-8 text-amber-700 dark:text-amber-400" />,
      subtext: "Building conceptual clarity in science & math.",
      bgCircle: "bg-amber-100 dark:bg-amber-950/40",
    },
    {
      title: "Emotional & Social",
      icon: <Heart className="w-8 h-8 text-brand-magenta" />,
      subtext: "Value-training in mindfulness and self-education.",
      bgCircle: "bg-pink-100 dark:bg-pink-950/40",
    },
    {
      title: "Innovation & Technology",
      icon: <Brain className="w-8 h-8 text-purple-700 dark:text-purple-400" />,
      subtext: "Digital tools, STEM exposure, and project-based learning.",
      bgCircle: "bg-purple-100 dark:bg-purple-950/40",
    },
    {
      title: "Creativity & Wellness",
      icon: <Sparkles className="w-8 h-8 text-blue-700 dark:text-blue-400" />,
      subtext: "Art, music, dance, sports, yoga, and health awareness.",
      bgCircle: "bg-blue-100 dark:bg-blue-950/40",
    },
    {
      title: "Environment & Expression",
      icon: (
        <Compass className="w-8 h-8 text-emerald-700 dark:text-emerald-400" />
      ),
      subtext: "Language enrichment, discussion, debate and public speaking.",
      bgCircle: "bg-emerald-100 dark:bg-emerald-950/40",
    },
  ];

  // Middle Activities Card Data
  const middleCategories = [
    {
      title: "Critical Thinking & Problem Solving",
      icon: (
        <Brain className="w-8 h-8 text-emerald-700 dark:text-emerald-400" />
      ),
      subtext: "Encourage inquiry, math, and real-world application.",
      bgCircle: "bg-emerald-100 dark:bg-emerald-950/40",
    },
    {
      title: "Academic Excellence",
      icon: (
        <GraduationCap className="w-8 h-8 text-blue-750 dark:text-blue-400" />
      ),
      subtext: "Strengthening core subjects with advanced learning.",
      bgCircle: "bg-blue-100 dark:bg-blue-950/40",
    },
    {
      title: "Leadership & Team Work",
      icon: <Users className="w-8 h-8 text-indigo-700 dark:text-indigo-400" />,
      subtext: "Builds confidence, collaboration, and effective communication.",
      bgCircle: "bg-indigo-100 dark:bg-indigo-950/40",
    },
    {
      title: "Language & Life Fluency",
      icon: <BookOpen className="w-8 h-8 text-teal-700 dark:text-teal-400" />,
      subtext: "Language mastery and real-world communication.",
      bgCircle: "bg-teal-100 dark:bg-teal-950/40",
    },
    {
      title: "Skill & Development",
      icon: <Zap className="w-8 h-8 text-amber-705 dark:text-amber-400" />,
      subtext: "Life skills, digital literacy, and personality grooming.",
      bgCircle: "bg-amber-100 dark:bg-amber-950/40",
    },
    {
      title: "Holistic Growth & Wellness",
      icon: <Activity className="w-8 h-8 text-brand-red" />,
      subtext: "Physical fitness, mental well-being, and emotional balance.",
      bgCircle: "bg-red-100 dark:bg-red-950/40",
    },
  ];

  // High School Activities Card Data
  const seniorCategories = [
    {
      title: "Board & Academic Excellence",
      icon: <Award className="w-8 h-8 text-purple-700 dark:text-purple-400" />,
      subtext:
        "Expert coaching for high performance in board & competitive exams.",
      bgCircle: "bg-purple-100 dark:bg-purple-950/40",
    },
    {
      title: "Competitive Exam Coaching",
      icon: <Target className="w-8 h-8 text-blue-700 dark:text-blue-400" />,
      subtext: "JEE/NEET/NTSE by expert prep with subject guidance.",
      bgCircle: "bg-blue-100 dark:bg-blue-950/40",
    },
    {
      title: "Career Guidance & Mentoring",
      icon: (
        <Compass className="w-8 h-8 text-indigo-700 dark:text-indigo-400" />
      ),
      subtext: "Inborn potential counseling for career choice and success.",
      bgCircle: "bg-indigo-100 dark:bg-indigo-950/40",
    },
    {
      title: "21st Century Skills",
      icon: <Brain className="w-8 h-8 text-teal-700 dark:text-teal-400" />,
      subtext: "Critical thinking, innovation, and tech writing projects.",
      bgCircle: "bg-teal-100 dark:bg-teal-950/40",
    },
    {
      title: "Language & Global Exposure",
      icon: (
        <Globe className="w-8 h-8 text-emerald-700 dark:text-emerald-400" />
      ),
      subtext: "International certifications and language training.",
      bgCircle: "bg-emerald-100 dark:bg-emerald-950/40",
    },
    {
      title: "Innovation & Enterprise",
      icon: <Briefcase className="w-8 h-8 text-blue-805 dark:text-blue-400" />,
      subtext: "Internships in software and real-world projects.",
      bgCircle: "bg-blue-100 dark:bg-blue-950/40",
    },
    {
      title: "Research & Citation",
      icon: <BarChart className="w-8 h-8 text-brand-magenta" />,
      subtext: "Science, Commerce, Arts with specialized streams.",
      bgCircle: "bg-pink-100 dark:bg-pink-950/40",
    },
    {
      title: "EQ Balance & Mindfulness",
      icon: <Heart className="w-8 h-8 text-amber-705 dark:text-amber-400" />,
      subtext: "Value education, ethics, and leadership development.",
      bgCircle: "bg-amber-100 dark:bg-amber-950/40",
    },
    {
      title: "Emotional & Social Development",
      icon: <Activity className="w-8 h-8 text-brand-red" />,
      subtext: "Counseling, stress management, and wellbeing programs.",
      bgCircle: "bg-red-100 dark:bg-red-950/40",
    },
  ];

  return (
    <main className="flex-1 bg-white dark:bg-[#0c0c0c] font-sans pb-24">
      {/* Banner */}
      <BannerAndBreadCrumb title="Academic Curriculum" img={heroBannerBg} />

      <div className="container mx-auto px-6 mt-16 space-y-12 md:space-y-16">
        {/* ── SECTION 1: STAGE/HERO INTRO ── */}
        <section className="grid grid-cols-1 max-w-7xl mx-auto lg:grid-cols-12 gap-12 items-center">
          {/* Left Intro Text */}
          <div className="lg:col-span-6 space-y-6 ">
            <Heading
              smallTag="Academic Curriculam"
              title="Nurturing Excellence Across All Stages"
              subtitle="Celebrating our students who achieved extraordinary results at the CBSE Board Examinations and brought laurels to the Achariya family."
              align="left"
            />

            <p className="text-sm md:text-base text-brand-dark/75 dark:text-brand-light/75 leading-relaxed font-semibold">
              A carefully designed academic pathway from formative years to
              career readiness.
            </p>
            <p className="text-sm md:text-base text-brand-dark/65 dark:text-brand-light/70 leading-relaxed font-medium">
              Achariya's academic systems focus on multiple intelligence
              capabilities, customized learning paths, and deep domain coaching
              to mold children into global leaders of tomorrow.
            </p>
          </div>

          {/* Right Poster Card */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative aspect-square max-w-[420px] w-full rounded-2xl overflow-hidden shadow-lg border border-brand-dark/5 dark:border-white/5">
              <Image
                src={montessoriPoster}
                alt="Enroll a child in the truly intelligent school poster"
                fill
                priority
                className="object-cover"
                sizes="(max-w-1024px) 100vw, 33vw"
              />
            </div>
          </div>
        </section>

        {/* ── SECTION 2: MONTESSORI PRESCHOOL (Stage 1) ── */}
        <section className="bg-gradient-to-br from-[#f2f6fc] to-[#f9fafb] dark:from-[#111827]/10 dark:to-[#1f2937]/10 rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-brand-dark/5 dark:border-white/5 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Image with Decorative Overlapping Outline Frames */}
            <div className="lg:col-span-6">
              <DecorativeImageFrame
                src={primaryImg}
                alt="Achariya Montessori Program Class"
              />
            </div>

            {/* Stage Text */}
            <div className="lg:col-span-6 space-y-5 max-w-xl">
              <span className="text-xs font-sans font-semibold uppercase tracking-widest text-[#9333ea] dark:text-purple-400">
                STAGES - {" "}
                <span className="font-mono font-semibold">0 TO 6 YEARS</span>
              </span>
              <h2 className="text-2xl md:text-4xl font-heading font-bold uppercase text-brand-dark dark:text-white leading-tight tracking-tight">
                Achariya Montessori Program
              </h2>
              <p className="text-md text-brand-dark/80 dark:text-brand-light/85 leading-relaxed">
                At Achariya, we believe that the early years are new, just the
                beginning of a journey — a journey into the unknown of life. The
                world program at Achariya is the beautifully curated early
                childhood education model, surrounded in the thematic Montessori
                philosophy and integrated with Achariya's core spiritual and
                futuristic life values. This program is the first stepping-stone
                for students in a confident, compassionate, and culturally aware
                global citizens.
              </p>
              <div>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 bg-brand-red text-white hover:bg-brand-red-dark transition-all rounded-xl text-xs font-sans font-black tracking-widest uppercase cursor-pointer shadow-md hover:shadow-lg"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Divider and Grid of Feature Cards */}
          <div className="pt-8 border-t border-brand-dark/10 dark:border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {montCategories.map((cat, idx) => (
                <div key={idx} className="flex gap-4 items-start mb-6">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 ${cat.bgCircle}`}
                  >
                    {cat.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs md:text-lg font-heading font-semibold uppercase tracking-tight text-brand-dark dark:text-white leading-tight">
                      {cat.title}
                    </h4>
                    <p className="text-[14px] font-sans text-brand-dark/80 dark:text-brand-light/80 leading-relaxed">
                      {cat.subtext}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 3: PRIMARY SCHOOL (Stage 2) ── */}
        <section className="bg-gradient-to-br from-[#fdf8f4] to-[#fffefc] dark:from-[#1e1511]/10 dark:to-[#2d1f18]/10 rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-brand-dark/5 dark:border-white/5 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 mb-12 items-center">
            {/* Stage Text */}
            <div className="lg:col-span-6 space-y-5 max-w-xl">
              <span className="text-xs font-sans font-semibold uppercase tracking-widest text-[#ea580c] dark:text-orange-455">
                STAGES - {" "}
                <span className="font-mono font-semibold">6 TO 12 YEARS</span>
              </span>
              <h2 className="text-2xl md:text-4xl font-heading font-bold uppercase text-brand-dark dark:text-white leading-tight tracking-tight">
                Achariya Primary School
              </h2>
              <p className="text-md text-brand-dark/80 leading-relaxed">
                Primary education is the foundation stone of holistic
                development. At Achariya, we go beyond standard textbook
                activities, creating an environment where children become fluent
                communicators, creative thinkers, emotional leaders, and
                conscious learners. We balance physical vigor with life
                leadership, physical well-being, and social intelligence to
                shape future-ready global citizens.
              </p>
              <div>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 bg-brand-red text-white hover:bg-brand-red-dark transition-all rounded-xl text-xs font-sans font-black tracking-widest uppercase cursor-pointer shadow-md hover:shadow-lg"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Image with Decorative Overlapping Outline Frames */}
            <div className="lg:col-span-6">
              <DecorativeImageFrame
                src={middleImg}
                alt="Achariya Primary School Class"
              />
            </div>
          </div>

          {/* Divider and Grid of Feature Cards */}
          <div className="pt-8 border-t border-brand-dark/10 dark:border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {primaryCategories.map((cat, idx) => (
                <div key={idx} className="flex gap-4 items-start mb-6">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 ${cat.bgCircle}`}
                  >
                    {cat.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs md:text-lg font-heading font-semibold uppercase tracking-tight text-brand-dark dark:text-white leading-tight">
                      {cat.title}
                    </h4>
                    <p className="text-[14px] font-sans text-brand-dark/80 leading-relaxed">
                      {cat.subtext}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 4: MIDDLE SCHOOL (Stage 3) ── */}
        <section className="bg-gradient-to-br from-[#f5faf6] to-[#fafdfb] dark:from-[#111e15]/10 dark:to-[#1b2f21]/10 rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-brand-dark/5 dark:border-white/5 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Image with Decorative Overlapping Outline Frames */}
            <div className="lg:col-span-6">
              <DecorativeImageFrame
                src={seniorImg}
                alt="Achariya Middle School Students"
              />
            </div>

            {/* Stage Text */}
            <div className="lg:col-span-6 space-y-5 max-w-xl">
              <span className="text-xs font-sans font-semibold uppercase tracking-widest text-[#059669] dark:text-emerald-400">
                STAGES - {" "}
                <span className="font-mono font-semibold">12 TO 15 YEARS</span>
              </span>
              <h2 className="text-2xl md:text-4xl font-heading font-bold uppercase text-brand-dark dark:text-white leading-tight tracking-tight">
                Achariya Middle School
              </h2>
              <p className="text-md text-brand-dark/80 dark:text-brand-light/85 leading-relaxed">
                The middle years mark a critical phase in a child's intellectual
                and emotional evolution. At Achariya, Grades 6 to 8 are designed
                to be the launchpad for deeper thinking, stronger
                problem-solving, and career purpose. A holistic curriculum
                balances classroom knowledge for real life scenarios,
                value-driven leadership, and future readiness. We blend
                traditional concepts with modern skill development to nurture
                well-rounded learners.
              </p>
              <div>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 bg-brand-red text-white hover:bg-brand-red-dark transition-all rounded-xl text-xs font-sans font-black tracking-widest uppercase cursor-pointer shadow-md hover:shadow-lg"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Divider and Grid of Feature Cards */}
          <div className="pt-8 border-t border-brand-dark/10 dark:border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {middleCategories.map((cat, idx) => (
                <div key={idx} className="flex gap-4 items-start mb-6">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 ${cat.bgCircle}`}
                  >
                    {cat.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs md:text-lg font-heading font-semibold uppercase tracking-tight text-brand-dark dark:text-white leading-tight">
                      {cat.title}
                    </h4>
                    <p className="text-[14px] font-sans text-brand-dark/80 dark:text-brand-light/80 leading-relaxed">
                      {cat.subtext}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 5: HIGH & HIGHER SECONDARY (Stage 4) ── */}
        <section className="bg-gradient-to-br from-[#f8f6fc] to-[#fcfbfe] dark:from-[#1a111e]/10 dark:to-[#281b2e]/10 rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-brand-dark/5 dark:border-white/5 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Stage Text */}
            <div className="lg:col-span-6 space-y-5 max-w-xl">
              <span className="text-xs font-sans font-semibold uppercase tracking-widest text-[#6366f1] dark:text-indigo-400">
                STAGES - {" "}
                <span className="font-mono font-semibold">15 TO 18 YEARS</span>
              </span>
              <h2 className="text-2xl md:text-4xl font-heading font-bold uppercase text-brand-dark dark:text-white leading-tight tracking-tight">
                High & Higher Secondary School
              </h2>
              <p className="text-md text-brand-dark/80 dark:text-brand-light/85 leading-relaxed">
                Shaping thinkers. Future innovators and global leaders. Grades 9
                to 12 are the decisive years in every student's academic and
                career journey. At Achariya, we combine academic brilliance with
                passion-led exploration and personal growth to build future
                leaders ready to create impact in India and the world.
              </p>
              <div>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-2.5 bg-brand-red text-white hover:bg-brand-red-dark transition-all rounded-xl text-xs font-sans font-black tracking-widest uppercase cursor-pointer shadow-md hover:shadow-lg"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Image with Decorative Overlapping Outline Frames */}
            <div className="lg:col-span-6">
              <DecorativeImageFrame
                src={seniorImg}
                alt="Achariya Senior Secondary School Students"
              />
            </div>
          </div>

          {/* Divider and Grid of Feature Cards (9 cards) */}
          <div className="pt-8 border-t border-brand-dark/10 dark:border-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {seniorCategories.map((cat, idx) => (
                <div key={idx} className="flex gap-4 items-start mb-6">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0 ${cat.bgCircle}`}
                  >
                    {cat.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs md:text-lg font-heading font-semibold uppercase tracking-tight text-brand-dark dark:text-white leading-tight">
                      {cat.title}
                    </h4>
                    <p className="text-[14px] font-sans text-brand-dark/80 dark:text-brand-light/80 leading-relaxed">
                      {cat.subtext}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── SECTION 6: CTA Admissions Banner ── */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-center relative">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-brand-red to-brand-red-dark text-white rounded-[2.5rem] shadow-xl p-8 md:p-16 relative overflow-hidden group">
          {/* Floating background graphics matching the graduation caps styling */}
          <GraduationCap className="absolute -left-12 -bottom-6 w-48 h-48 text-white/5 pointer-events-none transform -rotate-12 transition-transform duration-500 group-hover:scale-110" />
          <GraduationCap className="absolute -right-12 -top-6 w-48 h-48 text-white/5 pointer-events-none transform rotate-12 transition-transform duration-500 group-hover:scale-110" />

          <div className="space-y-6 relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/10 text-brand-yellow text-[10px] font-bold font-mono tracking-widest uppercase border border-white/10">
              Admissions Open 2026 - 2027
            </span>

            <h2 className="text-2xl md:text-4xl font-heading font-black uppercase leading-tight text-white tracking-tight">
              Enroll Your Child at ACHARIYA
            </h2>

            <p className="text-white/80 font-medium max-w-xl mx-auto leading-relaxed text-xs md:text-sm">
              Experience the power of multiple intelligence based learning and
              give your child a foundation for lifelong success.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
              <Link
                href="/#find-campuses"
                className="px-8 py-3.5 bg-white text-brand-red hover:bg-brand-yellow hover:text-brand-dark font-sans font-black text-xs uppercase tracking-widest rounded-xl transition-all duration-300 shadow cursor-pointer text-center"
              >
                Book A Campus Tour
              </Link>
              <Link
                href="/#contact"
                className="px-8 py-3.5 border border-white/20 hover:border-white/50 hover:bg-white/5 text-white font-sans font-black text-xs uppercase tracking-widest rounded-xl transition-all duration-300 cursor-pointer text-center"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
