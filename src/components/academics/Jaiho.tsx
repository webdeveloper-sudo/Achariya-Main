import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import jaihoImg from "@/assets/images/students/Hero-career-guide-1.jpg";
import { TrendingUp, Coins, Compass, Rocket } from "lucide-react";

export default function Jaiho() {
  return (
    <section id="jaiho" className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Text & Structured Info */}
        <div className="lg:col-span-7 space-y-6">
          <Heading
            smallTag="Future Leaders"
            title="JAIHO (Journey to Achieve, Inspire, Harness Opportunities)"
            subtitle="Nurturing Entrepreneurship & Financial Intelligence"
            tagColor="text-brand-magenta"
            titleColor="text-brand-dark dark:text-white"
            align="left"
          />

          <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
            <p>
              <strong>JAIHO (Journey to Achieve, Inspire, Harness Opportunities)</strong> is Achariya’s visionary 
              initiative aimed at nurturing entrepreneurship and financial intelligence among students from a 
              young age. Rooted in real-world learning, the <strong>JAIHO Clubs</strong> are embedded within our school 
              curriculum, providing weekly assignments and challenges that develop students’ business acumen, 
              leadership qualities, innovation mindset, and financial literacy. These activities encourage 
              students to think beyond textbooks, solve real-world problems, and even ideate micro-business models, 
              laying a strong foundation for entrepreneurial thinking during their formative years.
            </p>
            
            <p>
              At the college level, JAIHO takes a more structured and immersive approach. Our BBA students are 
              groomed through a dedicated <strong>&ldquo;JAIHO Batch&rdquo;</strong>, where they follow a specially curated 
              entrepreneurship curriculum combined with internship programs and startup mentoring. This curriculum 
              is supported by Achariya’s strong industry network, with experts guiding students on ideation, 
              business development, market research, and pitching. Students also get exposure through incubation 
              support, competitions, and real-time business model creation, preparing them not just for jobs but to 
              become job creators. JAIHO is not just a program—it’s a culture that instills self-belief, courage to 
              innovate, and the resilience to build.
            </p>
          </div>

          {/* School Level vs College Level cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            <div className="bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-5 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-brand-red">
                <Coins size={18} />
                <h4 className="font-heading font-bold text-xs uppercase tracking-wider">
                  School level Clubs
                </h4>
              </div>
              <p className="text-[11px] text-brand-dark/50 dark:text-brand-light/60 leading-relaxed font-medium">
                Weekly challenges and assignments focus on business fundamentals, budgeting, and solving community problems with micro-business models.
              </p>
            </div>
            
            <div className="bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-5 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-brand-magenta">
                <Rocket size={18} />
                <h4 className="font-heading font-bold text-xs uppercase tracking-wider">
                  College BBA Batches
                </h4>
              </div>
              <p className="text-[11px] text-brand-dark/50 dark:text-brand-light/60 leading-relaxed font-medium">
                Incubation support, real-time business pitches, startup mentorships, and internships in partnership with industry leaders.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: JAIHO Image Cover */}
        <div className="lg:col-span-5 w-full flex flex-col justify-center">
          <div className="relative group rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 p-3">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src={jaihoImg}
                alt="Achariya JAIHO Club Activity"
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-yellow font-mono">
                  Entrepreneurship Initiative
                </span>
                <h4 className="font-heading font-bold text-base uppercase leading-snug">
                  Nurturing Financial Intellect
                </h4>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
