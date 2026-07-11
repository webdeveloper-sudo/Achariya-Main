"use client";

import React, { useState } from "react";
import faqImage from "@/assets/images/campus/Achariya-College.jpg";
import Heading from "../ui/Heading";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqProps {
  faqData?: FaqItem[];
}

const defaultFaqData = [
  {
    question: "What is the admission procedure at ACHARIYA?",
    answer: "Admissions can be initiated by filling out the online enquiry form on our website or by visiting the respective campus office directly. Once the enquiry is received, our admissions team will guide you through the stage-specific interaction and documentation process.",
  },
  {
    question: "What curriculum does ACHARIYA offer?",
    answer: "ACHARIYA offers world-class academic paths, including CBSE (Central Board of Secondary Education) and state board curriculums, designed to provide both local relevance and global standard competencies.",
  },
  {
    question: "What makes ACHARIYA's Montessori model unique?",
    answer: "Our pre-primary education is built on the scientific Montessori model. It emphasizes self-directed activity, hands-on learning, and collaborative play, enabling toddlers to build self-help skills and organic confidence.",
  },
  {
    question: "Does the campus provide secure transport facilities?",
    answer: "Yes, we operate a fleet of GPS-tracked school buses covering key residential areas. Every bus is operated by verified drivers and accompanied by a chaperone to ensure child safety during pick-ups and drops.",
  },
  {
    question: "How does ACHARIYA integrate co-curricular activities?",
    answer: "We feature various clubs and sports academies including classical/western music, dance, coding, robotics, martial arts, track athletics, and weekly yoga sessions to foster well-rounded student development.",
  },
];

const Faq: React.FC<FaqProps> = ({ faqData }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const displayFaqs = faqData && faqData.length > 0 ? faqData : defaultFaqData;

  return (
    <div>
      {/* FAQ SECTION (TWO GRID LAYOUT MATCHING CHIEF MENTOR STYLE) */}
      <section id="faqs" className="py-16 md:py-24 container mx-auto px-6 bg-transparent scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Image Section */}
          <div className="lg:col-span-6 w-full flex flex-col justify-center">
            <div
              className="w-full h-full min-h-[350px] lg:min-h-0 relative bg-brand-dark/10 overflow-hidden shadow-2xl transition-all duration-300"
              style={{ borderRadius: "16px" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={faqImage.src}
                alt="Achariya Campus Building"
                className="object-cover w-full h-full absolute inset-0 transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column: FAQ Accordion Section */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <Heading
              smallTag="got questions?"
              title="Frequently Asked Questions"
              align="right"
            />
            
            <div className="space-y-4">
              {displayFaqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-brand-dark/8 dark:border-brand-dark/50 rounded-md overflow-hidden bg-white dark:bg-brand-dark/90 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex justify-between items-center px-6 py-4.5 text-left font-heading font-bold text-sm md:text-base text-brand-dark dark:text-brand-light/95 hover:bg-brand-dark/5 dark:hover:bg-brand-dark/80/50 transition-colors cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span>{item.question}</span>
                      <span className="ml-4 flex-shrink-0 text-brand-red transition-transform duration-300">
                        {isOpen ? (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                          </svg>
                        )}
                      </span>
                    </button>
                    <div
                      className={`transition-all duration-300 ease-in-out overflow-hidden ${
                        isOpen ? "max-h-[300px] border-t border-brand-dark/5 dark:border-brand-dark/50/50" : "max-h-0"
                      }`}
                    >
                      <div className="px-6 py-4 text-xs md:text-sm text-brand-dark/50 dark:text-brand-light/60 font-medium leading-relaxed">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Faq;
