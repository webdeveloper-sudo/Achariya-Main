"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from "next/image";
import Heading from '@/components/ui/Heading';

interface TestimonialsProps {
  content?: Record<string, string>;
}

const Testimonials = ({ content = {} }: TestimonialsProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsVisible, setItemsVisible] = useState(3);

  const getContent = (key: string, fallback: string = "") => {
    return content[key] || fallback;
  };

  const testimonials = [
    {
      name: getContent("testimonial1_name", "Arjun"),
      role: getContent("testimonial1_role", "Parent of Grade 3 Student"),
      text: getContent(
        "testimonial1_text",
        "MIWAY Books have completely transformed how my son approaches learning. He no longer just memorizes; he truly understands the 'why' behind every concept. The cognitive growth I've seen is remarkable.",
      ),
      rating: 5,
    },
    {
      name: getContent("testimonial2_name", "Kavitha"),
      role: getContent("testimonial2_role", "Parent of Pre-Primary Student"),
      text: getContent(
        "testimonial2_text",
        "The sensory-based approach in the Pre-Primary modules is genius. My daughter is so engaged with the tactile elements and visual storytelling. It's the first time she's genuinely excited about books.",
      ),
      rating: 5,
    },
    {
      name: getContent("testimonial3_name", "Murugan"),
      role: getContent("testimonial3_role", "Parent of Grade 7 Student"),
      text: getContent(
        "testimonial3_text",
        "As a parent, I was always looking for something that goes beyond the standard curriculum. MIWAY's focus on neural pathways and critical thinking is exactly what the modern education system needs.",
      ),
      rating: 5,
    },
    {
      name: getContent("testimonial4_name", "Latha"),
      role: getContent("testimonial4_role", "Parent of Grade 5 Student"),
      text: getContent(
        "testimonial4_text",
        "The Mastery Spiral methodology is a game-changer. I've noticed my child retaining information much longer because concepts are revisited with increasing complexity. It builds real confidence.",
      ),
      rating: 5,
    },
    {
      name: getContent("testimonial5_name", "Kumar"),
      role: getContent("testimonial5_role", "Parent of Grade 2 Student"),
      text: getContent(
        "testimonial5_text",
        "The quality of the materials and the depth of the research behind MIWAY are evident in every page. It's not just a book series; it's a complete brain-development ecosystem.",
      ),
      rating: 5,
    },
    {
      name: getContent("testimonial6_name", "Priya"),
      role: getContent("testimonial6_role", "Parent of Grade 4 Student"),
      text: getContent(
        "testimonial6_text",
        "I am amazed at how MIWAY simplifies complex topics through visual mapping. My child's spatial intelligence has improved significantly, and her problem-solving skills are now far beyond her age.",
      ),
      rating: 5,
    },
  ];

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsVisible(1);
      } else if (window.innerWidth < 1024) {
        setItemsVisible(2);
      } else {
        setItemsVisible(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = testimonials.length - itemsVisible;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <section className="py-16 md:py-24 bg-brand-light/10 dark:bg-brand-dark/10 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
        <div
          className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_2px_2px,currentColor_1px,transparent_0)] bg-[size:40px_40px] text-brand-dark dark:text-brand-light"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
          <div className="max-w-2xl">
            <Heading
              smallTag={getContent("testimonial_tag", "Parental Voices")}
              title={getContent("testimonial_title", "Voices of Transformation")}
              subtitle={getContent("testimonial_desc", "Real stories from parents who have witnessed the cognitive evolution of their children.")}
              align="left"
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-brand-dark/10 dark:border-brand-light/10 flex items-center justify-center text-brand-dark dark:text-brand-light hover:bg-brand-red hover:text-white dark:hover:bg-brand-red dark:hover:border-brand-red hover:border-brand-red transition-all duration-300 shadow-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-brand-dark/10 dark:border-brand-light/10 flex items-center justify-center text-brand-dark dark:text-brand-light hover:bg-brand-red hover:text-white dark:hover:bg-brand-red dark:hover:border-brand-red hover:border-brand-red transition-all duration-300 shadow-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden -mx-4">
          <motion.div
            className="flex"
            animate={{ x: `-${currentIndex * (100 / itemsVisible)}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
            {testimonials.map((testimonial, i) => (
              <div key={i} className="flex-shrink-0 px-4" style={{ width: `${100 / itemsVisible}%` }}>
                <div className="relative p-8 h-full flex flex-col rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 bg-white dark:bg-brand-dark/80 shadow-md hover:shadow-lg hover:border-brand-red/20 dark:hover:border-brand-yellow/20 transition-all duration-500 group overflow-hidden">
                  {/* Quote Icon */}
                  <div className="absolute top-6 right-6 text-brand-dark/5 dark:text-brand-light/5 group-hover:text-brand-red/10 dark:group-hover:text-brand-yellow/10 transition-colors duration-500">
                    <Quote size={50} strokeWidth={1} />
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, idx) => (
                      <Star
                        key={idx}
                        size={14}
                        className="fill-brand-gold text-brand-gold"
                      />
                    ))}
                  </div>

                  <p className="text-sm md:text-base text-brand-dark/80 dark:text-brand-light/90 font-sans mb-6 leading-relaxed italic flex-1">
                    &quot;{testimonial.text}&quot;
                  </p>

                  <div className="mt-auto flex items-center gap-4 pt-4 border-t border-brand-dark/5 dark:border-brand-light/5">
                    <div className="w-10 h-10 rounded-full bg-brand-red text-white flex items-center justify-center font-bold text-lg overflow-hidden relative shadow-sm">
                      {getContent(`testimonial${i + 1}_image`) ? (
                        <Image 
                          src={getContent(`testimonial${i + 1}_image`)} 
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        testimonial.name?.charAt(0)
                      )}
                    </div>
                    <div>
                      <h4 className="font-heading font-black text-brand-dark dark:text-brand-light text-sm uppercase tracking-wide">
                        {testimonial.name}
                      </h4>
                      <p className="text-[10px] font-semibold text-brand-dark/50 dark:text-brand-light/50 uppercase tracking-widest">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Border Accent */}
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-brand-red dark:bg-brand-yellow group-hover:w-full transition-all duration-700" />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
