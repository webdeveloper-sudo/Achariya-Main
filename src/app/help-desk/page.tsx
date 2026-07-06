"use client";

import React, { useState } from "react";
import Heading from "@/components/ui/Heading";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import { HelpCircle } from "lucide-react";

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
  const [formData, setFormData] = useState({
    erpId: "",
    studentName: "",
    subject: "Admissions",
    message: "",
  });
  const [erpError, setErpError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "erpId") {
      setErpError("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // ERP ID validation
    const erp = formData.erpId.trim().toUpperCase();
    if (!erp.endsWith("_ASM") && !erp.endsWith("_OIS") && !erp.endsWith("_ABSM")) {
      setErpError("Must end with _ASM or _OIS (e.g. 20200001776_ASM).");
      return;
    }

    setSubmitting(true);
    // Simulate API submission
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      // Reset form
      setFormData({
        erpId: "",
        studentName: "",
        subject: "Admissions",
        message: "",
      });
    }, 800);
  };

  const handleClear = () => {
    setFormData({
      erpId: "",
      studentName: "",
      subject: "Admissions",
      message: "",
    });
    setErpError("");
  };

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="Help Desk & Support" />

      {/* Grid: Form */}
      <section className="py-16 max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Support Form Container */}
          <div className="lg:col-span-12 bg-white dark:bg-[#1a1a1a] rounded-2xl p-6 md:p-8 shadow-sm border border-brand-dark/5 dark:border-white/5 space-y-6">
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
                <HelpCircle className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
                <h4 className="font-heading font-black text-brand-dark dark:text-white uppercase text-base tracking-wide">
                  Enquiry Submitted
                </h4>
                <p className="font-sans text-sm text-brand-dark/70 dark:text-brand-light/70">
                  Thank you! Your query has been logged. We will contact you at the email/phone associated with your ERP account shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs font-bold text-brand-red dark:text-brand-yellow hover:underline uppercase tracking-wider cursor-pointer"
                >
                  Submit another query
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 font-sans text-brand-dark dark:text-white">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* ERP ID */}
                  <div className="space-y-1">
                    <label htmlFor="erpId" className="text-xs font-bold uppercase tracking-wider text-brand-dark/55 dark:text-brand-light/50 font-sans">
                      ERP ID *
                    </label>
                    <input
                      type="text"
                      id="erpId"
                      name="erpId"
                      placeholder="e.g. 20200001776_ASM"
                      required
                      value={formData.erpId}
                      onChange={handleInputChange}
                      className="w-full bg-brand-light/20 dark:bg-brand-dark/30 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all duration-200"
                    />
                    {erpError ? (
                      <p className="text-xs font-sans text-brand-red font-semibold mt-1">
                        {erpError}
                      </p>
                    ) : (
                      <p className="text-[11px] font-sans text-brand-dark/40 dark:text-brand-light/40 mt-1">
                        Must end with _ASM or _OIS (e.g. 20200001776_ASM).
                      </p>
                    )}
                  </div>

                  {/* Student Name */}
                  <div className="space-y-1">
                    <label htmlFor="studentName" className="text-xs font-bold uppercase tracking-wider text-brand-dark/55 dark:text-brand-light/50 font-sans">
                      Student Name *
                    </label>
                    <input
                      type="text"
                      id="studentName"
                      name="studentName"
                      placeholder="Enter Student Name"
                      required
                      value={formData.studentName}
                      onChange={handleInputChange}
                      className="w-full bg-brand-light/20 dark:bg-brand-dark/30 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1">
                  <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-brand-dark/55 dark:text-brand-light/50 font-sans">
                    Subject *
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

                {/* Message */}
                <div className="space-y-1">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-brand-dark/55 dark:text-brand-light/50 font-sans">
                    Your Message *
                  </label>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Include dates, teacher names, subject, or anything else relevant."
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      maxLength={1000}
                      className="w-full bg-brand-light/20 dark:bg-brand-dark/30 border border-brand-dark/10 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-red dark:focus:border-brand-yellow transition-all resize-none"
                    />
                    <div className="flex justify-between items-center text-[11px] font-sans text-brand-dark/40 dark:text-brand-light/40 mt-1">
                      <span>Replies usually arrive within one working day.</span>
                      <span className="font-mono">{formData.message.length} / 1000</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar actions */}
                <div className="pt-6 border-t border-brand-dark/5 dark:border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <p className="text-[11px] font-sans text-brand-dark/45 dark:text-brand-light/45 leading-relaxed text-center sm:text-left max-w-md">
                    By submitting, you agree to Achariya's privacy notice. We only use this information to respond to your query.
                  </p>
                  <div className="flex gap-3 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleClear}
                      className="flex-1 sm:flex-none px-6 py-2.5 border border-brand-dark/20 dark:border-white/20 text-brand-dark dark:text-white rounded-xl text-sm font-sans font-bold hover:bg-brand-dark/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      Clear
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 sm:flex-none px-8 py-2.5 bg-brand-red text-white hover:bg-brand-red-dark disabled:bg-brand-dark/10 dark:disabled:bg-brand-dark/85 disabled:text-brand-dark/40 disabled:cursor-not-allowed rounded-xl text-sm font-sans font-bold transition-all shadow-md hover:shadow-lg cursor-pointer"
                    >
                      {submitting ? "Sending…" : "Send query"}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>

        </div>
      </section>
    </main>
  );
}
