import React from "react";
import Image from "next/image";
import Heading from "@/components/ui/Heading";

export interface InfraImage {
  title: string;
  image: string;
}

export interface InfrastructureItem {
  title: string;
  description: string;
  images: InfraImage[];
}

interface SingleSchoolInfrastructureProps {
  infrastructureList?: InfrastructureItem[];
}

const defaultInfrastructure: InfrastructureItem[] = [
  {
    title: "Smart Classrooms",
    description: "Fully digitalized learning spaces equipped with high-definition interactive display panels, multimedia sound systems, and ergonomic seating arrangements designed for active participation.",
    images: [
      {
        title: "Interactive Smart Board Setup",
        image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1200&auto=format&fit=crop"
      },
      {
        title: "Modern Collaborative Seating",
        image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop"
      }
    ]
  },
  {
    title: "Digital Resource Library",
    description: "An extensive repository of physical research books, reference publications, and subscription-based digital libraries accessible via desktop workstations.",
    images: [
      {
        title: "Quiet Reading Zone",
        image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200&auto=format&fit=crop"
      },
      {
        title: "E-Learning Workstations",
        image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200&auto=format&fit=crop"
      }
    ]
  }
];

const SingleSchoolInfrastructure: React.FC<SingleSchoolInfrastructureProps> = ({
  infrastructureList,
}) => {
  const displayList = infrastructureList && infrastructureList.length > 0
    ? infrastructureList
    : defaultInfrastructure;

  return (
    <section id="infrastructure" className="py-16 md:py-24 container mx-auto px-6 scroll-mt-20">
      <Heading
        smallTag="Campus Infrastructure"
        title="Our Campus Facilities"
        subtitle="Explore our state-of-the-art educational environment and infrastructure designed to enhance growth, research, and collaborative learning."
        align="center"
        tagColor="text-brand-red dark:text-brand-yellow"
        titleColor="text-brand-dark dark:text-white"
      />

      <div className="mt-12 space-y-16">
        {displayList.map((item, index) => (
          <div key={index} className="space-y-8">
            {/* Centered Title and Description */}
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h3 className="text-2xl md:text-3xl font-black font-heading text-brand-dark dark:text-white uppercase tracking-tight">
                {item.title}
              </h3>
              <p className="text-brand-dark/70 dark:text-brand-light/70 font-medium text-sm md:text-base leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* 2-Column Grid Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {item.images.map((img, imgIdx) => (
                <div
                  key={imgIdx}
                  className="relative overflow-hidden rounded-2xl group shadow-md hover:shadow-2xl transition-all duration-500 border border-brand-dark/5 dark:border-brand-dark/50 aspect-[4/2]"
                >
                  {/* Background Image */}
                  <Image
                    src={img.image}
                    alt={img.title}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Permanent dark gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10 z-10" />

                  {/* Hover gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tl from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10" />

                  {/* Title overlay - bottom right */}
                  <div className="absolute bottom-0 right-0 z-20 max-w-[80%] p-5 md:p-6 text-right">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1.5">
                      Facility {String(imgIdx + 1).padStart(2, "0")}
                    </span>
                    <h4 className="font-heading font-black text-white text-lg md:text-xl uppercase tracking-tight leading-tight drop-shadow-sm">
                      {img.title}
                    </h4>
                    <div className="flex justify-end mt-2">
                      <div className="h-[2px] w-8 bg-brand-red rounded-full" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SingleSchoolInfrastructure;
