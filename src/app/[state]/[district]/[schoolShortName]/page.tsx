import React from "react";
import Link from "next/link";
import SchoolHero from "@/components/home/SchoolHero";
import SchoolWelcome from "@/components/home/SchoolWelcome";
import AdmissionForm from "@/components/home/AdmissionForm";
import Gallery from "@/components/home/Gallery";
import { getSchoolsList } from "@/utils/schools";
import { slugify } from "@/utils/slugify";
import AchariyaSchoolsAndColleges from "@/components/AchariyaSchoolsAndColleges";
import ChiefMentorMessage from "@/components/home/ChiefMentorMessage";
import FiveArts from "@/components/FiveArtElements";
import AchievementsAndAwards from "@/components/home/AchievementsAndAwards";
import Faq from "@/components/home/Faq";
import WondersOfTheWorld from "@/components/home/WondersOfTheWorld";
import CoreValuesSection from "@/components/home/CoreValues";
import VisionMission from "@/components/home/VisionMission";
import StandpointsWheel from "@/components/home/Standpoints";
import Heading from "@/components/ui/Heading";
import PrincipalMessage from "@/components/home/PrincipalMessage";
import SingleSchoolInfrastructure from "@/components/home/SingleSchoolInfrastructure";
import SchoolChampions from "@/components/home/SchoolChampions";
import ParentTestimonials from "@/components/home/ParentTestimonials";
import { allSchoolsData } from "@/data/allSchoolsData";
import { Award, Trophy, Layers, Quote, School } from "lucide-react";

// Page parameter props
interface PageProps {
  params: Promise<{
    state: string;
    district: string;
    schoolShortName: string;
  }>;
}

// 1. SEO Metadata Generation
export async function generateMetadata({ params }: PageProps) {
  const { state, district, schoolShortName } = await params;

  const schools = await getSchoolsList();
  const school = schools.find((s) => {
    return (
      slugify(s.state) === state &&
      slugify(s.district) === district &&
      slugify(s.shortName) === schoolShortName
    );
  });

  if (!school) {
    return {
      title: "School Not Found | ACHARIYA World Class Education",
      description: "The requested school campus details could not be found.",
    };
  }

  return {
    title: `${school.schoolName} (${school.shortName}) | ACHARIYA Admissions`,
    description: `Admissions open at ${school.schoolName}, ${school.city}, ${school.district}. Review curriculum, school infrastructure, gallery, sports facilities, parent trust, success stories, and contact details.`,
  };
}

export default async function SchoolDetailPage({ params }: PageProps) {
  const { state, district, schoolShortName } = await params;

  // Find school record matching slugs
  const schools = await getSchoolsList();
  const school = schools.find((s) => {
    return (
      slugify(s.state) === state &&
      slugify(s.district) === district &&
      slugify(s.shortName) === schoolShortName
    );
  });

  // If school is not found, render a premium 404 page
  if (!school) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center py-24 px-6 text-center bg-brand-dark/5 dark:bg-brand-dark/95">
        <div className="w-20 h-20 bg-brand-red/10 text-brand-red border border-brand-red/25 rounded-full flex items-center justify-center mb-6">
          <svg
            className="w-10 h-10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h1 className="text-3xl md:text-5xl font-black font-heading text-brand-dark dark:text-brand-light/95 uppercase mb-4">
          Campus Not Found
        </h1>
        <p className="text-brand-dark/60 dark:text-brand-light/60 font-medium max-w-lg mb-8 leading-relaxed">
          We couldn&apos;t find a campus matching the path:{" "}
          <span className="font-mono text-brand-red">
            /{state}/{district}/{schoolShortName}
          </span>
          . Please go back to the homepage to select from our active locations.
        </p>
        <Link
          href="/"
          className="px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-sans font-bold text-sm uppercase tracking-wider rounded-full shadow-md hover:shadow-lg transition-all"
        >
          Return Home
        </Link>
      </main>
    );
  }

  const principalName = school.principal?.name || "Dr. K. Janardhanan";
  const principalPhoto =
    school.principal?.image ||
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop";

  // Find school static record to get infrastructure, champions, and testimonials data (compatible with PostgreSQL dynamic fetching mode)
  const staticSchool = allSchoolsData.find((s) => s.schoolCode === school.schoolCode) as {
    infrastructure?: Array<{
      title: string;
      description: string;
      images: Array<{
        title: string;
        image: string;
      }>;
    }>;
    successStories?: Array<{
      name: string;
      accolade: string;
      text: string;
      image?: string;
      category?: string;
      date?: string;
      venue?: string;
    }>;
    parentTrust?: Array<{
      name: string;
      role: string;
      text: string;
    }>;
  } | undefined;

  const infrastructureData = staticSchool?.infrastructure || [];

  const championsList = (school.successStories && (school.successStories as unknown[]).length > 0)
    ? (school.successStories as Array<{
        name: string;
        accolade: string;
        text: string;
        image?: string;
        category?: string;
        date?: string;
        venue?: string;
      }>)
    : (staticSchool?.successStories || []);

  const testimonialsList = (school.parentTrust && (school.parentTrust as unknown[]).length > 0)
    ? (school.parentTrust as Array<{
        name: string;
        role: string;
        text: string;
      }>)
    : (staticSchool?.parentTrust || []);

  return (
    <main className="flex-1 flex flex-col">
      {/* */}

      {/* 1. Hero Section (Carousel Slider matches Homepage exactly) */}
      <section id="hero">
        <SchoolHero schoolCode={school.schoolCode} initialImages={school.carouselImages} />
      </section>

   
      {/* 2. Welcoming Section (Two Grid: Left Content, Right Admission enquiry form) */}
      <SchoolWelcome schoolCode={school.schoolCode} initialSchool={school} />

      {/* Chief Mentor Message */}
      <ChiefMentorMessage />

      {/* 5. Principal Section */}
      <PrincipalMessage
        principalName={principalName}
        principalPhoto={principalPhoto}
        schoolShortName={school.shortName}
        city={school.city}
        qualification={(school.principal as any)?.qualification}
        customMessage={(school.principal as any)?.message}
      />



      <VisionMission />

      {/* Five Arts Curriculum */}
      <FiveArts />

      {/* Infrastructure Section */}
      <SingleSchoolInfrastructure infrastructureList={infrastructureData} />

      {/* Hall of Champions Section */}
      <SchoolChampions championsList={championsList} />

      {/* 4. Students Gallery Section (3×3 grid layout + "View More" button) */}
      <section
        id="gallery"
        className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20"
      >
        <div className="space-y-12">
          <Heading
            smallTag="Campus Highlights"
            title="Student Gallery"
            subtitle="Glance through our campus facilities, school events, classroom projects, and interactive sessions."
            align="center"
            tagColor="text-brand-red dark:text-brand-yellow"
            titleColor="text-brand-dark dark:text-white"
          />

          <Gallery customImages={school.studentImages} />
        </div>
      </section>

      {/* Parent Testimonials Section */}
      <ParentTestimonials testimonialsList={testimonialsList} />

      {/* FAQ Section */}
      <Faq faqData={(school as any).faqs as any[]} />


      {/* 10. Contact Section */}
      <section
        id="contact"
        className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20"
      >
        <div className="space-y-12">
          <Heading
            smallTag="Get in Touch"
            title="Contact Campus"
            subtitle="Reach out directly to this campus administration offices."
            align="center"
            tagColor="text-brand-red dark:text-brand-yellow"
            titleColor="text-brand-dark dark:text-white"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Grid 1: Social Media Links */}
            <div className="bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-8 rounded-3xl space-y-6">
              <h4 className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-lg uppercase border-b border-brand-dark/10 dark:border-brand-dark/50 pb-3">
                Social Media Links
              </h4>
              <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs leading-relaxed font-medium">
                Keep up with daily updates, school celebrations, and
                achievements on our channels.
              </p>

              <div className="space-y-3 font-sans font-semibold text-sm">
                {school.socialMedia?.facebook && (
                  <a
                    href={school.socialMedia.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-brand-dark/60 dark:text-brand-light/80 hover:text-brand-red dark:hover:text-brand-red transition-colors"
                  >
                    <svg
                      className="w-5 h-5 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.88.72-1 1-1h2V2h-3C9.72 2 9 3.22 9 5v3z" />
                    </svg>
                    <span>Facebook Page</span>
                  </a>
                )}
                {school.socialMedia?.instagram && (
                  <a
                    href={school.socialMedia.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-brand-dark/60 dark:text-brand-light/80 hover:text-brand-red dark:hover:text-brand-red transition-colors"
                  >
                    <svg
                      className="w-5 h-5 text-pink-600"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                    <span>Instagram Profile</span>
                  </a>
                )}
                {school.socialMedia?.youtube && (
                  <a
                    href={school.socialMedia.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-brand-dark/60 dark:text-brand-light/80 hover:text-brand-red dark:hover:text-brand-red transition-colors"
                  >
                    <svg
                      className="w-5 h-5 text-red-600"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    <span>YouTube Channel</span>
                  </a>
                )}
                {school.socialMedia?.linkedin && (
                  <a
                    href={school.socialMedia.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-brand-dark/60 dark:text-brand-light/80 hover:text-brand-red dark:hover:text-brand-red transition-colors"
                  >
                    <svg
                      className="w-5 h-5 text-sky-700"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                    <span>LinkedIn Page</span>
                  </a>
                )}
                {school.socialMedia?.twitter && (
                  <a
                    href={school.socialMedia.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-brand-dark/60 dark:text-brand-light/80 hover:text-brand-red dark:hover:text-brand-red transition-colors"
                  >
                    <svg
                      className="w-5 h-5 text-brand-dark/80 dark:text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <span>X (Twitter) Feed</span>
                  </a>
                )}
              </div>
            </div>

            {/* Grid 2: Contact Fields */}
            <div className="bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-8 rounded-3xl space-y-6">
              <h4 className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-lg uppercase border-b border-brand-dark/10 dark:border-brand-dark/50 pb-3">
                Contact Fields
              </h4>

              <div className="space-y-4 text-xs font-semibold text-brand-dark/60 dark:text-brand-light/80 font-sans">
                {/* Address */}
                <div className="space-y-1">
                  <span className="block text-[10px] text-brand-dark/40 uppercase tracking-widest font-mono">
                    Address
                  </span>
                  <p className="leading-relaxed">
                    {school.address.line1}
                    {school.address.line2 && `, ${school.address.line2}`}
                    {school.address.landmark &&
                      ` (Near ${school.address.landmark})`}
                    {`, ${school.city}, ${school.district}, ${school.state}`}
                    {school.address.pincode && ` - ${school.address.pincode}`}
                  </p>
                </div>

                {/* Telephone */}
                <div className="space-y-1">
                  <span className="block text-[10px] text-brand-dark/40 uppercase tracking-widest font-mono">
                    Phones
                  </span>
                  <div className="space-y-1 text-sm font-medium">
                    {school.contacts?.admissionNumber && (
                      <p>
                        Admission:{" "}
                        <a
                          href={`tel:${school.contacts.admissionNumber}`}
                          className="text-brand-red hover:underline"
                        >
                          {school.contacts.admissionNumber}
                        </a>
                      </p>
                    )}
                    {school.contacts?.officeNumber && (
                      <p>
                        Office:{" "}
                        <a
                          href={`tel:${school.contacts.officeNumber}`}
                          className="hover:underline"
                        >
                          {school.contacts.officeNumber}
                        </a>
                      </p>
                    )}
                  </div>
                </div>

                {/* Emails */}
                <div className="space-y-1">
                  <span className="block text-[10px] text-brand-dark/40 uppercase tracking-widest font-mono">
                    Emails
                  </span>
                  <div className="space-y-1 text-sm font-medium">
                    {school.emails?.general && (
                      <p>
                        General:{" "}
                        <a
                          href={`mailto:${school.emails.general}`}
                          className="text-brand-magenta hover:underline"
                        >
                          {school.emails.general}
                        </a>
                      </p>
                    )}
                    {school.emails?.admissions && (
                      <p>
                        Admissions:{" "}
                        <a
                          href={`mailto:${school.emails.admissions}`}
                          className="text-brand-magenta hover:underline"
                        >
                          {school.emails.admissions}
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Grid 3: Styled Location Map Card */}
            <div className="bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-8 rounded-3xl space-y-6 flex flex-col justify-between">
              <div>
                <h4 className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-lg uppercase border-b border-brand-dark/10 dark:border-brand-dark/50 pb-3 mb-4">
                  Find On Map
                </h4>
                <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs leading-relaxed font-medium">
                  Locate our campus coordinates or navigate using digital
                  mapping tools.
                </p>
              </div>

              {/* Styled Mock Map visual with a link */}
              <div className="flex-1 min-h-[160px] bg-brand-dark/20 dark:bg-brand-dark/80 rounded-2xl relative overflow-hidden flex flex-col justify-center items-center text-center p-4 border border-brand-dark/15 dark:border-brand-dark/40 shadow-inner group mt-4">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-30 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=400&auto=format&fit=crop')",
                  }}
                />

                <div className="relative z-10 space-y-3">
                  <div className="w-10 h-10 bg-brand-red text-white rounded-full flex items-center justify-center mx-auto shadow-md animate-bounce">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                      />
                    </svg>
                  </div>
                  {school.gpsLocation?.latitude &&
                  school.gpsLocation?.longitude ? (
                    <div className="text-xs font-mono font-bold text-brand-dark/70 dark:text-brand-light/80">
                      GPS: {school.gpsLocation.latitude},{" "}
                      {school.gpsLocation.longitude}
                    </div>
                  ) : (
                    <div className="text-xs font-mono font-bold text-brand-dark/70 dark:text-brand-light/80">
                      {school.city}, India
                    </div>
                  )}

                  <a
                    href={
                      school.gpsLocation?.googleMapsUrl ||
                      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(school.schoolName + " " + school.city)}`
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-dark group-hover:bg-brand-red text-white text-[10px] font-sans font-bold uppercase tracking-wider rounded-lg transition-all shadow-md cursor-pointer"
                  >
                    <span>Google Maps Link</span>
                    <svg
                      className="w-3 h-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

         {/* Schools And Colleges Selection Row */}
      <section id="find-campuses">
        <AchariyaSchoolsAndColleges />
      </section>

    </main>
  );
}
