import React from "react";
import Image from "next/image";
import Link from "next/link";
import Heading from "@/components/ui/Heading";
import BannerAndBreadCrumb from "@/components/ui/BannerAndBreadCrumb";
import heroBannerBg from "@/assets/images/bg/Beyond-academy-banner.jpg";
import { Sparkles, Palette, School, Bed, Navigation, Heart, Dumbbell, Gift, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Beyond Academics | ACHARIYA World Class Education",
  description: "Explore ACHARIYA's rich co-curricular programs: sports academies, the 5 Arts curriculum, premium hostels, safe transport, infrastructure, and community service.",
};

const cards = [
  {
    title: "Sports & Athletics",
    desc: "State-of-the-art training, professional coaching, fitness curricula, and championships in cricket, football, and track.",
    href: "/beyond-academics/sports",
    icon: <Dumbbell className="w-6 h-6 text-brand-red" />,
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "5 Arts Curriculum",
    desc: "Nurturing balanced hemispheres through Meditation, Mallakhamb, Yoga, Silambam, and Chess as part of daily schooling.",
    href: "/beyond-academics/five-arts",
    icon: <Palette className="w-6 h-6 text-brand-magenta" />,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "School Infrastructure",
    desc: "Modern campus spaces, science & robotics labs, smart workspaces, and libraries designed to support learning stages.",
    href: "/beyond-academics/infrastructure",
    icon: <School className="w-6 h-6 text-brand-gold" />,
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Hostel Facilities",
    desc: "Safe, healthy, and premium student residences offering personal mentoring, healthy nutrition, and study guidance.",
    href: "/beyond-academics/hostel",
    icon: <Bed className="w-6 h-6 text-emerald-500" />,
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Transport System",
    desc: "Secure, GPS-tracked bus networks covering major regions with trained drivers and dynamic safety protocols.",
    href: "/beyond-academics/transport",
    icon: <Navigation className="w-6 h-6 text-blue-500" />,
    image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "Community Service",
    desc: "Instilling social leadership and empathy through community campaigns, charity collections, and nature activities.",
    href: "/beyond-academics/community-service",
    icon: <Heart className="w-6 h-6 text-rose-500" />,
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=600&auto=format&fit=crop",
  },
  {
    title: "School Celebrations",
    desc: "Vibrant student life filled with Achariya Days, sports meets, cultural fests, and musical performances.",
    href: "/beyond-academics/celebration",
    icon: <Gift className="w-6 h-6 text-indigo-500" />,
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600&auto=format&fit=crop",
  },
];

export default function BeyondAcademicsPage() {
  return (
    <main className="flex-1 flex flex-col bg-brand-light/20 dark:bg-brand-dark/95">
      {/* Banner */}
      <BannerAndBreadCrumb title="Beyond Academics" img={heroBannerBg} />

      {/* Overview Intro */}
      <section className="py-16 bg-white dark:bg-brand-dark rounded-b-3xl shadow-sm border-b border-brand-dark/5 dark:border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <Heading
            smallTag="holistic development"
            title="Nurturing Mind, Body & Spirit"
            align="center"
          />
          <p className="font-sans text-brand-dark/70 dark:text-brand-light/75 leading-relaxed text-base">
            Achariya education goes beyond classroom instructions. We focus on building leadership, empathy, creative skills, and competitive strength, preparing students to lead lives of choice and abundance. Explore our specialized activities and facilities below.
          </p>
        </div>
      </section>

      {/* Cards List Grid */}
      <section className="py-16 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="group bg-white dark:bg-[#1a1a1a] border border-brand-dark/5 dark:border-white/5 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            >
              {/* Cover Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4 z-10 w-10 h-10 rounded-xl bg-white/95 dark:bg-[#1a1a1a]/95 flex items-center justify-center shadow-md">
                  {card.icon}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-heading font-black text-brand-dark dark:text-white uppercase text-base tracking-wide leading-tight group-hover:text-brand-red dark:group-hover:text-brand-yellow transition-colors duration-200">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-brand-dark/65 dark:text-brand-light/65 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-dark/5 dark:border-white/5">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 font-sans font-bold text-xs uppercase text-brand-red dark:text-brand-yellow hover:translate-x-1 transition-transform duration-200"
                  >
                    Explore Details
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
