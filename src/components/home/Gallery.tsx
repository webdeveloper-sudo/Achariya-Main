"use client";

import React, { useState } from "react";

const DUMMY_GALLERY_IMAGES = [
  { url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600&auto=format&fit=crop", title: "Learning Together" },
  { url: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=600&auto=format&fit=crop", title: "Creative Art Class" },
  { url: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=600&auto=format&fit=crop", title: "Montessori Play" },
  { url: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=600&auto=format&fit=crop", title: "Science Lab Experiments" },
  { url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=600&auto=format&fit=crop", title: "Library Reading Hour" },
  { url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop", title: "Classroom Interaction" },
  { url: "https://images.unsplash.com/photo-1567057419565-4349c49d8a04?q=80&w=600&auto=format&fit=crop", title: "Music & Rhythm" },
  { url: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=600&auto=format&fit=crop", title: "Sports Day Running" },
  { url: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=600&auto=format&fit=crop", title: "Coding & Technology" },
  
  // Extra images shown on "View More"
  { url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&auto=format&fit=crop", title: "Group Discussion" },
  { url: "https://images.unsplash.com/photo-1491841531255-ac76cf01e35d?q=80&w=600&auto=format&fit=crop", title: "Aesthetic Study Desk" },
  { url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop", title: "Digital Projects" },
  { url: "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=600&auto=format&fit=crop", title: "Morning Assembly" },
  { url: "https://images.unsplash.com/photo-1510531704581-5b2870972060?q=80&w=600&auto=format&fit=crop", title: "Teacher Collaboration" },
  { url: "https://images.unsplash.com/photo-1560785496-3c9d2787718e?q=80&w=600&auto=format&fit=crop", title: "Outdoor Excursion" },
];

export default function Gallery({ customImages }: { customImages?: string[] }) {
  const [showAll, setShowAll] = useState(false);

  // Map customImages list if available to the shape we need, or fallback to dummy list
  const images = React.useMemo(() => {
    if (customImages && customImages.length > 0) {
      return customImages.map((url, i) => ({
        url,
        title: `Campus Gallery #${i + 1}`,
      }));
    }
    return DUMMY_GALLERY_IMAGES;
  }, [customImages]);

  // Display either the first 9 images (3x3 grid) or all available images
  const visibleImages = showAll ? images : images.slice(0, 9);

  return (
    <div className="space-y-10">
      {/* 3x3 Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleImages.map((img, idx) => (
          <div
            key={idx}
            className="relative overflow-hidden rounded-2xl group shadow-md hover:shadow-xl transition-all duration-300 h-64 border border-brand-dark/5 dark:border-brand-dark/50"
          >
            {/* Background image */}
            <div
              className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${img.url})` }}
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 z-10" />
            
            {/* Caption (appears on hover) */}
            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
              <h4 className="font-heading font-bold text-white text-base leading-snug drop-shadow-sm">
                {img.title}
              </h4>
              <span className="text-[10px] uppercase font-mono tracking-widest text-brand-yellow font-bold mt-1 inline-block">
                ACHARIYA CAMPUS LIFE
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* View More Button (only show if there are more than 9 images) */}
      {images.length > 9 && (
        <div className="text-center pt-2">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-brand-dark hover:bg-brand-dark/80 dark:bg-brand-dark/80 dark:hover:bg-brand-dark/70 text-white font-sans font-bold text-xs uppercase tracking-widest rounded-full transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>{showAll ? "View Less" : "View More"}</span>
            <svg
              className={`w-4 h-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
