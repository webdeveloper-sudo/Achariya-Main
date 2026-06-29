import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import bannerBg from "@/assets/images/bg/New-banner-BG.jpg";
import { Sparkles, Calendar, Heart, Award, Gift, Music } from "lucide-react";

export const metadata = {
  title: "School Life & Celebrations | ACHARIYA Celebrations",
  description: "Experience the joy and spirit of ACHARIYA festivals. Learn about Annual Days, cultural fests, Achariya Day celebrations, and BMIT showcases.",
};

const fests = [
  {
    title: "Annual Day Showcase",
    desc: "A grand celebration of music, theatrical performances, dance, and awards ceremony highlighting student talent.",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=600&auto=format&fit=crop",
    icon: <Music className="w-5 h-5 text-brand-red" />,
  },
  {
    title: "ACHARIYA Day",
    desc: "Nurturing values, community spirit, and historical pride through dynamic student parades and exhibitions.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600&auto=format&fit=crop",
    icon: <Sparkles className="w-5 h-5 text-brand-magenta" />,
  },
  {
    title: "Montessori Festivals",
    desc: "Special sensory days, child-led projects, and interactive orientations celebrating early childhood learning.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=600&auto=format&fit=crop",
    icon: <Gift className="w-5 h-5 text-brand-gold" />,
  },
  {
    title: "Sports Day Ceremonies",
    desc: "March-past parades, track events, championship trophies, and specialized formations celebrating team energy.",
    image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=600&auto=format&fit=crop",
    icon: <Award className="w-5 h-5 text-emerald-500" />,
  },
];

export default function CelebrationPage() {
  return (
    <main className="flex-1 bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="School Celebrations" img={bannerBg} />

      {/* ── Section 1: Overview ───────────────────────────────────────── */}
      <section className="py-16 container mx-auto px-6 bg-white dark:bg-brand-dark rounded-b-3xl shadow-sm border-b border-brand-dark/5 dark:border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Heading
            smallTag="celebrating life"
            title="Spreading Joy, Leadership & Cultural Harmony"
            align="center"
          />
          <p className="font-sans text-brand-dark/70 dark:text-brand-light/75 leading-relaxed text-base">
            At ACHARIYA, our mission is to develop individuals who not only excel intellectually but also learn to celebrate life. Through festivals, events, exhibitions, and performance arts, we foster creative self-expression, cultural harmony, and collaborative spirit. Every event is designed to give students ownership, building leadership, organizational skills, and confidence.
          </p>
        </div>
      </section>

      {/* ── Section 2: Celebrations Grid ──────────────────────────────── */}
      <section className="py-16 container mx-auto px-6">
        <Heading
          smallTag="major events"
          title="Festivals & Highlights"
          subtitle="Explore the highlights of community energy and creative displays celebrated across our campuses annually."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {fests.map((fest, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col h-full"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={fest.image}
                  alt={fest.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-w-768px) 100vw, 25vw"
                />
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-brand-red/5 dark:bg-brand-yellow/5 flex items-center justify-center flex-shrink-0">
                      {fest.icon}
                    </div>
                    <h3 className="font-heading font-black text-brand-dark dark:text-white uppercase text-sm tracking-wide">
                      {fest.title}
                    </h3>
                  </div>
                  <p className="font-sans text-xs text-brand-dark/60 dark:text-brand-light/60 leading-relaxed">
                    {fest.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 3: Student Experience ──────────────────────────────── */}
      <section className="py-16 bg-white dark:bg-brand-dark border-t border-brand-dark/5 dark:border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Heading
                smallTag="vibrant environment"
                title="Learning to Celebrate Collaboration"
                align="left"
              />
              <div className="space-y-4 text-brand-dark/70 dark:text-brand-light/75 font-sans leading-relaxed text-sm md:text-base">
                <p>
                  Our campus celebrations are planned and managed dynamically by student clubs, providing hand-on experience in project organization, stage design, scripting, budgeting, and performance leading.
                </p>
                <p>
                  Parents are actively welcomed to join as co-celebrants, fostering a positive, warm, and supportive ecosystem between home and school life.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { count: "10+", label: "Annual Festivals" },
                { count: "100%", label: "Student Team Action" },
                { count: "5000+", label: "Annual Parent Guests" },
                { count: "12+", label: "Creative Clubs" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-brand-light/20 dark:bg-brand-dark/40 border border-brand-dark/5 dark:border-white/5 rounded-2xl p-6 text-center space-y-1"
                >
                  <span className="block text-2xl md:text-3xl font-black text-brand-red dark:text-brand-yellow font-heading">
                    {stat.count}
                  </span>
                  <span className="block text-[10px] uppercase font-mono tracking-wider font-bold text-brand-dark/50 dark:text-brand-light/50">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
