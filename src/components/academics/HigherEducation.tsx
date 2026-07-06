import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import Heading from "../ui/Heading";
import Button from "../ui/Button";
import { GraduationCap, ChefHat } from "lucide-react";

import acet from "@/assets/images/achariya-schools-and-collages/ACET - Cropped.png";
import aasc from "@/assets/images/achariya-schools-and-collages/AASC - Cropped.png";
import acchm from "@/assets/images/achariya-schools-and-collages/ACHM - Cropped.png";
import acetposter from "@/assets/images/achariya-schools-and-collages/acet-poster.webp";
import aascposter from "@/assets/images/achariya-schools-and-collages/aasc-poster.jpeg";
import aachmposter from "@/assets/images/achariya-schools-and-collages/acchm-poster.jpeg";
import BannerAndBreadCrumb from "../ui/BannerAndBreadCrumb";

interface HigherEducationCollege {
  id: string;
  name: string;
  logo: any;
  href: any;
  poster: any;
  tagline: string;
  smallDesc: string;
  fullDesc: string;
  location: string;
  phones: string[];
  landline?: string;
  email: string;
  website: string;
}

const higherEducationData: HigherEducationCollege[] = [
  {
    id: "aasc",
    name: "Achariya Arts and Science College (AASC)",
    href: "aasc",
    logo: aasc,
    poster: aascposter,
    tagline:
      "Unlocking intellectual potential through diverse academic programs.",
    smallDesc:
      "Achariya Arts and Science College is a leading institution in Puducherry offering a range of UG & PG courses, fostering academic excellence and creative minds.",
    fullDesc:
      "Achariya Arts and Science College (AASC) is dedicated to providing students with high-quality education in arts, science, and humanities disciplines. With advanced classrooms, modern laboratories, and an experienced faculty body, AASC offers a supportive environment where students are equipped with academic expertise, moral strength, and key professional capabilities for a successful career.",
    location: "Achariyapuram, Villianur, Puducherry – 605110",
    phones: ["+91 94422 44168", "+91 94422 55861"],
    landline: "0413-2358009",
    email: "info@achariya.ac.in",
    website: "https://achariya.in",
  },
  {
    id: "acet",
    name: "Achariya College of Engineering and Technology (ACET)",
    logo: acet,
    href: "acet",
    poster: acetposter,
    tagline: "Knowledge-based engineering professions for a better future.",
    smallDesc:
      "ACET aims to develop engineering experts of the future through high-quality tech learning, hands-on lab work, and professional training.",
    fullDesc:
      "Achariya College of Engineering and Technology (ACET) stands as a landmark in engineering education. Our campus offers students leading-edge infrastructure, interactive computing centers, and high-tech workshops. Guided by industry standards, ACET provides programs designed to cultivate technical competency, critical problem-solving skills, and creative innovation.",
    location: "Achariyapuram, Villianur, Puducherry – 605110",
    phones: ["+91 94422 44168", "+91 94422 55861"],
    email: "acethead@achariya.org",
    website: "https://achariya.in",
  },
  {
    id: "asthm",
    name: "Achariya School of Tourism and Hotel Management (ASTHM)",
    logo: acchm,
    href: "acchm",
    poster: aachmposter,
    tagline: "Shaping leaders for the global hospitality and tourism industry.",
    smallDesc:
      "Providing top-tier practical culinary and hospitality training with modern kitchens and domestic & international placements.",
    fullDesc:
      "Achariya School of Tourism and Hotel Management (ASTHM) is a premium destination for hospitality education in Puducherry. Through highly practical programs in hotel management, culinary arts, and food service, we equip students with the skills required to work in international hotels, luxury resorts, and high-end restaurants worldwide.",
    location: "Vazhudavoor Rd, Ousteri, Pathukannu, Puducherry 605110",
    phones: ["+91 94422 77028"],
    email: "admissions@asthm.edu.in",
    website: "https://asthm.edu.in/",
  },
];

const HigherEducation = () => {
  return (
    <div className="flex-1 bg-white dark:bg-[#0a0a0a]">
      <BannerAndBreadCrumb title="Achariya Higher Education" />

      {/* ── 3-Card Grid Row ── */}
      <section className="py-16 md:py-20 container mx-auto px-6 ">
        {/* <Heading 
          smallTag="Institutions of Excellence" 
          title="Higher Education Colleges" 
          subtitle="Every Achariya higher education institution is built to provide global capability, cutting-edge training, and career-defining growth opportunities."
          align="center"
        /> */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 ">
          {higherEducationData.map((college, idx) => (
            <div
              key={college.id}
              className={`p-6 flex flex-col justify-between items-center text-left  bg-transparent`}
            >
              <div className="space-y-4 text-center">
                {/* Logo Container */}
                <div className="relative flex items-center mx-auto justify-center w-48  p-3 rounded-2xl bg-white dark:bg-[#151515] shadow-xs border border-brand-dark/5 dark:border-white/5 transition-transform duration-300 hover:scale-105">
                  <Image
                    src={college.logo}
                    alt={college.name}
                    className="object-contain max-w-full max-h-full"
                  />
                </div>
                <h3 className="font-heading font-semibold text-brand-dark dark:text-white md:text-lg  text-md uppercase tracking-tight line-clamp-2">
                  {college.name}
                </h3>
                <p className="font-sans text-[14px] text-brand-dark/70 dark:text-brand-light/60 leading-relaxed">
                  {college.smallDesc}
                </p>
              </div>

              {/* Contacts Details in Card */}
              <a
                href={`#${college.href}`}
                className="py-3 px-5 mt-6 hover:scale-105 duration-300 bg-brand-red text-white rounded-full mx-auto"
              >
                Know More
              </a>
            </div>
          ))}
        </div>
      </section>

      <hr className="container mx-auto border border-brand-dark/10"/>

      {/* ── 3 Rows with 2-Column Grid ── */}
      <section className="py-20 bg-brand-light/10 dark:bg-white/2 border-t border-brand-dark/5 dark:border-white/5">
        <div className="container mx-auto px-6 space-y-24">
          {higherEducationData.map((college, idx) => (
            <div
              key={college.id}
              id={college.href}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12"
            >
              {/* Left Column: Poster Image */}
              <div className="relative w-full aspect-square rounded-xl overflow-hidden shadow-md border border-brand-dark/5 dark:border-white/5">
                <Image
                  src={college.poster}
                  alt={`${college.name} Poster`}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Right Column: Content */}
              <div className="flex flex-col justify-center space-y-6">
                <div className="space-y-3">
                  {/* <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-red/10 dark:bg-brand-yellow/10 text-brand-red dark:text-brand-yellow text-[10px] font-bold font-mono tracking-widest uppercase">
                    College Profile {String(idx + 1).padStart(2, "0")}
                  </span> */}
                  <h3 className="font-heading font-black text-brand-dark dark:text-white text-2xl uppercase tracking-tight leading-tight">
                    {college.name}
                  </h3>
                  <p className="font-mono text-xs text-brand-magenta dark:text-brand-yellow font-semibold uppercase tracking-wider">
                    {college.tagline}
                  </p>
                </div>

                <div className="h-[2px] w-12 bg-brand-red rounded-full" />

                <p className="font-sans text-sm md:text-[15px] text-brand-dark/70 dark:text-brand-light/70 leading-relaxed">
                  {college.fullDesc}
                </p>

                {/* Specific Highlights */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-center gap-2.5 py-4 bg-brand-red/10 text-center justify-center rounded-md">
                    {college.href === "aasc" || college.href === "acet" ? (
                      <GraduationCap className="w-8 h-8 bg-brand-red rounded-full p-2 text-white" />
                    ) : (
                      <ChefHat className="w-8 h-8 bg-brand-red rounded-full p-2 text-white" />
                    )}{" "}
                    <span className="font-sans text-xs font-semibold text-brand-dark/80 dark:text-brand-light/80">
                      Affiliated & Approved Programs
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 py-4 bg-brand-red/10 text-center justify-center rounded-md">
                    {college.href === "aasc" || college.href === "acet" ? (
                      <GraduationCap className="w-8 h-8 bg-brand-red rounded-full p-2 text-white" />
                    ) : (
                      <ChefHat className="w-8 h-8 bg-brand-red rounded-full p-2 text-white" />
                    )}{" "}
                    <span className="font-sans text-xs font-semibold text-brand-dark/80 dark:text-brand-light/80">
                      State-of-the-Art Labs & Infrastructure
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 py-4 bg-brand-red/10 text-center justify-center rounded-md">
                    {college.href === "aasc" || college.href === "acet" ? (
                      <GraduationCap className="w-8 h-8 bg-brand-red rounded-full p-2 text-white" />
                    ) : (
                      <ChefHat className="w-8 h-8 bg-brand-red rounded-full p-2 text-white" />
                    )}{" "}
                    <span className="font-sans text-xs font-semibold text-brand-dark/80 dark:text-brand-light/80">
                      Excellent Placement Track Record
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 py-4 bg-brand-red/10 text-center justify-center rounded-md">
                    {college.href === "aasc" || college.href === "acet" ? (
                      <GraduationCap className="w-8 h-8 bg-brand-red rounded-full p-2 text-white" />
                    ) : (
                      <ChefHat className="w-8 h-8 bg-brand-red rounded-full p-2 text-white" />
                    )}{" "}
                    <span className="font-sans text-xs font-semibold text-brand-dark/80 dark:text-brand-light/80">
                      Holistic Personality Development
                    </span>
                  </div>
                </div>

                <div className="w-full mt-4 pt-4 border-t border-brand-dark/5 dark:border-white/5 space-y-3 font-sans text-sm text-brand-dark/70 dark:text-brand-light/75">
                  <div className="flex gap-3">
                    {/* Phone */}
                    <div className="flex items-center gap-3">
                      <Phone className="w-8 h-8 text-brand-red rounded-full p-2 bg-white border-brand-red border" />
                      <div className="flex flex-wrap gap-x-2 gap-y-1">
                        {college.phones.map((phone, i) => (
                          <a
                            key={i}
                            href={`tel:${phone}`}
                            className="font-medium transition-colors hover:text-brand-red"
                          >
                            {phone}
                          </a>
        
                        ))}

                        {college.landline && (
                          <span className="text-brand-dark/45 dark:text-white/45">
                            ({college.landline})
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    {/* <div className="flex items-center gap-3">
                      <Mail className="w-8 h-8 text-brand-red rounded-full p-2 bg-white border-brand-red border" />
                      <a
                        href={`mailto:${college.email}`}
                        className="font-medium break-all transition-colors hover:text-brand-red"
                      >
                        {college.email}
                      </a>
                    </div> */}

                        {/* Address */}
                  <div className="flex items-center gap-3">
                    <MapPin className="w-8 h-8 text-brand-red rounded-full p-2 bg-white border-brand-red border" />
                    <span className="leading-relaxed">{college.location}</span>
                  </div>
                  </div>

              
                </div>

                {/* Action Buttons Row */}
                <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                  <Button btnText="Know More" link={college.website} />
                  <a
                    href={`tel:${college.phones[0]}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 font-sans font-bold text-sm uppercase tracking-wider rounded-full transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none transform hover:-translate-y-0.5 active:translate-y-0 bg-brand-dark/10 hover:bg-brand-dark/20 text-brand-dark dark:bg-brand-dark/80 dark:hover:bg-brand-dark/70 dark:text-brand-light/95 border border-brand-dark/15 dark:border-brand-dark/40 cursor-pointer text-center"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Enquire Now</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HigherEducation;
