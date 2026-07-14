import React from "react";
import Link from "next/link";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import Heading from "@/components/ui/Heading";
import { getSchoolsList } from "@/utils/schools";
import { slugify } from "@/utils/slugify";
import { MapPin, School, ArrowRight, HelpCircle } from "lucide-react";

interface PageProps {
  params: Promise<{
    state: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { state } = await params;
  const schools = await getSchoolsList(false);
  const matchedSchool = schools.find((s) => slugify(s.state) === state);
  const stateName = matchedSchool ? matchedSchool.state : state.replace(/-/g, " ");

  return {
    title: `Achariya Campuses in ${stateName} | World-Class Schooling`,
    description: `Explore our multiple-intelligence based Achariya schools and college campuses across ${stateName}. Find contact info, addresses, and admission details.`,
  };
}

export default async function StateCampusesPage({ params }: PageProps) {
  const { state } = await params;

  // Fetch all schools (public list, checkAdminScope = false)
  const schools = await getSchoolsList(false);

  // Filter schools in the selected state
  const stateSchools = schools.filter(
    (school) => slugify(school.state) === state
  );

  // Get all unique states in database for a helpful fallback if none matched
  const allStates = Array.from(new Set(schools.map((s) => s.state)))
    .filter(Boolean)
    .map((st) => ({
      name: st,
      slug: slugify(st),
    }));

  if (stateSchools.length === 0) {
    return (
      <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
        <BannerAndBreadCrumb title="Location Not Found" />
        <div className="container mx-auto px-6 py-20 text-center space-y-6 max-w-2xl">
          <HelpCircle className="w-16 h-16 text-brand-red mx-auto animate-bounce" />
          <h2 className="text-3xl font-heading font-black text-brand-dark dark:text-white uppercase">
            State Location Not Found
          </h2>
          <p className="text-sm font-sans text-brand-dark/60 dark:text-brand-light/60">
            No Achariya campuses are listed under the state slug <span className="font-mono text-brand-red">"{state}"</span>. Please explore our other campus state regions:
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-4">
            {allStates.map((st) => (
              <Link
                key={st.slug}
                href={`/${st.slug}`}
                className="px-6 py-3 bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 hover:border-brand-red rounded-xl font-sans font-bold text-xs uppercase tracking-wider transition-all shadow-xs"
              >
                {st.name} Campuses
              </Link>
            ))}
          </div>

          <div className="pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-red hover:bg-brand-red-dark text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
            >
              Go back Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const stateName = stateSchools[0].state;

  // Group schools by district
  const schoolsByDistrict = stateSchools.reduce((groups, school) => {
    const dist = school.district || "General";
    if (!groups[dist]) {
      groups[dist] = [];
    }
    groups[dist].push(school);
    return groups;
  }, {} as Record<string, typeof stateSchools>);

  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95 pb-24">
      {/* Banner */}
      <BannerAndBreadCrumb title={`Campuses in ${stateName}`} />

      <section className="container mx-auto px-6 py-16 space-y-16">
        
        {/* Intro */}
        <div className="space-y-4 max-w-4xl">
          <Heading
            smallTag="Regional Education Centers"
            title={`Achariya World Class Schooling in ${stateName}`}
            align="left"
          />
          <p className="font-sans text-brand-dark/70 dark:text-brand-light/75 leading-relaxed text-sm md:text-base">
            Achariya operates premium educational institutions across {stateName}, bringing multiple-intelligence centered pedagogy, BMIT brain profiling, advanced STEM labs, and global arts learning to thousands of young learners. Discover our districts and select a campus to view details.
          </p>
        </div>

        {/* Group lists */}
        <div className="space-y-12">
          {Object.entries(schoolsByDistrict).map(([district, districtSchools]) => {
            const districtSlug = slugify(district);
            return (
              <div key={district} className="space-y-6">
                
                {/* District Sub-header with link */}
                <div className="flex items-center justify-between border-b border-brand-dark/5 dark:border-white/5 pb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="text-brand-magenta w-5 h-5" />
                    <h3 className="font-heading font-black text-brand-dark dark:text-white uppercase text-lg tracking-wider">
                      {district} District ({districtSchools.length})
                    </h3>
                  </div>
                  <Link
                    href={`/${state}/${districtSlug}`}
                    className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-brand-red hover:text-brand-red-dark transition-all"
                  >
                    View District List
                    <ArrowRight size={12} />
                  </Link>
                </div>

                {/* Campus cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {districtSchools.map((school) => {
                    const schoolSlug = slugify(school.shortName);
                    return (
                      <div
                        key={school.id}
                        className="bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                      >
                        <div className="space-y-4">
                          <div className="flex items-start justify-between gap-2">
                            <span className="bg-brand-red/10 text-brand-red font-mono text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded">
                              {school.board}
                            </span>
                            {school.establishedYear && (
                              <span className="text-[10px] text-brand-dark/40 dark:text-white/40 font-mono">
                                Estd. {school.establishedYear}
                              </span>
                            )}
                          </div>

                          <div className="space-y-1.5">
                            <h4 className="font-heading font-bold text-sm md:text-base uppercase tracking-tight text-brand-dark dark:text-white leading-tight group-hover:text-brand-red transition-colors">
                              {school.schoolName}
                            </h4>
                            <p className="text-xs text-brand-dark/40 dark:text-brand-light/40 font-bold uppercase tracking-wider font-sans">
                              {school.shortName}
                            </p>
                          </div>

                          <p className="text-xs text-brand-dark/60 dark:text-brand-light/60 font-sans leading-relaxed line-clamp-2">
                            {school.address?.line1}, {school.city}
                          </p>
                        </div>

                        <div className="pt-6 border-t border-brand-dark/5 dark:border-white/5 mt-6 flex justify-between items-center">
                          <span className="text-[11px] font-sans text-brand-dark/50 dark:text-brand-light/50 font-bold">
                            🎒 {school.classesOffered?.length || 0} Classes Offered
                          </span>

                          <Link
                            href={`/${state}/${districtSlug}/${schoolSlug}`}
                            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-brand-red group-hover:translate-x-1 transition-transform"
                          >
                            Explore
                            <ArrowRight size={12} />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            );
          })}
        </div>

      </section>
    </main>
  );
}
