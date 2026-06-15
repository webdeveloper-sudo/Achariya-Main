"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import logo from "@/assets/images/achariya-logos/Achariya-Logo-01.png";
import { 
  Mail, 
  PhoneCall, 
  ChevronDown, 
  ChevronRight, 
  School, 
  Sparkles, 
  BookOpen, 
  Compass, 
  Briefcase,
  ArrowRight
} from "lucide-react";
import { allSchoolsData } from "@/data/allSchoolsData";
import { slugify } from "@/utils/slugify";

// Group schools by State and District for menu rendering
const groupedSchools = allSchoolsData.reduce((acc, school) => {
  const state = school.state || "Tamil Nadu";
  const district = school.district || "Chennai";
  if (!acc[state]) acc[state] = {};
  if (!acc[state][district]) acc[state][district] = [];
  acc[state][district].push(school);
  return acc;
}, {} as Record<string, Record<string, typeof allSchoolsData>>);


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMobileMenus, setOpenMobileMenus] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMobileMenu = (key: string) => {
    setOpenMobileMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <>
      {/* Top Bar Contacts */}
      <div
        className={`w-full ${!scrolled ? "bg-brand-red-dark text-brand-light" : "bg-brand-red-dark/95 backdrop-blur-sm text-brand-light border-b border-white/5"} py-3 transition-all duration-300`}
      >
        <div className="container mx-auto px-6 flex flex-wrap justify-between md:justify-end items-center gap-y-2 text-xs md:text-sm font-medium">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <PhoneCall size={15} />
              <a
                className="hover:text-brand-yellow hover:underline underline-offset-4 transition duration-200"
                href="tel:18008906019"
              >
                1800 890 6019 (Toll Free)
              </a>
            </div>
            <div className="hidden sm:inline text-white/30">/</div>
            <div className="flex items-center gap-2">
              <a
                className="hover:text-brand-yellow hover:underline underline-offset-4 transition duration-200"
                href="tel:6232396232"
              >
                +91 62323 96232
              </a>
            </div>
          </div>
          <div className="hidden md:inline mx-4 text-white/30">|</div>
          <div className="flex items-center gap-2">
            <Mail size={15} />
            <a
              className="hover:text-brand-yellow hover:underline underline-offset-4 transition duration-200"
              href="mailto:admissions@achariya.org"
            >
              admissions@achariya.org
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar Header */}
      <nav
        className={`${
          !scrolled 
            ? "bg-white/95 dark:bg-brand-dark/95/95 md:bg-white/20 md:dark:bg-brand-dark/90/20 text-brand-dark dark:text-brand-light" 
            : "bg-brand-red-dark text-brand-light shadow-lg border-b border-brand-red/10"
        } py-3.5 sticky top-0 z-[40] transition-all duration-300 backdrop-blur-md`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Left Side: Logo */}
          <a href="/" className="hover:scale-105 transition-transform duration-250 flex items-center">
            <Image 
              src={logo} 
              width={75} 
              height={75}
              alt="Achariya Logo" 
              className={`rounded-lg p-0.5 bg-white shadow-md transition-all duration-300 ${!scrolled ? "border border-brand-dark/5" : "border border-brand-yellow/30"}`} 
            />
          </a>

          {/* Center Side: Nav Menu Items (Desktop only) */}
          <div className="hidden md:flex items-center gap-6 xl:gap-8">
            
            {/* Home */}
            <a
              href="/"
              className={`relative py-2 font-sans text-[15px] xl:text-[16px] font-bold tracking-wide transition-colors duration-300 group ${
                !scrolled ? "text-brand-dark hover:text-brand-red dark:text-brand-light" : "text-brand-light hover:text-brand-yellow"
              }`}
            >
              Home
              <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${!scrolled ? "bg-brand-red" : "bg-brand-yellow"}`}></span>
            </a>

            {/* Why Achariya */}
            <a
              href="/why-achariya"
              className={`relative py-2 font-sans text-[15px] xl:text-[16px] font-bold tracking-wide transition-colors duration-305 group ${
                !scrolled ? "text-brand-dark hover:text-brand-red dark:text-brand-light" : "text-brand-light hover:text-brand-yellow"
              }`}
            >
              Why Achariya
              <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${!scrolled ? "bg-brand-red" : "bg-brand-yellow"}`}></span>
            </a>

            {/* Beyond Academics Dropdown (Mega Menu) */}
            <div className="relative group py-2">
              <button
                className={`flex items-center gap-1 font-sans text-[15px] xl:text-[16px] font-bold tracking-wide transition-colors duration-300 cursor-pointer ${
                  !scrolled ? "text-brand-dark hover:text-brand-red dark:text-brand-light" : "text-brand-light hover:text-brand-yellow"
                }`}
              >
                Beyond Academics
                <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180" />
              </button>
              
              {/* Mega Menu Dropdown Box */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[650px] bg-white dark:bg-brand-dark/90 border border-brand-dark/10/80 dark:border-brand-dark/50/80 shadow-2xl rounded-2xl p-6 grid grid-cols-3 gap-6 transition-all duration-300 transform origin-top scale-95 opacity-0 invisible group-hover:scale-100 group-hover:opacity-100 group-hover:visible z-50">
                
                {/* Column 1: General Activities */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-brand-dark/5 dark:border-brand-dark/50 pb-2">
                    <Compass className="w-4 h-4 text-brand-red" />
                    <span className="text-[12px] font-bold text-brand-dark/40 dark:text-brand-light/45 uppercase tracking-wider font-mono">Overview & Arts</span>
                  </div>
                  <div className="flex flex-col space-y-2.5">
                    <a href="/beyond-academics#five-arts" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Overview
                    </a>
                    <a href="/beyond-academics#infrastructure" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Sports
                    </a>
                    <a href="/beyond-academics#five-arts" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      5 Arts Curriculum
                    </a>
                    <a href="/beyond-academics#community-service" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Community Service
                    </a>
                  </div>
                </div>

                {/* Column 2: Infrastructure */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-brand-dark/5 dark:border-brand-dark/50 pb-2">
                    <School className="w-4 h-4 text-brand-magenta" />
                    <span className="text-[12px] font-bold text-brand-dark/40 dark:text-brand-light/45 uppercase tracking-wider font-mono">Infrastructure</span>
                  </div>
                  <div className="flex flex-col space-y-2.5">
                    <a href="/beyond-academics#hostel" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Hostel
                    </a>
                    <a href="/beyond-academics#transport" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Transport
                    </a>
                  </div>
                </div>

                {/* Column 3: Celebration */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-brand-dark/5 dark:border-brand-dark/50 pb-2">
                    <Sparkles className="w-4 h-4 text-brand-gold" />
                    <span className="text-[12px] font-bold text-brand-dark/40 dark:text-brand-light/45 uppercase tracking-wider font-mono">Celebration</span>
                  </div>
                  <div className="flex flex-col space-y-2.5">
                    <a href="/#gallery" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Citation Days
                    </a>
                    <a href="/#contact" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Alumni Meet
                    </a>
                    <a href="/why-achariya" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Maha Shambala
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Academics Dropdown (Mega Menu) */}
            <div className="relative group py-2">
              <button
                className={`flex items-center gap-1 font-sans text-[15px] xl:text-[16px] font-bold tracking-wide transition-colors duration-300 cursor-pointer ${
                  !scrolled ? "text-brand-dark hover:text-brand-red dark:text-brand-light" : "text-brand-light hover:text-brand-yellow"
                }`}
              >
                Academics
                <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180" />
              </button>

              {/* Mega Menu Dropdown Box */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[820px] bg-white dark:bg-brand-dark/90 border border-brand-dark/10/80 dark:border-brand-dark/50/80 shadow-2xl rounded-2xl p-6 grid grid-cols-4 gap-6 transition-all duration-300 transform origin-top scale-95 opacity-0 invisible group-hover:scale-100 group-hover:opacity-100 group-hover:visible z-50">
                
                {/* Column 1: Core */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-brand-dark/5 dark:border-brand-dark/50 pb-2">
                    <Compass className="w-4 h-4 text-brand-red" />
                    <span className="text-[12px] font-bold text-brand-dark/40 dark:text-brand-light/45 uppercase tracking-wider font-mono">Overview</span>
                  </div>
                  <div className="flex flex-col space-y-2.5">
                    <a href="/academics#overview" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Overview
                    </a>
                    <a href="/academics#methodology" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Methodology
                    </a>
                    <a href="/#find-campuses" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Higher Education
                    </a>
                  </div>
                </div>

                {/* Column 2: Curriculum Stages */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-brand-dark/5 dark:border-brand-dark/50 pb-2">
                    <BookOpen className="w-4 h-4 text-brand-magenta" />
                    <span className="text-[12px] font-bold text-brand-dark/40 dark:text-brand-light/45 uppercase tracking-wider font-mono">Curriculum</span>
                  </div>
                  <div className="flex flex-col space-y-2.5">
                    <a href="/academics#montessori" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Mont Program
                    </a>
                    <a href="/academics#primary" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Primary Program
                    </a>
                    <a href="/academics#middle" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Middle Program
                    </a>
                    <a href="/academics#high-school" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      High School & HSC
                    </a>
                  </div>
                </div>

                {/* Column 3: Resources */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-brand-dark/5 dark:border-brand-dark/50 pb-2">
                    <School className="w-4 h-4 text-brand-gold" />
                    <span className="text-[12px] font-bold text-brand-dark/40 dark:text-brand-light/45 uppercase tracking-wider font-mono">Resources</span>
                  </div>
                  <div className="flex flex-col space-y-2.5">
                    <a href="/academics#faculty" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Faculty
                    </a>
                    <a href="/academics#methodology" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Technology
                    </a>
                    <a href="/beyond-academics#infrastructure" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Library
                    </a>
                  </div>
                </div>

                {/* Column 4: Guidance */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-brand-dark/5 dark:border-brand-dark/50 pb-2">
                    <Briefcase className="w-4 h-4 text-emerald-500" />
                    <span className="text-[12px] font-bold text-brand-dark/40 dark:text-brand-light/45 uppercase tracking-wider font-mono">Guidance & Results</span>
                  </div>
                  <div className="flex flex-col space-y-2.5">
                    <a href="/#contact" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Career Guidance
                    </a>
                    <a href="/#awards" className="text-[14px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5">
                      Results
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Our Schools Dropdown (Mega Menu) */}
            <div className="relative group py-2">
              <button
                className={`flex items-center gap-1 font-sans text-[15px] xl:text-[16px] font-bold tracking-wide transition-colors duration-300 cursor-pointer ${
                  !scrolled ? "text-brand-dark hover:text-brand-red dark:text-brand-light" : "text-brand-light hover:text-brand-yellow"
                }`}
              >
                Our Schools
                <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180" />
              </button>
              
              {/* Mega Menu Dropdown Box */}
              <div className="absolute top-full left-1/2 -translate-x-[45%] mt-2 w-[850px] bg-white dark:bg-brand-dark/90 border border-brand-dark/10/80 dark:border-brand-dark/50/80 shadow-2xl rounded-2xl p-6 grid grid-cols-2 gap-8 transition-all duration-300 transform origin-top scale-95 opacity-0 invisible group-hover:scale-100 group-hover:opacity-100 group-hover:visible z-50">
                
                {/* Tamil Nadu Column */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-brand-dark/5 dark:border-brand-dark/50 pb-2">
                    <School className="w-4 h-4 text-brand-red" />
                    <span className="text-[12px] font-bold text-brand-dark/40 dark:text-brand-light/45 uppercase tracking-wider font-mono">Tamil Nadu Campuses</span>
                  </div>
                  <div className="space-y-4">
                    {/* Chennai Group */}
                    <div>
                      <span className="text-[11px] font-bold text-brand-magenta uppercase tracking-wider font-mono">Chennai</span>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-1">
                        {groupedSchools["Tamil Nadu"]?.["Chennai"]?.map((school) => (
                          <a
                            key={school.id}
                            href={`/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`}
                            className="text-[13px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-0.5 transition-all duration-150 flex items-center"
                          >
                            {school.shortName}
                          </a>
                        ))}
                      </div>
                    </div>
                    
                    {/* Other TN Districts */}
                    <div className="grid grid-cols-2 gap-4">
                      {/* Erode Group */}
                      <div>
                        <span className="text-[11px] font-bold text-brand-magenta uppercase tracking-wider font-mono">Erode</span>
                        <div className="flex flex-col space-y-1.5 mt-1">
                          {groupedSchools["Tamil Nadu"]?.["Erode"]?.map((school) => (
                            <a
                              key={school.id}
                              href={`/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`}
                              className="text-[13px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-0.5 transition-all duration-150 flex items-center"
                            >
                              {school.shortName}
                            </a>
                          ))}
                        </div>
                      </div>

                      {/* Trichy & Villupuram Group */}
                      <div className="space-y-3">
                        <div>
                          <span className="text-[11px] font-bold text-brand-magenta uppercase tracking-wider font-mono">Tiruchirappalli</span>
                          <div className="flex flex-col space-y-1 mt-1">
                            {groupedSchools["Tamil Nadu"]?.["Tiruchirappalli"]?.map((school) => (
                              <a
                                key={school.id}
                                href={`/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`}
                                className="text-[13px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-0.5 transition-all duration-150 flex items-center"
                              >
                                {school.shortName}
                              </a>
                            ))}
                          </div>
                        </div>

                        <div>
                          <span className="text-[11px] font-bold text-brand-magenta uppercase tracking-wider font-mono">Other Regions</span>
                          <div className="flex flex-col space-y-1 mt-1">
                            {groupedSchools["Tamil Nadu"]?.["Villupuram"]?.map((school) => (
                              <a
                                key={school.id}
                                href={`/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`}
                                className="text-[13px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-0.5 transition-all duration-150 flex items-center"
                              >
                                {school.shortName}
                              </a>
                            ))}
                            {groupedSchools["Tamil Nadu"]?.["Coimbatore"]?.map((school) => (
                              <a
                                key={school.id}
                                href={`/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`}
                                className="text-[13px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-0.5 transition-all duration-150 flex items-center"
                              >
                                {school.shortName}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Puducherry Column */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 border-b border-brand-dark/5 dark:border-brand-dark/50 pb-2">
                    <School className="w-4 h-4 text-brand-gold" />
                    <span className="text-[12px] font-bold text-brand-dark/40 dark:text-brand-light/45 uppercase tracking-wider font-mono">Puducherry Campuses</span>
                  </div>
                  <div className="space-y-4">
                    {/* Puducherry District Group */}
                    <div>
                      <span className="text-[11px] font-bold text-brand-magenta uppercase tracking-wider font-mono">Puducherry</span>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-1 max-h-[260px] overflow-y-auto pr-1">
                        {groupedSchools["Puducherry"]?.["Puducherry"]?.map((school) => (
                          <a
                            key={school.id}
                            href={`/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`}
                            className="text-[13px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-0.5 transition-all duration-150 flex items-center"
                          >
                            {school.shortName}
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Cuddalore & Karaikal Groups */}
                    <div className="grid grid-cols-2 gap-4 border-t border-brand-dark/5 dark:border-brand-dark/50/60 pt-3">
                      <div>
                        <span className="text-[11px] font-bold text-brand-magenta uppercase tracking-wider font-mono">Cuddalore</span>
                        <div className="flex flex-col space-y-1 mt-1">
                          {groupedSchools["Puducherry"]?.["Cuddalore"]?.map((school) => (
                            <a
                              key={school.id}
                              href={`/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`}
                              className="text-[13px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-0.5 transition-all duration-150 flex items-center"
                            >
                              {school.shortName}
                            </a>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-[11px] font-bold text-brand-magenta uppercase tracking-wider font-mono">Karaikal</span>
                        <div className="flex flex-col space-y-1 mt-1">
                          {groupedSchools["Puducherry"]?.["Karaikal"]?.map((school) => (
                            <a
                              key={school.id}
                              href={`/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`}
                              className="text-[13px] font-medium text-brand-dark/70 dark:text-brand-light/90 hover:text-brand-red dark:hover:text-brand-yellow hover:translate-x-0.5 transition-all duration-150 flex items-center"
                            >
                              {school.shortName}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>


            {/* Contact Us */}
            <a
              href="/#contact"
              className={`relative py-2 font-sans text-[15px] xl:text-[16px] font-bold tracking-wide transition-colors duration-300 group ${
                !scrolled ? "text-brand-dark hover:text-brand-red dark:text-brand-light" : "text-brand-light hover:text-brand-yellow"
              }`}
            >
              Contact Us
              <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${!scrolled ? "bg-brand-red" : "bg-brand-yellow"}`}></span>
            </a>

            {/* Careers */}
            <a
              href="/#contact"
              className={`relative py-2 font-sans text-[15px] xl:text-[16px] font-bold tracking-wide transition-colors duration-300 group ${
                !scrolled ? "text-brand-dark hover:text-brand-red dark:text-brand-light" : "text-brand-light hover:text-brand-yellow"
              }`}
            >
              Careers
              <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${!scrolled ? "bg-brand-red" : "bg-brand-yellow"}`}></span>
            </a>

          </div>

          {/* Right Side: Hamburger Menu Button (All devices - toggles mobile overlay drawer) */}
          <button
            onClick={() => setIsOpen(true)}
            className={`p-2 rounded-full border transition-all duration-300 focus:outline-none flex items-center justify-center cursor-pointer ${
              !scrolled 
                ? "border-brand-dark/10 dark:border-brand-dark/50 text-brand-dark hover:bg-brand-dark/10 dark:text-brand-light dark:hover:bg-brand-dark/85" 
                : "border-white/10 text-white hover:bg-white/10"
            }`}
            aria-label="Toggle Menu"
          >
            <svg
              className="w-5.5 h-5.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Hamburger Popup Drawer (Right-to-Left slide-out animation) */}
      <div
        className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop overlay */}
        <div
          className="absolute inset-0 bg-black/65 backdrop-blur-md transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />

        {/* Drawer container */}
        <div
          className={`relative w-full max-w-[380px] bg-brand-dark text-white h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto transition-transform duration-300 z-10 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            {/* Header: Bullet marker + Close button */}
            <div className="flex justify-between items-center mb-6">
              <div className="w-8 h-8 rounded-full border-2 border-brand-red flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-brand-red animate-pulse" />
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-brand-dark/80 transition-colors duration-200 text-brand-dark/40 hover:text-white focus:outline-none cursor-pointer"
                aria-label="Close Menu"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Logo and Description */}
            <div className="mb-8 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-brand-yellow rounded-lg flex items-center justify-center p-1.5 border border-brand-gold overflow-hidden">
                  <div className="relative text-center z-10 flex flex-col justify-center items-center">
                    <span className="font-heading font-black text-brand-magenta text-base leading-none">
                      25
                    </span>
                    <span className="font-heading font-black text-brand-magenta text-[4.5px] tracking-[0.15em] uppercase leading-none mt-0.5">
                      ACHARIYA
                    </span>
                  </div>
                </div>
                <div>
                  <h4 className="font-heading font-black text-brand-red text-base leading-none tracking-tight uppercase">
                    ACHARIYA
                  </h4>
                  <p className="font-heading text-[8px] font-bold text-brand-gold tracking-widest uppercase mt-0.5">
                    World Class Education
                  </p>
                </div>
              </div>
              <h3 className="font-heading font-bold text-base leading-snug">
                Do you have a query in your mind? Keep in touch with us.
              </h3>
            </div>

            {/* Mobile/Tablet Accordion Navigation */}
            <div className="border-t border-brand-dark/50 py-4 mb-4 space-y-1">
              <p className="text-[10px] font-mono uppercase tracking-wider text-brand-dark/50 mb-2">
                Navigation
              </p>

              {/* Accordion List */}
              <div className="space-y-1">
                {/* Home Link */}
                <a
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 font-sans font-semibold text-base text-brand-dark/20 hover:text-brand-yellow transition-colors duration-200"
                >
                  Home
                </a>

                {/* Why Achariya Link */}
                <a
                  href="/why-achariya"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 font-sans font-semibold text-base text-brand-dark/20 hover:text-brand-yellow transition-colors duration-205"
                >
                  Why Achariya
                </a>

                {/* Beyond Academics Accordion */}
                <div>
                  <button
                    onClick={() => toggleMobileMenu("Beyond Academics")}
                    className="w-full flex justify-between items-center py-2 font-sans font-semibold text-base text-brand-dark/20 hover:text-brand-yellow transition-colors duration-200 text-left focus:outline-none cursor-pointer"
                  >
                    <span>Beyond Academics</span>
                    <ChevronRight
                      size={16}
                      className={`transition-transform duration-300 ${
                        openMobileMenus["Beyond Academics"] ? "rotate-90 text-brand-yellow" : "text-brand-dark/50"
                      }`}
                    />
                  </button>

                  <div
                    className={`pl-3.5 border-l border-brand-dark/50 space-y-1 overflow-hidden transition-all duration-350 ${
                      openMobileMenus["Beyond Academics"] ? "max-h-[500px] mt-1 mb-2 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                    }`}
                  >
                    <a
                      href="/beyond-academics#five-arts"
                      onClick={() => setIsOpen(false)}
                      className="block py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                    >
                      Overview
                    </a>
                    <a
                      href="/beyond-academics#infrastructure"
                      onClick={() => setIsOpen(false)}
                      className="block py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                    >
                      Sports
                    </a>
                    <a
                      href="/beyond-academics#five-arts"
                      onClick={() => setIsOpen(false)}
                      className="block py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                    >
                      5 Arts Curriculum
                    </a>

                    {/* Nested Infrastructure */}
                    <div>
                      <button
                        onClick={() => toggleMobileMenu("Beyond Academics-Infrastructure")}
                        className="w-full flex justify-between items-center py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200 text-left focus:outline-none cursor-pointer"
                      >
                        <span>Infrastructure</span>
                        <ChevronRight
                          size={14}
                          className={`transition-transform duration-300 ${
                            openMobileMenus["Beyond Academics-Infrastructure"] ? "rotate-90 text-brand-yellow" : "text-brand-dark/60"
                          }`}
                        />
                      </button>
                      <div
                        className={`pl-3 border-l border-slate-850 space-y-1 overflow-hidden transition-all duration-300 ${
                          openMobileMenus["Beyond Academics-Infrastructure"] ? "max-h-[120px] mt-1 mb-2 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                        }`}
                      >
                        <a
                          href="/beyond-academics#hostel"
                          onClick={() => setIsOpen(false)}
                          className="block py-1 text-xs text-brand-dark/50 hover:text-brand-yellow transition-colors duration-200"
                        >
                          Hostel
                        </a>
                        <a
                          href="/beyond-academics#transport"
                          onClick={() => setIsOpen(false)}
                          className="block py-1 text-xs text-brand-dark/50 hover:text-brand-yellow transition-colors duration-200"
                        >
                          Transport
                        </a>
                      </div>
                    </div>

                    <a
                      href="/beyond-academics#community-service"
                      onClick={() => setIsOpen(false)}
                      className="block py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                    >
                      Community Service
                    </a>

                    {/* Nested Celebration */}
                    <div>
                      <button
                        onClick={() => toggleMobileMenu("Beyond Academics-Celebration")}
                        className="w-full flex justify-between items-center py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200 text-left focus:outline-none cursor-pointer"
                      >
                        <span>Celebration</span>
                        <ChevronRight
                          size={14}
                          className={`transition-transform duration-300 ${
                            openMobileMenus["Beyond Academics-Celebration"] ? "rotate-90 text-brand-yellow" : "text-brand-dark/60"
                          }`}
                        />
                      </button>
                      <div
                        className={`pl-3 border-l border-slate-850 space-y-1 overflow-hidden transition-all duration-300 ${
                          openMobileMenus["Beyond Academics-Celebration"] ? "max-h-[150px] mt-1 mb-2 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                        }`}
                      >
                        <a
                          href="/#gallery"
                          onClick={() => setIsOpen(false)}
                          className="block py-1 text-xs text-brand-dark/50 hover:text-brand-yellow transition-colors duration-200"
                        >
                          Citation Days
                        </a>
                        <a
                          href="/#contact"
                          onClick={() => setIsOpen(false)}
                          className="block py-1 text-xs text-brand-dark/50 hover:text-brand-yellow transition-colors duration-200"
                        >
                          Alumni Meet
                        </a>
                        <a
                          href="/why-achariya"
                          onClick={() => setIsOpen(false)}
                          className="block py-1 text-xs text-brand-dark/50 hover:text-brand-yellow transition-colors duration-200"
                        >
                          Maha Shambala
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Academics Accordion */}
                <div>
                  <button
                    onClick={() => toggleMobileMenu("Academics")}
                    className="w-full flex justify-between items-center py-2 font-sans font-semibold text-base text-brand-dark/20 hover:text-brand-yellow transition-colors duration-200 text-left focus:outline-none cursor-pointer"
                  >
                    <span>Academics</span>
                    <ChevronRight
                      size={16}
                      className={`transition-transform duration-300 ${
                        openMobileMenus["Academics"] ? "rotate-90 text-brand-yellow" : "text-brand-dark/50"
                      }`}
                    />
                  </button>

                  <div
                    className={`pl-3.5 border-l border-brand-dark/50 space-y-1 overflow-hidden transition-all duration-355 ${
                      openMobileMenus["Academics"] ? "max-h-[600px] mt-1 mb-2 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                    }`}
                  >
                    <a
                      href="/academics#overview"
                      onClick={() => setIsOpen(false)}
                      className="block py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                    >
                      Overview
                    </a>
                    <a
                      href="/academics#methodology"
                      onClick={() => setIsOpen(false)}
                      className="block py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                    >
                      Methodology & Learning Styles
                    </a>

                    {/* Nested Curriculum */}
                    <div>
                      <button
                        onClick={() => toggleMobileMenu("Academics-Curriculum")}
                        className="w-full flex justify-between items-center py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200 text-left focus:outline-none cursor-pointer"
                      >
                        <span>Curriculum</span>
                        <ChevronRight
                          size={14}
                          className={`transition-transform duration-300 ${
                            openMobileMenus["Academics-Curriculum"] ? "rotate-90 text-brand-yellow" : "text-brand-dark/60"
                          }`}
                        />
                      </button>
                      <div
                        className={`pl-3 border-l border-slate-850 space-y-1 overflow-hidden transition-all duration-300 ${
                          openMobileMenus["Academics-Curriculum"] ? "max-h-[180px] mt-1 mb-2 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                        }`}
                      >
                        <a
                          href="/academics#montessori"
                          onClick={() => setIsOpen(false)}
                          className="block py-1 text-xs text-brand-dark/50 hover:text-brand-yellow transition-colors duration-200"
                        >
                          Mont Program
                        </a>
                        <a
                          href="/academics#primary"
                          onClick={() => setIsOpen(false)}
                          className="block py-1 text-xs text-brand-dark/50 hover:text-brand-yellow transition-colors duration-200"
                        >
                          Primary Program
                        </a>
                        <a
                          href="/academics#middle"
                          onClick={() => setIsOpen(false)}
                          className="block py-1 text-xs text-brand-dark/50 hover:text-brand-yellow transition-colors duration-200"
                        >
                          Middle Program
                        </a>
                        <a
                          href="/academics#high-school"
                          onClick={() => setIsOpen(false)}
                          className="block py-1 text-xs text-brand-dark/50 hover:text-brand-yellow transition-colors duration-200"
                        >
                          High School & HSC Program
                        </a>
                      </div>
                    </div>

                    <a
                      href="/#find-campuses"
                      onClick={() => setIsOpen(false)}
                      className="block py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                    >
                      Higher Education
                    </a>
                    <a
                      href="/academics#faculty"
                      onClick={() => setIsOpen(false)}
                      className="block py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                    >
                      Faculty
                    </a>
                    <a
                      href="/academics#methodology"
                      onClick={() => setIsOpen(false)}
                      className="block py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                    >
                      Technology
                    </a>
                    <a
                      href="/beyond-academics#infrastructure"
                      onClick={() => setIsOpen(false)}
                      className="block py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                    >
                      Library
                    </a>
                    <a
                      href="/#contact"
                      onClick={() => setIsOpen(false)}
                      className="block py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                    >
                      Career Guidance
                    </a>
                    <a
                      href="/#awards"
                      onClick={() => setIsOpen(false)}
                      className="block py-1.5 text-sm font-medium text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                    >
                      Results
                    </a>
                  </div>
                </div>

                {/* Our Schools Accordion */}
                <div>
                  <button
                    onClick={() => toggleMobileMenu("Our Schools")}
                    className="w-full flex justify-between items-center py-2 font-sans font-semibold text-base text-brand-dark/20 hover:text-brand-yellow transition-colors duration-200 text-left focus:outline-none cursor-pointer"
                  >
                    <span>Our Schools</span>
                    <ChevronRight
                      size={16}
                      className={`transition-transform duration-300 ${
                        openMobileMenus["Our Schools"] ? "rotate-90 text-brand-yellow" : "text-brand-dark/50"
                      }`}
                    />
                  </button>

                  <div
                    className={`pl-3.5 border-l border-brand-dark/50 space-y-2.5 overflow-hidden transition-all duration-300 ${
                      openMobileMenus["Our Schools"] ? "max-h-[500px] overflow-y-auto mt-1 mb-2 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                    }`}
                  >
                    {Object.keys(groupedSchools).map((state) => (
                      <div key={state} className="space-y-1">
                        <h5 className="text-[10px] font-mono uppercase tracking-wider text-brand-dark/50 mt-2 mb-1">
                          {state}
                        </h5>
                        {Object.keys(groupedSchools[state]).map((district) => (
                          <div key={district} className="pl-2 space-y-1 border-l border-brand-dark/50">
                            <h6 className="text-[11px] font-bold text-brand-magenta uppercase tracking-wider">
                              {district}
                            </h6>
                            <div className="pl-2 flex flex-col space-y-1">
                              {groupedSchools[state][district].map((school) => (
                                <a
                                  key={school.id}
                                  href={`/${slugify(school.state)}/${slugify(school.district)}/${slugify(school.shortName)}`}
                                  onClick={() => setIsOpen(false)}
                                  className="block py-1 text-xs text-brand-dark/40 hover:text-brand-yellow transition-colors duration-200"
                                >
                                  {school.shortName}
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact Us Link */}
                <a
                  href="/#contact"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 font-sans font-semibold text-base text-brand-dark/20 hover:text-brand-yellow transition-colors duration-200"
                >
                  Contact Us
                </a>

                {/* Careers Link */}
                <a
                  href="/#contact"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 font-sans font-semibold text-base text-brand-dark/20 hover:text-brand-yellow transition-colors duration-200"
                >
                  Careers
                </a>
              </div>
            </div>

            {/* Contact details section */}
            <div className="space-y-4 pt-4 border-t border-brand-dark/50">
              <p className="text-[10px] font-mono uppercase tracking-wider text-brand-dark/50">
                Contact Details
              </p>

              <div className="space-y-3">
                {/* Phone numbers */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-dark/80/80 flex items-center justify-center text-brand-red flex-shrink-0">
                    <PhoneCall size={14} />
                  </div>
                  <div className="text-xs">
                    <a
                      href="tel:+916232396232"
                      className="block text-brand-dark/20 hover:text-white font-sans tracking-wide font-medium"
                    >
                      +91 62323 96232
                    </a>
                    <a
                      href="tel:18008906019"
                      className="block text-brand-dark/20 hover:text-white font-sans tracking-wide font-medium mt-0.5"
                    >
                      1800 890 6019 (Toll Free)
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-dark/80/80 flex items-center justify-center text-brand-red flex-shrink-0">
                    <Mail size={14} />
                  </div>
                  <a
                    href="mailto:admissions@achariya.org"
                    className="text-brand-dark/20 hover:text-white font-sans text-xs font-medium pt-1.5"
                  >
                    admissions@achariya.org
                  </a>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-dark/80/80 flex items-center justify-center text-brand-red flex-shrink-0">
                    <svg
                      className="w-4.5 h-4.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-brand-dark/30 font-sans text-xs leading-relaxed pt-1 font-medium">
                    Achariyapuram, Villianur, Uruvaiyar, Puducherry - 605110
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer of the Drawer: Social Media Icons Row */}
          <div className="mt-8 border-t border-brand-dark/50 pt-4">
            <div className="flex gap-3 justify-center">
              <a
                href="https://facebook.com/AchariyaABSMCBSEPondicherry"
                target="_blank"
                rel="noreferrer"
                className="w-8.5 h-8.5 rounded-full bg-brand-dark/80 hover:bg-brand-red hover:text-white transition-colors duration-200 flex items-center justify-center text-brand-dark/30"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.88.72-1 1-1h2V2h-3C9.72 2 9 3.22 9 5v3z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8.5 h-8.5 rounded-full bg-brand-dark/80 hover:bg-brand-red hover:text-white transition-colors duration-200 flex items-center justify-center text-brand-dark/30"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://youtube.com/c/AchariyaWorldClassEducation"
                target="_blank"
                rel="noreferrer"
                className="w-8.5 h-8.5 rounded-full bg-brand-dark/80 hover:bg-brand-red hover:text-white transition-colors duration-200 flex items-center justify-center text-brand-dark/30"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://twitter.com/achariyaschools"
                target="_blank"
                rel="noreferrer"
                className="w-8.5 h-8.5 rounded-full bg-brand-dark/80 hover:bg-brand-red hover:text-white transition-colors duration-200 flex items-center justify-center text-brand-dark/30"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
