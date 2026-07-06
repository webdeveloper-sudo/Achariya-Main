import React from "react";
import Link from "next/link";
import Hero from "@/components/home/Hero";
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
          We couldn't find a campus matching the path:{" "}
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
  const principalMsg =
    "At ACHARIYA, we are committed to facilitating holistic educational development. We believe in providing an environment that empowers young thinkers, inculcates human values, and equips students with the skills required to excel globally.";
  const principalContactMobile =
    school.principal?.mobile ||
    school.contacts?.officeNumber ||
    "+91 62323 96232";
  const principalContactEmail =
    school.principal?.email ||
    school.emails?.principal ||
    "principal@achariya.org";
  const principalPhoto =
    school.principal?.image ||
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop";

  const isFeeder = school.type === "FEEDER_CENTER";

  // Pre-configured parent trust testimonies if empty
  const testimonials =
    school.parentTrust && school.parentTrust.length > 0
      ? school.parentTrust
      : [
          {
            name: "Meera R.",
            role: "Parent of Mont 2 Student",
            text: "Selecting ACHARIYA's Montessori model has been the best decision for my toddler. The development of self-help skills and confidence is truly visible.",
          },
          {
            name: "Vijay Kumar",
            role: "Parent of Grade X Student",
            text: "The teachers pay personal attention to each student. The integration of technology inside classrooms has helped my child stay highly engaged.",
          },
          {
            name: "Anitha Selvam",
            role: "Parent of Grade V Student",
            text: "ACHARIYA goes beyond textbook study. The values they inculcate, along with extra-curricular options like yoga and dance, provide perfect balance.",
          },
        ];

  // Pre-configured success stories if empty
  const achievements =
    school.successStories && school.successStories.length > 0
      ? school.successStories
      : [
          {
            name: "Sai Krishna",
            accolade: "State Level Athletics Gold Medalist",
            text: "Achieved the gold medal in 100m sprint running events at the State School Games athletic meet.",
            image:
              "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=300&auto=format&fit=crop",
          },
          {
            name: "Deepika R.",
            accolade: "Board Exam Topper - 98.4%",
            text: "Topped the CBSE Grade XII examination with full marks in Mathematics and Computer Science.",
            image:
              "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=300&auto=format&fit=crop",
          },
          {
            name: "Aryan Sen",
            accolade: "National Coding Challenge Winner",
            text: "Won first prize in the national junior coding bootcamp hackathon for developing a smart recycling app.",
            image:
              "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=300&auto=format&fit=crop",
          },
        ];

  return (
    <main className="flex-1 flex flex-col">
      {/* */}

      {/* 1. Hero Section (Carousel Slider matches Homepage exactly) */}
      <section id="hero">
        <Hero />
      </section>

      {/* Schools And Colleges Selection Row */}
      <section id="find-campuses">
        <AchariyaSchoolsAndColleges />
      </section>

      {/* 2. Welcoming Section (Two Grid: Left Content, Right Admission enquiry form) */}
      <section
        id="welcoming"
        className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Welcoming Content */}
          <div className="lg:col-span-7 space-y-6">
            <Heading
              smallTag={`Welcome to ${school.shortName}`}
              title="Empowering Minds, Enriching Lives"
              align="left"
              tagColor="text-brand-red dark:text-brand-yellow"
              titleColor="text-brand-dark dark:text-white"
            />
            <div className="space-y-4 text-brand-dark/60 dark:text-brand-light/60 font-medium leading-relaxed">
              <p>
                As a prominent campus within the ACHARIYA World Class Education
                network, {school.schoolName} offers a robust environment that
                fosters intelligence, physical development, and core human
                values. We strive to nurture leaders who can solve global
                challenges with creativity and empathy.
              </p>
              <p>
                Our pedagogy blends traditional values with modern learning
                methods. From advanced laboratory environments to interactive
                classrooms, every resource on campus is optimized to inspire
                critical thinking and discovery in young learners.
              </p>
            </div>

            {/* School Details Badges */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
              <div className="bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-4 rounded-xl">
                <span className="block text-xs font-bold uppercase text-brand-dark/40 font-mono">
                  Location
                </span>
                <span className="font-semibold text-brand-dark dark:text-brand-light/90">
                  {school.city}, {school.district}
                </span>
              </div>
              <div className="bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-4 rounded-xl">
                <span className="block text-xs font-bold uppercase text-brand-dark/40 font-mono">
                  Affiliation Board
                </span>
                <span className="font-semibold text-brand-dark dark:text-brand-light/90">
                  {school.board}
                </span>
              </div>
              {school.establishedYear && (
                <div className="bg-brand-dark/5 dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-4 rounded-xl col-span-2 md:col-span-1">
                  <span className="block text-xs font-bold uppercase text-brand-dark/40 font-mono">
                    Established
                  </span>
                  <span className="font-semibold text-brand-dark dark:text-brand-light/90">
                    {school.establishedYear}
                  </span>
                </div>
              )}
            </div>

            {school.website && (
              <div className="pt-2">
                <a
                  href={school.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-magenta hover:text-brand-magenta/80 transition-colors"
                >
                  <span>Visit School Official Website</span>
                  <svg
                    className="w-4 h-4"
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
            )}
          </div>

          {/* Right Column: Admission Enquiry Form */}
          <div className="lg:col-span-5">
            <AdmissionForm schoolName={school.schoolName} />
          </div>
        </div>
      </section>

      {/* Chief Mentor Message */}
      <ChiefMentorMessage />

      {/* 5. Principal Section */}
      <section
        id="principal"
        className="py-16 md:py-24 border-t border-b border-brand-dark/5 dark:border-brand-dark/60 bg-brand-dark/5/50 dark:bg-brand-dark/95/20 scroll-mt-20"
      >
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-white to-slate-50/50 dark:from-slate-900 dark:to-slate-950/50 border border-brand-dark/10/60 dark:border-brand-dark/50/60 rounded-3xl shadow-xl overflow-hidden p-8 md:p-12 transition-all duration-300 hover:shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Principal photo */}
              <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
                <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-brand-red/80 ring-4 ring-brand-red/10 ring-offset-2 shadow-lg transition-transform duration-500 hover:scale-105">
                  <img
                    src={principalPhoto}
                    alt={principalName}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <h4 className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-xl uppercase tracking-tight">
                    {principalName}
                  </h4>
                  <span className="text-xs font-bold font-mono uppercase text-brand-red tracking-wider">
                    Principal, {school.shortName}
                  </span>
                </div>

                {/* Contact list for principal */}
                <div className="text-xs space-y-1 font-medium text-brand-dark/50 dark:text-brand-light/60 font-sans pt-2 border-t border-brand-dark/5 dark:border-brand-dark/50/80 w-full max-w-[200px]">
                  <p className="flex items-center gap-2 justify-center">
                    <span className="font-bold text-brand-dark/40 dark:text-brand-light/45">
                      Mobile:
                    </span>{" "}
                    {principalContactMobile}
                  </p>
                  <p className="flex items-center gap-2 justify-center">
                    <span className="font-bold text-brand-dark/40 dark:text-brand-light/45">
                      Email:
                    </span>{" "}
                    {principalContactEmail}
                  </p>
                </div>
              </div>

              {/* Right Column: Principal message content */}
              <div className="lg:col-span-8 space-y-6 relative">
                {/* Big Quote marks */}
                <Quote className="absolute -top-12 -left-6 w-16 h-16 text-brand-dark/20/60 dark:text-brand-dark/80/40 pointer-events-none transform -scale-x-100" />

                <div className="relative z-10 space-y-4">
                  <h3 className="font-heading font-black text-2xl md:text-3xl text-brand-dark dark:text-brand-light/95 uppercase tracking-tight leading-snug">
                    Nurturing <span className="text-brand-red">Curiosity</span>{" "}
                    & Inspiring Values
                  </h3>
                  <div className="space-y-4 text-brand-dark/60 dark:text-slate-350 font-medium leading-relaxed text-sm md:text-base">
                    <p>{principalMsg}</p>
                    <p>
                      Every student brings their own unique talents and
                      aspirations. Our responsibility is to facilitate an
                      structure that encourages exploration, promotes athletic
                      excellence, and provides strong mentorship. We welcome
                      parents to join hands with us as partners in their
                      children's growth path.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-brand-dark/5 dark:border-brand-dark/50/80">
                    <span className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-sm uppercase block">
                      Warm Regards,
                    </span>
                    <span className="font-sans font-bold text-brand-red text-sm">
                      {principalName}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Curriculum Section */}
      <section
        id="curriculum"
        className="py-16 md:py-24 border-t border-b border-brand-dark/5 dark:border-brand-dark/60 bg-brand-dark/5/50 dark:bg-brand-dark/95/20 scroll-mt-20"
      >
        <div className="container mx-auto px-6 space-y-12">
          <Heading
            smallTag="Academics & Board"
            title="Academic Curriculum"
            subtitle="Designed to create life-long learners through structural academic milestones."
            align="center"
            tagColor="text-brand-red dark:text-brand-yellow"
            titleColor="text-brand-dark dark:text-white"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Board card */}
            <div className="bg-white/90 dark:bg-brand-dark/90/90 border border-brand-dark/10/60 dark:border-brand-dark/50/60 p-6 rounded-2xl shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-brand-red/35">
              <div>
                <div className="w-12 h-12 bg-brand-red/10 text-brand-red rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                  <Award className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-bold text-lg text-brand-dark dark:text-brand-light/95 mb-2 uppercase tracking-tight">
                  School Board
                </h4>
                <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs font-medium leading-relaxed mb-4">
                  Affiliated under the standard board guidelines for
                  certification.
                </p>
              </div>
              <span className="inline-block px-3 py-1 bg-brand-red/10 text-brand-red font-mono text-xs font-bold rounded w-fit">
                {school.board}
              </span>
            </div>

            {/* School Type card */}
            <div className="bg-white/90 dark:bg-brand-dark/90/90 border border-brand-dark/10/60 dark:border-brand-dark/50/60 p-6 rounded-2xl shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-brand-gold/35">
              <div>
                <div className="w-12 h-12 bg-brand-gold/10 text-brand-gold rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                  <School className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-bold text-lg text-brand-dark dark:text-brand-light/95 mb-2 uppercase tracking-tight">
                  Campus Category
                </h4>
                <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs font-medium leading-relaxed mb-4">
                  Categorized standard of campus operations within the system.
                </p>
              </div>
              <span className="inline-block px-3 py-1 bg-brand-gold/10 text-brand-dark dark:text-brand-gold font-mono text-xs font-bold rounded uppercase w-fit">
                {isFeeder ? "Feeder Center" : "Main Campus"}
              </span>
            </div>

            {/* Schooling Stages */}
            <div className="bg-white/90 dark:bg-brand-dark/90/90 border border-brand-dark/10/60 dark:border-brand-dark/50/60 p-6 rounded-2xl shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-brand-magenta/35">
              <div>
                <div className="w-12 h-12 bg-brand-magenta/10 text-brand-magenta rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                  <Layers className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-bold text-lg text-brand-dark dark:text-brand-light/95 mb-2 uppercase tracking-tight">
                  School Stages
                </h4>
                <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs font-medium leading-relaxed mb-4">
                  Operational grade phases on this campus.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {school.stagesOfSchooling &&
                school.stagesOfSchooling.length > 0 ? (
                  school.stagesOfSchooling.map((stage) => (
                    <span
                      key={stage}
                      className="px-2 py-0.5 bg-brand-dark/10 dark:bg-brand-dark/80 text-brand-dark/60 dark:text-brand-light/80 font-mono text-[9px] font-bold rounded"
                    >
                      {stage}
                    </span>
                  ))
                ) : (
                  <span className="px-2 py-0.5 bg-brand-dark/10 dark:bg-brand-dark/80 text-brand-dark/40 font-mono text-[9px] rounded">
                    MONTESSORI & PRIMARY
                  </span>
                )}
              </div>
            </div>

            {/* Grades Offered */}
            <div className="bg-white/90 dark:bg-brand-dark/90/90 border border-brand-dark/10/60 dark:border-brand-dark/50/60 p-6 rounded-2xl shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-emerald-500/35">
              <div>
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110">
                  <Trophy className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-bold text-lg text-brand-dark dark:text-brand-light/95 mb-2 uppercase tracking-tight">
                  Grades Covered
                </h4>
                <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs font-medium leading-relaxed mb-4">
                  Offering curriculum starting from kindergarten classes up to:
                </p>
              </div>
              <span className="inline-block px-3 py-1 bg-brand-dark/10 dark:bg-brand-dark/80 text-brand-dark dark:text-brand-light/90 font-sans font-bold text-xs rounded uppercase w-fit">
                Upto Grade {school.uptoGrade || "XII"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Philosophy (Standpoints, Core Values & Vision Mission) */}
      <section className="py-16 md:py-24 bg-transparent">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <StandpointsWheel />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center">
            <CoreValuesSection />
          </div>
        </div>
      </section>

      <VisionMission />

      {/* Five Arts Curriculum */}
      <FiveArts />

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

      {/* Achievements & Awards Carousel */}
      <AchievementsAndAwards />

      {/* 6. Infrastructure Section */}
      <section
        id="infrastructure"
        className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20"
      >
        <div className="space-y-12">
          <Heading
            smallTag="Our Campus Setup"
            title="Infrastructure Details"
            subtitle="World class campus features developed to make learning safe and effective."
            align="center"
            tagColor="text-brand-red dark:text-brand-yellow"
            titleColor="text-brand-dark dark:text-white"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Smart Classrooms */}
            <div className="bg-white dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group">
              <div className="h-48 overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=600&auto=format&fit=crop"
                  alt="Smart Classrooms"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-brand-red/15 mix-blend-multiply" />
              </div>
              <div className="p-6 space-y-3">
                <h4 className="font-heading font-bold text-lg text-brand-dark dark:text-brand-light/95 uppercase">
                  Smart Classrooms
                </h4>
                <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs leading-relaxed font-medium">
                  Equipped with modern multimedia digital panels, interactive
                  projectors, and ergonomic seating arrays to stimulate visual
                  comprehension.
                </p>
              </div>
            </div>

            {/* Science & Computer Labs */}
            <div className="bg-white dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group">
              <div className="h-48 overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=600&auto=format&fit=crop"
                  alt="Modern Labs"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-brand-gold/15 mix-blend-multiply" />
              </div>
              <div className="p-6 space-y-3">
                <h4 className="font-heading font-bold text-lg text-brand-dark dark:text-brand-light/95 uppercase">
                  Science & Technology Labs
                </h4>
                <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs leading-relaxed font-medium">
                  State of the art laboratory infrastructure designed for
                  Physics, Chemistry, Biology, and Computer Science experiments.
                </p>
              </div>
            </div>

            {/* Library */}
            <div className="bg-white dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group">
              <div className="h-48 overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=600&auto=format&fit=crop"
                  alt="Resource Library"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-brand-magenta/15 mix-blend-multiply" />
              </div>
              <div className="p-6 space-y-3">
                <h4 className="font-heading font-bold text-lg text-brand-dark dark:text-brand-light/95 uppercase">
                  Learning Resource Center
                </h4>
                <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs leading-relaxed font-medium">
                  A massive collection of reference textbooks, fictional reading
                  logs, journals, and digital research setups for student
                  explorations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Facilities Section (Include: Transport, Extra-curriculum, Sports) */}
      <section
        id="facilities"
        className="py-16 md:py-24 border-t border-b border-brand-dark/5 dark:border-brand-dark/60 bg-brand-dark/5/50 dark:bg-brand-dark/95/20 scroll-mt-20"
      >
        <div className="container mx-auto px-6 space-y-12">
          <Heading
            smallTag="Operational Amenities"
            title="Operational Facilities"
            subtitle="Extending comprehensive services ensuring child development and transport support."
            align="center"
            tagColor="text-brand-red dark:text-brand-yellow"
            titleColor="text-brand-dark dark:text-white"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Transport */}
            <div className="bg-white dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-8 rounded-2xl shadow-sm space-y-5">
              <div className="w-12 h-12 bg-brand-dark/10 dark:bg-brand-dark/80 text-brand-red rounded-xl flex items-center justify-center font-bold">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124l-.09-1.424m-12.75-5.25a2.25 2.25 0 00-2.25-2.25H3.75m16.5 4.5H18m0 0V9M12 9.75v3.75m0 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h16.5M12 9.75c0-.828-.672-1.5-1.5-1.5H5.25A2.25 2.25 0 003 10.5v2.25m9-3c0-.828.672-1.5 1.5-1.5h5.25a2.25 2.25 0 012.25 2.25v2.25"
                  />
                </svg>
              </div>
              <h4 className="font-heading font-black text-lg text-brand-dark dark:text-brand-light/95 uppercase tracking-tight">
                Secure Transport
              </h4>
              <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs leading-relaxed font-medium">
                Our campus features GPS-tracked school buses operated by highly
                trained, verification-checked drivers. Routes cover all prime
                residential spots with chaperones on board for child safety.
              </p>
            </div>

            {/* Extra-curriculum */}
            <div className="bg-white dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-8 rounded-2xl shadow-sm space-y-5">
              <div className="w-12 h-12 bg-brand-dark/10 dark:bg-brand-dark/80 text-brand-gold rounded-xl flex items-center justify-center font-bold">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 9l10.5-3m0 0L21 8.25M19.5 6C18.12 6 17 7.12 17 8.5c0 .78.36 1.48.92 1.94L18 13.5M10.5 12H9m1.5 0c0-.828-.672-1.5-1.5-1.5H5.25A2.25 2.25 0 003 12.75v2.25m9-3c0-.828.672-1.5 1.5-1.5h5.25A2.25 2.25 0 0121 12.75v2.25m-9-3v3.75m0 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m0-3h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5V18"
                  />
                </svg>
              </div>
              <h4 className="font-heading font-black text-lg text-brand-dark dark:text-brand-light/95 uppercase tracking-tight">
                Extra-Curricular Clubs
              </h4>
              <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs leading-relaxed font-medium">
                Encouraging holistic artistic potential through scheduled clubs
                in Western & Classical music, Bharatanatyam dance, fine arts,
                crafts work, coding workshops, and junior robotics.
              </p>
            </div>

            {/* Sports */}
            <div className="bg-white dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-8 rounded-2xl shadow-sm space-y-5">
              <div className="w-12 h-12 bg-brand-dark/10 dark:bg-brand-dark/80 text-brand-magenta rounded-xl flex items-center justify-center font-bold">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
                  />
                </svg>
              </div>
              <h4 className="font-heading font-black text-lg text-brand-dark dark:text-brand-light/95 uppercase tracking-tight">
                Sports Academy
              </h4>
              <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs leading-relaxed font-medium">
                Featuring structured track athletics, football setups, indoor
                shuttle fields, basketball courts, martial arts instructions
                (Karate), and weekly sessions of structural Yoga.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Parent Trust Section */}
      <section
        id="parent-trust"
        className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20"
      >
        <div className="space-y-12">
          <Heading
            smallTag="Community Reviews"
            title="Parent Trust"
            subtitle="Read what parents of our students have to say about the ACHARIYA education system."
            align="center"
            tagColor="text-brand-red dark:text-brand-yellow"
            titleColor="text-brand-dark dark:text-white"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow relative"
              >
                {/* Review stars */}
                <div className="flex gap-1 text-brand-gold mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-brand-dark/60 dark:text-brand-light/60 text-xs italic font-medium leading-relaxed mb-6">
                  "{test.text}"
                </p>
                <div>
                  <span className="font-heading font-bold text-sm text-brand-dark dark:text-brand-light/95 block">
                    {test.name}
                  </span>
                  <span className="text-[10px] font-bold text-brand-dark/40 font-sans uppercase">
                    {test.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wonders of the World */}
      <WondersOfTheWorld />

      {/* FAQ Section */}
      <Faq />

      {/* 9. Success Stories Section */}
      <section
        id="success-stories"
        className="py-16 md:py-24 border-t border-b border-brand-dark/5 dark:border-brand-dark/60 bg-brand-dark/5/50 dark:bg-brand-dark/95/20 scroll-mt-20"
      >
        <div className="container mx-auto px-6 space-y-12">
          <Heading
            smallTag="Outstanding Records"
            title="Success Stories"
            subtitle="Celebrating the stellar accolades and performance of our students across sectors."
            align="center"
            tagColor="text-brand-red dark:text-brand-yellow"
            titleColor="text-brand-dark dark:text-white"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((story, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-brand-dark/90 border border-brand-dark/10 dark:border-brand-dark/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
              >
                <div className="h-56 overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-brand-red/5 mix-blend-multiply" />
                  <div className="absolute top-4 left-4 bg-brand-red text-white text-[10px] font-bold font-mono px-3 py-1 rounded-full uppercase tracking-wider">
                    Topper / Champion
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <span className="text-xs font-bold text-brand-magenta uppercase font-mono tracking-wider block">
                    {story.accolade}
                  </span>
                  <h4 className="font-heading font-black text-brand-dark dark:text-brand-light/95 text-lg uppercase">
                    {story.name}
                  </h4>
                  <p className="text-brand-dark/50 dark:text-brand-light/60 text-xs leading-relaxed font-medium">
                    {story.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
    </main>
  );
}
