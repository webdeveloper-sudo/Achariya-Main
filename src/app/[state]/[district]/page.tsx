import React from "react";
import Image from "next/image";
import Link from "next/link";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import Heading from "@/components/ui/Heading";
import AdmissionForm from "@/components/home/AdmissionForm";
import { getSchoolsList } from "@/utils/schools";
import { slugify } from "@/utils/slugify";
import { 
  MapPin, 
  PhoneCall, 
  Mail, 
  Award, 
  ArrowRight, 
  HelpCircle,
  School,
  GraduationCap
} from "lucide-react";

interface PageProps {
  params: Promise<{
    state: string;
    district: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { state, district } = await params;
  const schools = await getSchoolsList(false);
  const matched = schools.find(
    (s) => slugify(s.state) === state && slugify(s.district) === district
  );
  const stateName = matched ? matched.state : state.replace(/-/g, " ");
  const districtName = matched ? matched.district : district.replace(/-/g, " ");

  return {
    title: `Campuses in ${districtName}, ${stateName} | ACHARIYA Admissions`,
    description: `Admissions open at Achariya campuses in ${districtName}, ${stateName}. Find school codes, contacts, principal message, classes, and map locations.`,
  };
}

export default async function DistrictCampusesPage({ params }: PageProps) {
  const { state, district } = await params;

  // Fetch schools (public mode)
  const schools = await getSchoolsList(false);

  // Filter campuses matching slugs
  const districtSchools = schools.filter(
    (school) =>
      slugify(school.state) === state && slugify(school.district) === district
  );

  // Helpful fallbacks if none matched
  const allDistricts = Array.from(
    new Set(
      schools
        .filter((s) => slugify(s.state) === state)
        .map((s) => s.district)
    )
  )
    .filter(Boolean)
    .map((d) => ({
      name: d,
      slug: slugify(d),
    }));

  if (districtSchools.length === 0) {
    return (
      <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
        <BannerAndBreadCrumb title="Location Not Found" />
        <div className="container mx-auto px-6 py-20 text-center space-y-6 max-w-2xl">
          <HelpCircle className="w-16 h-16 text-brand-red mx-auto animate-bounce" />
          <h2 className="text-3xl font-heading font-black text-brand-dark dark:text-white uppercase">
            District Location Not Found
          </h2>
          <p className="text-sm font-sans text-brand-dark/60 dark:text-brand-light/60">
            We couldn't find any Achariya campuses listed in the district <span className="font-mono text-brand-red">"{district}"</span> for the state <span className="font-mono text-brand-red">"{state}"</span>. Please try one of our active district regions under this state:
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-4">
            {allDistricts.map((d) => (
              <Link
                key={d.slug}
                href={`/${state}/${d.slug}`}
                className="px-6 py-3 bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 hover:border-brand-red rounded-xl font-sans font-bold text-xs uppercase tracking-wider transition-all shadow-xs"
              >
                {d.name} Campuses
              </Link>
            ))}
          </div>

          <div className="pt-6">
            <Link
              href={`/${state}`}
              className="inline-flex items-center gap-2 px-6 py-3 border border-brand-red hover:bg-brand-red hover:text-white text-brand-red font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
            >
              View State Campuses
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const stateName = districtSchools[0].state;
  const districtName = districtSchools[0].district;

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 pb-24">
      {/* Banner */}
      <BannerAndBreadCrumb title={`Campuses in ${districtName}`} />

      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* ── Left Column: Campuses list ──────────────────────────────── */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <Heading
                smallTag={`${stateName} State`}
                title={`Achariya Institutions in ${districtName}`}
                align="left"
              />
              <p className="font-sans text-brand-dark/70 dark:text-brand-light/75 leading-relaxed text-sm md:text-base">
                Achariya operates {districtSchools.length} top-tier campuses in the {districtName} region, providing child-centric Montessori schooling, CBSE secondary, ICSE options, and college-preparatory programs. Explore the contact info, principal profile, and classes offered for each location.
              </p>
            </div>

            {/* List of schools */}
            <div className="space-y-8">
              {districtSchools.map((school) => {
                const schoolSlug = slugify(school.shortName);
                return (
                  <div
                    key={school.id}
                    className="bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 rounded-3xl p-6 md:p-8 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-6 relative overflow-hidden group"
                  >
                    {/* Top border decoration line */}
                    <div className="absolute top-0 left-0 w-full h-[4px] bg-brand-red scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

                    <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                      
                      {/* Name and Basic Metadata */}
                      <div className="space-y-4 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="bg-brand-red/10 text-brand-red font-mono text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                            {school.board}
                          </span>
                          <span className="bg-brand-dark/5 dark:bg-white/5 text-brand-dark/60 dark:text-brand-light/60 font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                            {school.schoolCode}
                          </span>
                          {school.establishedYear && (
                            <span className="text-[10px] text-brand-dark/40 dark:text-white/40 font-mono">
                              Estd. {school.establishedYear}
                            </span>
                          )}
                        </div>

                        <div className="space-y-1">
                          <h4 className="font-heading font-black text-md md:text-lg uppercase tracking-tight text-brand-dark dark:text-white group-hover:text-brand-red transition-colors leading-tight">
                            {school.schoolName}
                          </h4>
                          <p className="text-xs text-brand-dark/40 dark:text-white/40 font-black uppercase tracking-widest font-sans">
                            {school.shortName}
                          </p>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-brand-dark/70 dark:text-brand-light/70 font-sans pt-2">
                          <span className="flex items-start gap-2">
                            <MapPin size={14} className="text-brand-magenta flex-shrink-0 mt-0.5" />
                            <span>
                              {school.address?.line1}, {school.city}
                              {school.address?.pincode && ` - ${school.address.pincode}`}
                            </span>
                          </span>

                          {school.contacts?.admissionNumber && (
                            <span className="flex items-center gap-2">
                              <PhoneCall size={14} className="text-emerald-500 flex-shrink-0" />
                              <a href={`tel:${school.contacts.admissionNumber}`} className="hover:underline">
                                {school.contacts.admissionNumber}
                              </a>
                            </span>
                          )}

                          {school.emails?.general && (
                            <span className="flex items-center gap-2 col-span-1 sm:col-span-2">
                              <Mail size={14} className="text-brand-gold flex-shrink-0" />
                              <a href={`mailto:${school.emails.general}`} className="hover:underline text-brand-magenta font-semibold">
                                {school.emails.general}
                              </a>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Principal Avatar */}
                      {school.principal?.name && (
                        <div className="flex md:flex-col items-center gap-3 bg-brand-dark/2 dark:bg-white/2 p-4 rounded-2xl border border-brand-dark/5 dark:border-white/5 w-full md:w-[180px] text-center">
                          {school.principal.image ? (
                            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-brand-dark/10 dark:border-white/10 mx-auto">
                              <Image
                                src={school.principal.image}
                                alt={school.principal.name}
                                fill
                                sizes="48px"
                                className="object-cover"
                              />
                            </div>
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-brand-red/10 text-brand-red flex items-center justify-center mx-auto">
                              <GraduationCap size={20} />
                            </div>
                          )}
                          <div className="text-left md:text-center">
                            <span className="block text-[8px] uppercase tracking-widest font-mono text-brand-dark/40 dark:text-white/40">
                              Campus Leader
                            </span>
                            <span className="block text-xs font-bold text-brand-dark dark:text-white font-sans truncate max-w-[150px]">
                              {school.principal.name}
                            </span>
                          </div>
                        </div>
                      )}

                    </div>

                    {/* Classes Tags and Action Buttons */}
                    <div className="pt-5 border-t border-brand-dark/5 dark:border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      
                      <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                        {school.classesOffered?.slice(0, 6).map((cls) => (
                          <span
                            key={cls}
                            className="bg-brand-dark/5 dark:bg-[#202020] text-brand-dark/65 dark:text-brand-light/75 text-[9px] font-sans font-bold uppercase tracking-wider px-2 py-1 rounded"
                          >
                            {cls}
                          </span>
                        ))}
                        {(school.classesOffered?.length || 0) > 6 && (
                          <span className="bg-brand-dark/5 dark:bg-[#202020] text-brand-dark/65 dark:text-brand-light/75 text-[9px] font-sans font-bold uppercase tracking-wider px-2 py-1 rounded">
                            +{(school.classesOffered?.length || 0) - 6} More
                          </span>
                        )}
                      </div>

                      <Link
                        href={`/${state}/${district}/${schoolSlug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-red hover:bg-brand-red-dark text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-xs hover:shadow-md"
                      >
                        Explore Campus
                        <ArrowRight size={12} />
                      </Link>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* ── Right Column: Admission Enquiry ─────────────────────────── */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <AdmissionForm
              defaultRegion={districtName}
              sourcePage={`${districtName} District Campuses Page`}
            />
          </div>

        </div>
      </section>
    </main>
  );
}
