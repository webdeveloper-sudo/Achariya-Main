import React from "react";
import Heading from "@/components/ui/Heading";
import FiveArtsVisual from "../FiveArtElements";
import { Brain, Smile, Activity, Compass, Flame, CheckCircle, ShieldAlert, Calendar } from "lucide-react";

export default function FiveArtsDetail() {
  const arts = [
    {
      title: "Meditation",
      subtitle: "The Art of Stillness & Awareness",
      desc: "Students are trained in age-appropriate meditation techniques like Golden Smile Meditation, breathing practices, body scans, and silent observation. Develops emotional regulation, inner calm, and concentration.",
      icon: <Smile className="w-5 h-5 text-amber-500" />
    },
    {
      title: "Mallakhamb",
      subtitle: "The Art of Body Balance & Discipline",
      desc: "This traditional Indian gymnastic art form builds core strength, agility, flexibility, and fearlessness. Students perform postures on vertical poles and ropes, developing physical excellence and mental control.",
      icon: <Flame className="w-5 h-5 text-brand-red" />
    },
    {
      title: "Yoga",
      subtitle: "The Art of Harmony & Energy",
      desc: "Yoga is interwoven into daily schooling through asanas, pranayama, and mudras that match each age group. Promotes postural health, breathing discipline, and a calm mind while instilling resilience.",
      icon: <Activity className="w-5 h-5 text-emerald-500" />
    },
    {
      title: "Silambam",
      subtitle: "The Art of Heritage & Self-Defense",
      desc: "An ancient Tamil martial art that develops reflexes, rhythm, coordination, and cultural pride. Students learn staff movements and defensive techniques, instilling self-control and confidence.",
      icon: <Compass className="w-5 h-5 text-brand-magenta" />
    },
    {
      title: "Chess",
      subtitle: "The Art of Mind Mastery & Strategy",
      desc: "A powerful tool to develop strategic thinking, patience, foresight, and decision-making. Starting from early grades, children are taught opening techniques and tactical play on real and digital boards.",
      icon: <Brain className="w-5 h-5 text-blue-500" />
    }
  ];

  const benefits = [
    "Improve academic focus and reduce distraction",
    "Sharpen emotional intelligence and empathy",
    "Build muscle memory, motor skills, and brain-body coordination",
    "Foster cultural pride, inner stability, and ethical strength",
    "Align students with higher levels of self-discipline and self-respect"
  ];

  const implementation = [
    "Delivered weekly by trained masters and coaches",
    "Performance rubrics and growth journals maintained",
    "Participation in school festivals, interschool meets, and 5 Arts Day",
    "Integrated into school schedule with non-academic grading",
    "Regular orientation for parents and teachers on its impact"
  ];

  return (
    <section id="five-arts" className="py-16 md:py-24 scroll-mt-20">
      
      {/* Intro text wrapper */}
      <div className="container mx-auto px-6 mb-12">
        <div className="max-w-4xl space-y-6">
          <Heading
            smallTag="Co-Curricular Lifelines"
            title="5 Arts Curriculum"
            subtitle="Balancing Body, Mind & Spirit Through Timeless Indian Wisdom"
            tagColor="text-brand-red dark:text-brand-yellow"
            titleColor="text-brand-dark dark:text-white"
            align="left"
          />

          <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
            <p>
              At Achariya, education is seen as a sacred journey of activating the whole being—not just the intellect. 
              The <strong>5 Arts Curriculum</strong> is one of the most profound and unique frameworks in our educational system, 
              designed to harmonize the physical, mental, emotional, and spiritual faculties of every learner. Inspired by 
              Indian traditions and rooted in modern pedagogy, the 5 Arts are not extracurriculars—they are co-curricular 
              lifelines that awaken focus, discipline, coordination, confidence, and clarity in our students.
            </p>
            <p>
              The 5 Arts are practiced across all levels—from Pre-primary to Higher Secondary—and are delivered through trained 
              masters, structured modules, and performance assessments. Each art is not taught in isolation but is connected 
              to the learner’s personal growth, academic performance, and character development. Together, they form the 
              spiritual spine of an Achariyan’s holistic education.
            </p>
          </div>
        </div>
      </div>

      {/* Grid of the 5 Arts */}
      <div className="container mx-auto px-6 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {arts.map((art, idx) => (
            <div 
              key={idx} 
              className="bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex gap-4"
            >
              <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-brand-dark/5 dark:bg-brand-dark/95 border border-brand-dark/5 dark:border-brand-dark/60 flex items-center justify-center">
                {art.icon}
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-brand-red dark:text-brand-yellow uppercase tracking-wider font-mono">
                  Art 0{idx + 1}
                </span>
                <h4 className="font-heading font-bold text-base text-brand-dark dark:text-white uppercase leading-snug">
                  {art.title}
                </h4>
                <span className="block text-xs font-semibold text-brand-dark/40 dark:text-brand-light/45 italic pb-1">
                  {art.subtitle}
                </span>
                <p className="text-xs text-brand-dark/50 dark:text-brand-light/60 leading-relaxed font-medium">
                  {art.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Embedded SVG/CSS Visual Block */}
      <div className="mb-16 border-t border-b border-brand-dark/5 dark:border-brand-dark/60 bg-white/20">
        <div className="container mx-auto px-0">
          <FiveArtsVisual />
        </div>
      </div>

      {/* Why they matter & Implementation Grid */}
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Why the 5 Arts Matter */}
          <div className="bg-brand-dark/5 dark:bg-brand-dark/90/40 border border-brand-dark/10 dark:border-brand-dark/50/80 p-6 md:p-8 rounded-3xl space-y-6">
            <h4 className="font-heading font-black text-sm uppercase tracking-wider text-brand-dark/80 dark:text-brand-light/90 border-b border-brand-dark/8 dark:border-brand-dark/50 pb-3 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500" />
              Why the 5 Arts Matter
            </h4>
            <ul className="space-y-3">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-brand-dark/60 dark:text-brand-light/60 font-medium">
                  <span className="text-brand-red text-base mt-0.5">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Implementation & Assessment */}
          <div className="bg-brand-dark/5 dark:bg-brand-dark/90/40 border border-brand-dark/10 dark:border-brand-dark/50/80 p-6 md:p-8 rounded-3xl space-y-6">
            <h4 className="font-heading font-black text-sm uppercase tracking-wider text-brand-dark/80 dark:text-brand-light/90 border-b border-brand-dark/8 dark:border-brand-dark/50 pb-3 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-brand-magenta" />
              Implementation & Assessment
            </h4>
            <ul className="space-y-3">
              {implementation.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-brand-dark/60 dark:text-brand-light/60 font-medium">
                  <span className="text-brand-magenta text-base mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Closing Quote */}
        <div className="text-center mt-12 max-w-2xl mx-auto border-t border-brand-dark/5 dark:border-brand-dark/60 pt-8">
          <p className="text-xs text-brand-dark/40 dark:text-brand-light/45 font-bold uppercase tracking-wider mb-2">Soul of Schooling</p>
          <p className="font-heading text-lg md:text-xl font-bold text-brand-dark dark:text-brand-light/90 italic">
            &ldquo;At Achariya, the 5 Arts are the soul of schooling. They prepare children not just for the exams of school — but for the tests of life, by nurturing a spirit that is strong, sharp, and serene.&rdquo;
          </p>
        </div>
      </div>

    </section>
  );
}
