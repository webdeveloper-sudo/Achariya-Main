import React from "react";
import Heading from "@/components/ui/Heading";
import FiveArtsVisual from "../FiveArtElements";
import Image from "next/image";
import {
  Brain,
  Smile,
  Activity,
  Compass,
  Flame,
  CheckCircle,
  Calendar,
} from "lucide-react";
import mediImg from "@/assets/images/art-elements/medi.jpg";
import art1 from "@/assets/images/art-elements/art-1.png";
import art2 from "@/assets/images/art-elements/art-2.png";
import art3 from "@/assets/images/art-elements/art-3-1.png";
import art4 from "@/assets/images/art-elements/art-4.png";
import art5 from "@/assets/images/art-elements/art-5.png";

// Decorative offset image frame matching curriculum stage frames
const DecorativeImageFrame = ({ src, alt }: { src: any; alt: string }) => {
  return (
    <div className="relative p-6 w-full max-w-[560px] mx-auto group">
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

export default function FiveArtsDetail() {
  const arts = [
    {
      title: "Meditation",
      subtitle: "The Art of Stillness & Awareness",
      desc: "Students are trained in age-appropriate meditation techniques like Golden Smile Meditation, breathing practices, body scans, and silent observation. Develops emotional regulation, inner calm, and concentration.",
      image: art3,
    },
    {
      title: "Mallakhamb",
      subtitle: "The Art of Body Balance & Discipline",
      desc: "This traditional Indian gymnastic art form builds core strength, agility, flexibility, and fearlessness. Students perform postures on vertical poles and ropes, developing physical excellence and mental control.",
      image: art1,
    },
    {
      title: "Yoga",
      subtitle: "The Art of Harmony & Energy",
      desc: "Yoga is interwoven into daily schooling through asanas, pranayama, and mudras that match each age group. Promotes postural health, breathing discipline, and a calm mind while instilling resilience.",
      image: art2,
    },
    {
      title: "Silambam",
      subtitle: "The Art of Heritage & Self-Defense",
      desc: "An ancient Tamil martial art that develops reflexes, rhythm, coordination, and cultural pride. Students learn staff movements and defensive techniques, instilling self-control and confidence.",
      image: art4,
    },
    {
      title: "Chess",
      subtitle: "The Art of Mind Mastery & Strategy",
      desc: "A powerful tool to develop strategic thinking, patience, foresight, and decision-making. Starting from early grades, children are taught opening techniques and tactical play on real and digital boards.",
      image: art5,
    },
  ];

  const benefits = [
    "Improve academic focus and reduce distraction",
    "Sharpen emotional intelligence and empathy",
    "Build muscle memory, motor skills, and brain-body coordination",
    "Foster cultural pride, inner stability, and ethical strength",
    "Align students with higher levels of self-discipline and self-respect",
  ];

  const implementation = [
    "Delivered weekly by trained masters and coaches",
    "Performance rubrics and growth journals maintained",
    "Participation in school festivals, interschool meets, and 5 Arts Day",
    "Integrated into school schedule with non-academic grading",
    "Regular orientation for parents and teachers on its impact",
  ];

  return (
    <section id="five-arts" className="py-16 md:py-24 scroll-mt-20">
      {/* Intro text wrapper (styled into a two-column layout) */}
      <div className="container mx-auto px-6 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Content column */}
          <div className="lg:col-span-6 space-y-6">
            <Heading
              smallTag="Co-Curricular Lifelines"
              title="5 Arts Curriculum"
              subtitle="Balancing Body, Mind & Spirit Through Timeless Indian Wisdom"
              tagColor="text-brand-red dark:text-brand-yellow"
              titleColor="text-brand-dark dark:text-white"
              align="left"
            />

            <div className="space-y-4 text-brand-dark/70 dark:text-brand-light/80 font-medium leading-relaxed text-sm md:text-base">
              <p>
                At Achariya, education is seen as a sacred journey of activating
                the whole being—not just the intellect. The{" "}
                <strong>5 Arts Curriculum</strong> is one of the most profound
                and unique frameworks in our educational system, designed to
                harmonize the physical, mental, emotional, and spiritual
                faculties of every learner. Inspired by Indian traditions and
                rooted in modern pedagogy, the 5 Arts are not
                extracurriculars—they are co-curricular lifelines that awaken
                focus, discipline, coordination, confidence, and clarity in our
                students.
              </p>
              <p>
                The 5 Arts are practiced across all levels—from Pre-primary to
                Higher Secondary—and are delivered through trained masters,
                structured modules, and performance assessments. Each art is not
                taught in isolation but is connected to the learner’s personal
                growth, academic performance, and character development.
                Together, they form the spiritual spine of an Achariyan’s
                holistic education.
              </p>
            </div>
          </div>

          {/* Right Image column */}
          <div className="lg:col-span-6 flex justify-center">
            <DecorativeImageFrame
              src={mediImg}
              alt="Golden Smile Meditation at Achariya"
            />
          </div>
        </div>
      </div>
      {/* Embedded SVG/CSS Visual Block */}
      <div className="mb-16 border-t border-b border-brand-dark/5 dark:border-white/10 bg-white/20 dark:bg-white/5 py-4">
        <div className="container mx-auto px-0">
          <FiveArtsVisual />
        </div>
      </div>

      {/* Grid of the 5 Arts */}
      <div className="container mx-auto px-6 ">
        <div className="flex flex-wrap justify-center gap-6">
          {arts.map((art, idx) => (
            <div
              key={idx}
              className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-gradient-to-br from-brand-red to-brand-red-dark border border-white/10 rounded-xl p-8 py-12 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center justify-start"
            >
              {/* Centered Top Image */}
              <div className="w-20 h-20 mb-6 flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-full p-2.5 border border-white/20">
                <Image
                  src={art.image}
                  alt={art.title}
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-bold text-brand-yellow uppercase tracking-widest font-mono">
                  Art 0{idx + 1}
                </span>
                <h4 className="font-heading font-bold text-lg md:text-xl text-white uppercase leading-snug">
                  {art.title}
                </h4>
                <span className="block text-[13px] font-semibold text-brand-light/80 italic pb-2">
                  {art.subtitle}
                </span>
                <p className="text-[14px] text-brand-light/70 leading-relaxed font-medium">
                  {art.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

   
    </section>
  );
}
