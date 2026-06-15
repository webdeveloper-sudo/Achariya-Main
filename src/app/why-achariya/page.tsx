import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";

// Icons from lucide-react
import {
  Trophy,
  Brain,
  School,
  GraduationCap,
  Compass,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Layers,
  Heart,
} from "lucide-react";

// Import images from assets
import bannerBg from "@/assets/images/bg/New-banner-BG.jpg";
import mdImage from "@/assets/images/md/MD-ji-2.png";

export const metadata = {
  title:
    "Why ACHARIYA | The Choice for World-Class Education & Intelligent Schooling",
  description:
    "Discover why ACHARIYA is the pioneer in 21st-century intelligence-based schooling, Multiple Intelligence (MI) methodology, and BMIT mapping in South India.",
};

export default function WhyAchariyaPage() {
  const pillars = [
    {
      icon: (
        <Trophy className="w-7 h-7 text-brand-red dark:text-brand-yellow" />
      ),
      title: "Two Decades of Excellence",
      subtitle: "20+ Years Legacy",
      desc: "Founded at the dawn of the millennium. Celebrating two decades of transforming traditional education into modern excellence.",
      bgColor:
        "from-brand-red/5 to-brand-red/5 dark:from-brand-yellow/10 dark:to-transparent",
      borderColor: "border-brand-red/10 dark:border-brand-yellow/20",
    },
    {
      icon: <Brain className="w-7 h-7 text-brand-magenta" />,
      title: "Multiple Intelligence (MI) Schooling",
      subtitle: "BMIT Brain Mapping",
      desc: "Moving away from rote information to intelligence-based learning. We map each child's inherent abilities to guide them to glory.",
      bgColor: "from-brand-magenta/5 to-brand-magenta/5",
      borderColor: "border-brand-magenta/10",
    },
    {
      icon: <School className="w-7 h-7 text-brand-gold" />,
      title: "51 Schools & Colleges",
      subtitle: "A Growing Family",
      desc: "Managed by the ACHARIYA Educational Public Trust. Serving over 14,000+ happy students with class-leading facilities.",
      bgColor: "from-brand-gold/5 to-brand-gold/5",
      borderColor: "border-brand-gold/10",
    },
    {
      icon: <GraduationCap className="w-7 h-7 text-emerald-500" />,
      title: "Thousands of Alumni",
      subtitle: "Excelling Across Fields",
      desc: "Our graduates stand tall in academics, sports, fine arts, law, business, science & technology, medicine, and research.",
      bgColor: "from-emerald-500/5 to-emerald-500/5",
      borderColor: "border-emerald-500/10",
    },
  ];

  const stats = [
    {
      value: "20+",
      label: "Years of Legacy",
      icon: <Sparkles className="w-5 h-5 text-brand-yellow" />,
    },
    {
      value: "51",
      label: "Schools & Colleges",
      icon: <School className="w-5 h-5 text-brand-red" />,
    },
    {
      value: "14k+",
      label: "Happy Students",
      icon: <Heart className="w-5 h-5 text-brand-magenta" />,
    },
    {
      value: "100%",
      label: "MI Focus",
      icon: <Brain className="w-5 h-5 text-emerald-400" />,
    },
  ];

  return (
    <main className="flex-1 flex flex-col bg-brand-dark/5/50 dark:bg-brand-dark/95/20">
      {/* 1. HERO BANNER */}
      <section className="relative h-[45vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={bannerBg}
            alt="Achariya campus banner"
            fill
            priority
            className="object-cover object-center scale-105"
          />
          {/* Elegant Dark / Red Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/75 to-brand-red-dark/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-black/35" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 relative z-10 text-white mt-12">
          <div className="max-w-4xl space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-yellow/10 border border-brand-yellow/30 text-brand-yellow text-xs font-bold font-mono tracking-widest uppercase animate-pulse">
              <Sparkles size={12} /> Celebrating 2 Decades
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-heading leading-tight uppercase text-white drop-shadow-md">
              Why ACHARIYA
            </h1>

            <p className="text-base md:text-lg lg:text-xl font-medium text-brand-dark/20 font-sans max-w-2xl leading-relaxed">
              The Choice for World-Class Education & Intelligent Schooling.
            </p>
          </div>
        </div>

        {/* Decorative Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-brand-dark/5 dark:bg-brand-dark/95 clip-path-triangle opacity-10" />
      </section>

      {/* 2. THE STORY SECTION (Two-Column Grid) */}
      <section className="py-16 md:py-24 container mx-auto px-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Narrative Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <Heading
                smallTag="Our Philosophy"
                title="A Legacy of Excellence in Education"
                tagColor="text-brand-red dark:text-brand-yellow"
                titleColor="text-brand-dark dark:text-white"
                align="left"
              />
            </div>

            {/* Paragraph 1 */}
            <div className="relative space-y-2">
              <p className="text-lg font-bold text-brand-dark dark:text-brand-light/90 leading-relaxed font-sans">
                &ldquo;Celebrating TWO decades of excellence in education&rdquo;
              </p>
              <p className="text-brand-dark/80">
                We at ACHARIYA WORLD CLASS EDUCATION made our beginnings at the
                dawn of the millennium, humble in origins, lofty in aspirations.
                Two decades on, we take great pride in having revolutionized the
                space of education, staying away from the outdated 20th century
                -{" "}
                <span className="text-brand-dark font-semibold">
                  INFORMATION based
                </span>{" "}
                - schooling and embracing the updated, 21st Century,{" "}
                <span className="text-brand-dark font-semibold">
                  INTELLIGENCE based
                </span>{" "}
                schooling.
              </p>
            </div>

            <div className="relative space-y-2">
              <p className="text-lg font-bold text-brand-dark dark:text-brand-light/90 leading-relaxed font-sans">
                &ldquo;Multiple Intelligence (MI) & BMIT&rdquo;
              </p>
              <p className="text-brand-dark/80 ">
                At the centre of ACHARIYA&rsquo;s phenomenal success story lies
                the{" "}
                <span className="font-semibold text-brand-dark dark:text-brand-light/90">
                  Multiple Intelligence (MI) based schooling
                </span>
                . Our teachers see every child as a future Icon and using
                advanced tools like{" "}
                <span className="text-brand-dark font-semibold">
                  BMIT (Brain Mapping Intelligence Tests)
                </span>{" "}
                map a child&rsquo;s interests to their inherent abilities and
                guide them to their destination of glory.
              </p>
            </div>

            {/* Paragraph 3 - Alumni Testimony */}
            <div className="space-y-4">
              <p className="text-brand-dark/80 leading-relaxed">
                Standing tall as testimony to our approach are thousands of our
                alumni, excelling in their own ways across fields like
                academics, sports, fine arts, law, Business, science &
                technology, medicine and research.
              </p>
            </div>

            {/* CTA inside story column */}
            <div className="pt-4 flex flex-wrap gap-4">
              <Button btnText="Find Campuses" link="/#find-campuses" />
              <Button
                btnText="Enquire Admissions"
                link="/#contact"
                variant="secondary"
              />
            </div>
          </div>

          {/* Right Column: Visual Core Pillars List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="sticky top-28 space-y-6">
              <h3 className="font-heading font-black text-2xl uppercase tracking-wider text-brand-dark/90 dark:text-brand-light/90 border-b border-brand-dark/5 dark:border-brand-dark/50 pb-3 flex items-center gap-2">
                
                Core Pillars of Choice
              </h3>

              <div className="grid grid-cols-1 gap-5">
                {pillars.map((p, i) => (
                  <div
                    key={i}
                    className={`bg-gradient-to-br ${p.bgColor} border ${p.borderColor} p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group flex gap-4`}
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white dark:bg-brand-dark/90 border border-brand-dark/5 dark:border-brand-dark/50 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      {p.icon}
                    </div>
                    <div className="space-y-1">
                      <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-brand-red dark:text-brand-yellow">
                        {p.subtitle}
                      </span>
                      <h4 className="font-heading font-bold text-base text-brand-dark dark:text-white uppercase leading-snug">
                        {p.title}
                      </h4>
                      <p className="text-xs text-brand-dark/80 leading-relaxed pt-1">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative Mentor Image Spotlight Card */}
              {/* <div className="relative bg-brand-red-dark text-white rounded-2xl p-6 overflow-hidden shadow-lg border border-white/5 group">
                <div className="absolute right-0 bottom-0 w-32 h-full opacity-20 pointer-events-none">
                  <Image
                    src={mdImage}
                    alt="Dr. J. Arawindhan"
                    className="object-contain object-bottom w-full h-full grayscale group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="relative z-10 max-w-[75%] space-y-2">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-brand-yellow bg-brand-yellow/10 border border-brand-yellow/20 px-2 py-0.5 rounded">
                    Spotlight
                  </span>
                  <h4 className="font-heading font-bold text-base uppercase leading-snug">
                    Intelligence-based Pedagogy
                  </h4>
                  <p className="text-xs text-white/80 leading-relaxed font-medium">
                    &ldquo;Our teachers see every child as a future Icon,
                    guiding them to their destination of glory.&rdquo;
                  </p>
                  <p className="text-[10px] text-brand-yellow font-bold uppercase tracking-wider pt-1">
                    — Dr. J. Arawindhan, Chief Mentor
                  </p>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE STATS DISPLAY */}
      <section className="py-16 bg-gradient-to-br from-brand-red-dark to-[#85080c] text-white relative overflow-hidden">
        {/* Decorative Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* Radial highlight glow */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-yellow/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-magenta/25 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center space-y-3 group"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 hover:scale-110 transition-all duration-300">
                  {stat.icon}
                </div>
                <div className="space-y-1">
                  <span className="block text-4xl md:text-5xl font-heading font-black text-brand-yellow tracking-tight group-hover:scale-105 transition-transform duration-200">
                    {stat.value}
                  </span>
                  <span className="block text-xs md:text-sm font-semibold tracking-wider text-white/95 uppercase font-sans">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PREMIUM CALL TO ACTION */}
      <section className="py-16 md:py-24 container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 rounded-3xl shadow-xl p-8 md:p-16 relative overflow-hidden group">
          {/* Subtle decorations */}
          <div className="absolute -left-12 -top-12 w-24 h-24 bg-brand-red/5 rounded-full blur-xl pointer-events-none" />
          <div className="absolute -right-12 -bottom-12 w-24 h-24 bg-brand-yellow/5 rounded-full blur-xl pointer-events-none" />

          <div className="space-y-6 relative z-10 flex flex-col items-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-red/10 text-brand-red dark:bg-brand-yellow/10 dark:text-brand-yellow text-xs font-bold font-mono tracking-widest uppercase">
              <Sparkles size={12} /> Transform Your Child's Future
            </span>

            <h2 className="text-3xl md:text-4xl font-heading font-black uppercase text-brand-dark dark:text-white leading-tight">
              Begin the Journey at ACHARIYA
            </h2>

            <p className="text-brand-dark/60 dark:text-brand-light/60 font-medium max-w-xl mx-auto leading-relaxed text-sm md:text-base">
              Join the growing community of new age parents who chose
              ACHARIYA&rsquo;s new age schooling for their children. Give your
              child the choice for world-class education.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <Button btnText="Select a Campus" link="/#find-campuses" />
              <Button
                btnText="Request Contact"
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
