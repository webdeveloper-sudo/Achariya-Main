"use client";

import React, { useState } from "react";
import Heading from "@/components/ui/Heading";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import { PhoneCall, Mail, ChevronDown, Clock, HelpCircle, MessageSquare } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: 1,
    question: "What is the age criteria for Montessori and CBSE school admissions?",
    answer: "For Pre-Montessori, the child should be 2+ years of age. For Montessori 1/LKG, the child should be 3+ years as of March 31st of the admission year. Standard CBSE criteria are followed for higher grades.",
  },
  {
    id: 2,
    question: "What is BMIT mapping and how is it used in education?",
    answer: "Brain Map profiling (BMIT) is a scientific technique to identify a student's Multiple Intelligence profile. We map natural inclinations (linguistic, logic, spatial, etc.) to customize mentorship and learning methods.",
  },
  {
    id: 3,
    question: "Does Achariya offer transport and hostel facilities?",
    answer: "Yes, we provide safe, GPS-tracked school buses covering all major regions in Puducherry, Cuddalore, Chennai, Erode, and Coimbatore. Boarding/Hostel options are available for boys and girls on select campuses.",
  },
  {
    id: 4,
    question: "How can I obtain a Transfer Certificate (TC) or grade cards?",
    answer: "Parents can submit a TC application through the school office or parent portal. Processing typically takes 7-10 working days, subject to all clearance certificates.",
  },
];

export default function HelpDeskPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Admissions",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleFAQ = (id: number) => {
    setOpenFAQ((prev) => (prev === id ? null : id));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", subject: "Admissions", message: "" });
    }, 600);
  };

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="Help Desk & Support" />

      {/* Grid: Form & FAQs */}
      <section className="py-16 container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Support Form */}
          <div className="lg:col-span-6 bg-white dark:bg-[#1a1a1a] rounded-2xl p-6 md:p-8 shadow-sm border border-brand-dark/5 dark:border-white/5 space-y-6">
            <div className="space-y-2">
              <Heading
                smallTag="reach out to us"
                title="Submit a Query"
                align="left"
              />
              <p className="font-sans text-sm text-brand-dark/65 dark:text-brand-light/65 leading-relaxed">
                Have questions about admissions, fees, transfer certificates, or curriculum details? Submit your enquiry below, and our support team will reply within 24 hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-500/10 border border-emerald-500/25 rounded-xl text-center space-y-3">
                <HelpCircle className="w-12 h-12 text-emerald-500 mx-auto" />
                <h4 className="font-heading font-black text-brand-dark dark:text-white uppercase text-base tracking-wide">
                  Enquiry Submitted
                </h4>
                <p className="font-sans text-sm text-brand-dark/70 dark:text-brand-light/70">
                  Thank you! Your query has been logged. We will contact you at the provided email/phone shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs font-bold text-brand-red dark:text-brand-yellow hover:underline uppercase tracking-wider"
                >
                  Submit another query
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-sans text-brand-dark dark:text-white">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-brand-dark/55 dark:text-brand-light/50">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-brand-light/20 dark:bg-brand-dark/30 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all duration-200"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-brand-dark/55 dark:text-brand-light/50">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-brand-light/20 dark:bg-brand-dark/30 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-brand-dark/55 dark:text-brand-light/50">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-brand-light/20 dark:bg-brand-dark/30 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all duration-200"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-brand-dark/55 dark:text-brand-light/50">
                    Department / Topic
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full bg-brand-light/20 dark:bg-brand-dark/30 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all duration-200 text-brand-dark/80 dark:text-white/80"
                  >
                    <option value="Admissions">Admissions Enquiry</option>
                    <option value="Certificates">Transfer Certificates / Admin</option>
                    <option value="Fee Details">Fee Structure</option>
                    <option value="Careers">Careers & Faculty Openings</option>
                    <option value="Other">General Feedback</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-brand-dark/55 dark:text-brand-light/50">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-brand-light/20 dark:bg-brand-dark/30 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-brand-red hover:bg-brand-red-dark text-white font-sans font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-250 cursor-pointer shadow-md hover:shadow-lg focus:outline-none"
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>

          {/* Right Column: FAQs & Direct Support */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <Heading
                smallTag="frequently asked queries"
                title="FAQ Help Desk"
                align="left"
              />

              <div className="space-y-3 font-sans">
                {faqs.map((faq) => {
                  const isOpen = openFAQ === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="bg-white dark:bg-[#1a1a1a] rounded-xl border border-brand-dark/5 dark:border-white/5 overflow-hidden transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleFAQ(faq.id)}
                        className="w-full flex items-center justify-between gap-4 p-4 text-left font-bold text-sm text-brand-dark dark:text-white focus:outline-none cursor-pointer hover:bg-brand-light/10 dark:hover:bg-white/2 transition-colors duration-150"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          size={16}
                          className={`flex-shrink-0 transition-transform duration-250 text-brand-dark/40 dark:text-white/40 ${
                            isOpen ? "rotate-180 text-brand-red dark:text-brand-yellow" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`
                          overflow-hidden transition-all duration-300
                          ${isOpen ? "max-h-[200px] border-t border-brand-dark/5 dark:border-white/5" : "max-h-0"}
                        `}
                      >
                        <p className="p-4 text-xs md:text-sm text-brand-dark/70 dark:text-brand-light/70 leading-relaxed bg-brand-light/5 dark:bg-white/1">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Direct Support Card */}
            <div className="bg-brand-dark text-white rounded-2xl p-6 border border-brand-yellow/10 space-y-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-red flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div>
                  <h4 className="font-heading font-black text-brand-yellow text-sm uppercase tracking-wider leading-none">
                    Support Hours
                  </h4>
                  <span className="text-[10px] text-white/50 block mt-1 font-mono uppercase font-bold">
                    Mon - Sat: 9:00 AM - 5:00 PM
                  </span>
                </div>
              </div>

              <div className="h-[1px] bg-white/10" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-white/40 block font-mono uppercase tracking-wider font-bold">
                    Toll-Free Helpline
                  </span>
                  <a
                    href="tel:18008906019"
                    className="text-sm font-sans font-bold hover:text-brand-yellow transition-colors duration-150 flex items-center gap-1.5"
                  >
                    <PhoneCall size={14} className="text-brand-red" />
                    1800 890 6019
                  </a>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-white/40 block font-mono uppercase tracking-wider font-bold">
                    Email Support
                  </span>
                  <a
                    href="mailto:admissions@achariya.org"
                    className="text-sm font-sans font-bold hover:text-brand-yellow transition-colors duration-150 flex items-center gap-1.5"
                  >
                    <Mail size={14} className="text-brand-red" />
                    admissions@achariya.org
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
