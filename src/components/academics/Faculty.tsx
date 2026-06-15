import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import facultyImg from "@/assets/images/campus/Faculty-1.jpg";
import { UserCheck, Award, Heart, CheckCircle2 } from "lucide-react";

export default function Faculty() {
  const highlights = [
    { title: "20+ Years Loyality", desc: "Many of our mentors have been with ACHARIYA for over two decades.", icon: <UserCheck className="w-5 h-5 text-brand-red" /> },
    { title: "MI Certified Educators", desc: "Every teacher is trained extensively in Multiple Intelligence frameworks.", icon: <Award className="w-5 h-5 text-brand-magenta" /> },
    { title: "Upskilling Programs", desc: "Continuous training in emotional intelligence and student psychology.", icon: <Heart className="w-5 h-5 text-brand-gold" /> }
  ];

  return (
    <section id="faculty" className="py-16 md:py-24 border-t border-brand-dark/5 dark:border-brand-dark/60 bg-brand-dark/5/20 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Faculty Image */}
          <div className="lg:col-span-5 w-full flex flex-col justify-center">
            <div className="relative group rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-brand-dark/90 border border-brand-dark/8 dark:border-brand-dark/50 p-3">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src={facultyImg}
                  alt="ACHARIYA Faculty and Mentors"
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-yellow font-mono">
                    Professional Educators
                  </span>
                  <h4 className="font-heading font-bold text-base uppercase leading-snug">
                    Sculptors of Character & Capability
                  </h4>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Copy */}
          <div className="lg:col-span-7 space-y-6">
            <Heading
              smallTag="Life Mentors"
              title="Dedicated Faculty & Torchbearers"
              tagColor="text-brand-red"
              titleColor="text-brand-dark dark:text-white"
              align="left"
            />
            
            <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed text-sm md:text-base">
              <p>
                At Achariya, our teachers are more than educators — they are <strong>lifelong mentors, value carriers, 
                and torchbearers of transformation</strong>. With a strong foundation built on academic integrity, 
                human values, and cultural alignment, our faculty forms the heartbeat of the institution. What makes 
                them exceptional is not just their subject mastery, but their unwavering dedication to evolve continuously, 
                both as professionals and as compassionate role models. Many of our teachers have been with us for over two 
                decades, and yet, they remain at the forefront of modern pedagogy, technological integration, and 
                industry-aligned practices — proving that true educators never stop learning.
              </p>
              
              <p>
                Achariya invests heavily in <strong>teacher upskilling programs</strong>, from national workshops and 
                certifications to life skill enhancement and value-based training, ensuring every teacher is empowered 
                to deliver not just knowledge, but inspiration and life lessons. Through structured programs in classroom 
                innovation, emotional intelligence, student psychology, and blended learning, our teachers internalize 
                the vision of nurturing confident, curious, and value-driven learners. They embrace change, embody empathy, 
                and deliver excellence daily — making them not just facilitators of curriculum, but sculptors of character 
                and capability.
              </p>
            </div>

            {/* Bullets/Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-brand-dark/5 dark:border-brand-dark/50">
              {highlights.map((h, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/5 dark:border-brand-dark/50 flex items-center justify-center">
                      {h.icon}
                    </div>
                    <h5 className="font-heading font-bold text-xs uppercase tracking-wide text-brand-dark dark:text-brand-light/90">
                      {h.title}
                    </h5>
                  </div>
                  <p className="text-[11px] text-brand-dark/40 dark:text-brand-light/45 font-medium leading-relaxed">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
