import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import { Brain, BookOpen, GraduationCap } from "lucide-react";
import academicOverviewImg from "@/assets/images/academics/Academis-Overview.jpg";

export default function Overview() {
  return (
    <section id="overview" className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Text Content */}
        <div className="lg:col-span-7 space-y-6">
          <Heading
            smallTag="Academic Core"
            title="Building Confident & Skilled Learners"
            tagColor="text-brand-red dark:text-brand-yellow"
            titleColor="text-brand-dark dark:text-white"
            align="left"
          />
          
          <div className="space-y-6 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
            <p>
              Achariya World Class Education stands at the forefront of innovative pedagogy, integrating 
              <strong> Multiple Intelligence (MI) theory</strong> and <strong>Brain Mapping Intelligence Tests (BMIT)</strong> to 
              tailor education to each student’s unique cognitive profile. This personalized approach 
              ensures that learners are not only academically proficient but also emotionally and socially 
              adept. By recognizing and nurturing diverse intelligences, Achariya fosters an environment 
              where students can thrive in their areas of strength while developing holistically.
            </p>
            
            <p>
              Central to Achariya’s academic framework is the proprietary <strong>MiWay curriculum</strong>, developed in 
              collaboration with <strong>MIWAY Publishing</strong>. This curriculum is designed to align with MI principles, 
              offering a blend of traditional and contemporary learning materials that cater to various learning 
              styles. The MiWay books are a testament to this approach, providing content that is both engaging 
              and educational, ensuring that students are equipped with the necessary skills to navigate the 
              complexities of the modern world.
            </p>
            
            <p>
              Achariya’s commitment to excellence is further reflected in its state-of-the-art infrastructure and 
              a team of dedicated educators trained in MI methodologies. The institution’s emphasis on continuous 
              professional development ensures that teaching practices remain dynamic and responsive to the evolving 
              educational landscape. By fostering a culture of innovation and inclusivity, Achariya not only meets 
              but exceeds the standards set by top educational institutions in India, positioning itself as a leader 
              in delivering holistic and future-ready education.
            </p>
          </div>
        </div>

        {/* Right Column: Premium Image Card */}
        <div className="lg:col-span-5 w-full flex flex-col justify-center">
          <div className="relative group rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 p-3 transition-transform duration-500 hover:scale-[1.01]">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={academicOverviewImg}
                alt="Achariya Academics Overview"
                className="object-cover w-full h-full transition-transform duration-750 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-red text-[10px] font-bold uppercase tracking-wider">
                  <Brain className="w-3 h-3" /> MI Technology
                </span>
                <p className="text-sm font-semibold font-heading uppercase tracking-wide">
                  Intelligence-Based Education
                </p>
              </div>
            </div>
            
            {/* Content highlights below image */}
            <div className="p-4 grid grid-cols-2 gap-4 divide-x divide-brand-dark/5 dark:divide-brand-dark/20">
              <div className="flex flex-col items-center text-center p-2">
                <BookOpen className="w-5 h-5 text-brand-red mb-1.5" />
                <span className="text-xs font-bold text-brand-dark/40 font-mono uppercase">Curriculum</span>
                <span className="text-sm font-semibold text-brand-dark/80 dark:text-brand-light/90">MiWay Framework</span>
              </div>
              <div className="flex flex-col items-center text-center p-2 pl-4">
                <GraduationCap className="w-5 h-5 text-brand-magenta mb-1.5" />
                <span className="text-xs font-bold text-brand-dark/40 font-mono uppercase">Goal</span>
                <span className="text-sm font-semibold text-brand-dark/80 dark:text-brand-light/90">Holistic Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
