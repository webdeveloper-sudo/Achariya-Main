import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import { Sparkles, Play, Award, Compass, Heart } from "lucide-react";
import methodologyImg from "@/assets/images/methodolgy/Methodology-Learning-Styles.jpg";

export default function Methodology() {
  const iconRoles = [
    { name: "Initiator", role: "Triggers new ideas and sets projects in motion." },
    { name: "Influencer", role: "Inspires peers and guides collaboration." },
    { name: "Innovator", role: "Applies design thinking to solve complex problems." },
    { name: "Imaginator", role: "Visualizes creative solutions beyond constraints." },
    { name: "Impact Creator", role: "Delivers tangible, positive community outcomes." }
  ];

  return (
    <section id="methodology" className="py-16 md:py-24 border-t border-brand-dark/5 dark:border-brand-dark/60 bg-brand-dark/5/20 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Premium Image & ICON Roles */}
          <div className="lg:col-span-5 space-y-6 order-last lg:order-first">
            <div className="relative group rounded-3xl overflow-hidden shadow-xl bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 p-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src={methodologyImg}
                  alt="Achariya Learning Styles & Methodology"
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-yellow font-mono">
                    3D Learning Cycle
                  </span>
                  <h4 className="font-heading font-bold text-base uppercase leading-snug">
                    Digital • Direct • Delivery
                  </h4>
                </div>
              </div>
            </div>

            {/* Interactive ICON Roles box */}
            <div className="bg-white dark:bg-brand-dark/90/60 border border-brand-dark/8 dark:border-brand-dark/50/80 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-heading font-black text-sm uppercase tracking-wider text-brand-dark/80 dark:text-brand-light/90 border-b border-brand-dark/5 dark:border-brand-dark/50 pb-2 flex items-center gap-2">
                <Compass className="w-4 h-4 text-brand-red animate-spin-slow" />
                ICON-Based Learning Roles
              </h3>
              
              <div className="space-y-3">
                {iconRoles.map((role, idx) => (
                  <div key={idx} className="flex items-start gap-3 group">
                    <span className="w-5 h-5 rounded-full bg-brand-red/10 text-brand-red text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-brand-red group-hover:text-white transition-colors duration-200">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-brand-dark/70 dark:text-brand-light/90 uppercase tracking-wide">
                        {role.name}
                      </h4>
                      <p className="text-[11px] text-brand-dark/40 dark:text-brand-light/45 font-medium">
                        {role.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Copy & Details */}
          <div className="lg:col-span-7 space-y-6">
            <Heading
              smallTag="Our Pedagogy"
              title="Methodology & Learning Styles"
              tagColor="text-brand-red dark:text-brand-yellow"
              titleColor="text-brand-dark dark:text-white"
              align="left"
            />

            <div className="space-y-6 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
              <p>
                The Achariya methodology is deeply rooted in holistic and futuristic education that nurtures the 
                body, mind, and spirit of every learner. At its core, Achariya believes in individualized learning paths, 
                recognizing that each child has a unique potential and learning style. The pedagogy blends traditional 
                Indian wisdom with modern scientific approaches, fostering a values-based environment where students 
                not only gain knowledge but also learn to apply it with wisdom, responsibility, and creativity. 
                Daily rituals like <span className="text-brand-red font-semibold">Golden Smile Meditation</span>, 
                <em> WOW Practices</em>, and <em>Power Teaching</em> set a reflective tone that enhances focus and emotional well-being.
              </p>

              <p>
                Achariya’s learning styles framework respects the diversity of intelligences in students by incorporating 
                <strong> visual, auditory, kinesthetic, and experiential modalities</strong>. Students engage in 
                <strong> ICON-based learning</strong>, where they cycle through roles like Initiator, Influencer, Innovator, 
                Imaginator, and Impact Creator. This role-based learning approach encourages leadership, collaboration, 
                design thinking, and problem-solving. Each ICON role has a corresponding lab to facilitate practical 
                application, turning theories into tangible outcomes and promoting metacognition and higher-order thinking.
              </p>

              <p>
                The institution’s methodology is powered by <strong>3D Learning</strong>—a tripartite strategy involving 
                <strong> Digital Learning, Direct Teaching, and Delivery with Task-Based Outcomes</strong>. Whether through 
                interactive smartboards, immersive projects, robotics labs, or field explorations, students are always 
                engaged in learning-by-doing. Learning tools like <em>My Habit-o-Meter</em>, <em>Smart Goal Sheets</em>, and 
                custom ACHARIYA fonts build personal accountability and self-discipline. Simultaneously, Achariya’s 
                commitment to 21st-century skills is reinforced through programs like SWOT Analysis, Career Prep, and ICT Integration.
              </p>

              <p>
                Finally, Achariya ensures that emotional, spiritual, and social intelligences are not sidelined. 
                Through programs like <em>Happy Parenting</em>, <em>Spiral Learning</em>, and <em>Kingdom Concepts</em>, a 
                nurturing ecosystem is built, encouraging both students and parents to participate in the journey of 
                growth. The result is not just academic excellence, but a deeply rooted confidence and clarity in learners, 
                enabling them to become life-ready citizens who can thrive in a global world while staying anchored in Indian values.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
