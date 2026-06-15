import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";

// Import Student Images
import wow1 from "@/assets/images/students/Mont-2.jpg";
import wow2 from "@/assets/images/students/primarygirl.jpg";
import wow3 from "@/assets/images/students/Middle.jpg";
import wow4 from "@/assets/images/students/Higher.jpg";

// Import Background Image
import bgImage from "@/assets/images/bg/123755-bg.jpg";


export interface WondersOfTheWorldItem {
  id: number;
  title: string;
  subtitle: string;
  ageLimit: string;
  image: any;
}

export interface WondersOfTheWorldProps {
  smallTag?: string;
  title?: string;
  subtitle?: string;
  align?: "left" | "center" | "right";

  // Customizable color fields (accept Tailwind CSS classes or custom strings)
  titleColor?: string;
  subtitleColor?: string;
  tagColor?: string;
  ageColor?: string;
  bgCardColor?: string;

  // Custom items list to make the component highly reusable
  items?: WondersOfTheWorldItem[];
}

const DEFAULT_ITEMS: WondersOfTheWorldItem[] = [
  {
    id: 1,
    title: "WOW 1",
    subtitle:"World of Wonders",
    ageLimit: "3 years to 5 years",
    image: wow1,
  },
  {
    id: 2,
    title: "WOW 2",
    subtitle: "Working out Wonders",
    ageLimit: "6 years to 10 years",
    image: wow2,
  },
  {
    id: 3,
    title: "WOW 3",
    subtitle: "Worthy of Wonders",
    ageLimit: "11 years to 13 years",
    image: wow3,
  },
  {
    id: 4,
    title: "WOW 4",
    subtitle: "Wonders of the World",
    ageLimit: "14 years to 17 years",
    image: wow4,
  },
];

const WondersOfTheWorld = ({

  items,
}: WondersOfTheWorldProps) => {
  const displayItems = items || DEFAULT_ITEMS;

  return (
    <div style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${bgImage.src})` }} className="bg-cover bg-center bg-no-repeat">
      <div className="w-full py-16 px-4 sm:px-6 lg:px-8 container mx-auto">
      {/* Reusable Heading Component */}
      <Heading
        smallTag="Explour Our"
        title="Wonders of the World"
        subtitle="Nurturing children through key developmental milestones from early years to secondary graduation."
        tagColor="text-brand-gold"
        titleColor="text-white/90"
        subtitleColor="text-white/70"
      />

      {/* Grid of Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayItems.map((wow) => (
          <div
            key={wow.id}
            className={`group relative overflow-hidden rounded-md shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white/80 backdrop-blur-sm dark:bg-brand-dark/90 `}
          >
            {/* Image Container with Zoom effect */}
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={wow.image}
                alt={wow.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              {/* Subtle overlay gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Card Content details */}
            <div className="p-6 flex flex-col justify-between min-h-[140px]">
              <div>
                <h3
                  className={`text-2xl underline underline-offset-8 decoration-3 decoration-brand-red text-center font-extrabold font-heading tracking-tight group-hover:text-brand-red transition-colors duration-300 `}
                >
                  {wow.title}
                </h3>
              </div>
              <span className="text-gray-600 my-4 text-xs text-center">{wow.subtitle}</span>
              <div className=" text-center">
                <p
                  className={`inline-flex items-center gap-1.5 capitalize transition-all duration-300 `}
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    />
                  </svg>
                  {wow.ageLimit}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default WondersOfTheWorld;
