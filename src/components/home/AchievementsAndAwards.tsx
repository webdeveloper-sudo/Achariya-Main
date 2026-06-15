"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";

// Import all 37 awards images
import award1 from "@/assets/images/awards/Awards-1.png";
import award1_1 from "@/assets/images/awards/Awards-1-1.png";
import award1_2 from "@/assets/images/awards/Awards-1-2.png";
import award2 from "@/assets/images/awards/Awards-2.png";
import award3 from "@/assets/images/awards/Awards-3.png";
import award4 from "@/assets/images/awards/Awards-4.png";
import award5 from "@/assets/images/awards/Awards-5.png";
import award6 from "@/assets/images/awards/Awards-6.png";
import award7 from "@/assets/images/awards/Awards-7.png";
import award8 from "@/assets/images/awards/Awards-8.png";
import award9 from "@/assets/images/awards/Awards-9.png";
import award10 from "@/assets/images/awards/Awards-10.png";
import award11 from "@/assets/images/awards/Awards-11.png";
import award12 from "@/assets/images/awards/Awards-12.png";
import award13 from "@/assets/images/awards/Awards-13.png";
import award14 from "@/assets/images/awards/Awards-14.png";
import award15 from "@/assets/images/awards/Awards-15.png";
import award16 from "@/assets/images/awards/Awards-16.png";
import award17 from "@/assets/images/awards/Awards-17.png";
import award18 from "@/assets/images/awards/Awards-18.png";
import award19 from "@/assets/images/awards/Awards-19.png";
import award20 from "@/assets/images/awards/Awards-20.png";
import award21 from "@/assets/images/awards/Awards-21.png";
import award22 from "@/assets/images/awards/Awards-22.png";
import award23 from "@/assets/images/awards/Awards-23.png";
import award24 from "@/assets/images/awards/Awards-24.png";
import award25 from "@/assets/images/awards/Awards-25.png";
import award26 from "@/assets/images/awards/Awards-26.png";
import award27 from "@/assets/images/awards/Awards-27.png";
import award28 from "@/assets/images/awards/Awards-28.png";
import award29 from "@/assets/images/awards/Awards-29.png";
import award30 from "@/assets/images/awards/Awards-30.png";
import award31 from "@/assets/images/awards/Awards-31.png";
import award32 from "@/assets/images/awards/Awards-32.png";
import award33 from "@/assets/images/awards/Awards-33.png";
import awardHonours from "@/assets/images/awards/Awards-Honours.jpg";
import awardHonours1 from "@/assets/images/awards/Awards-Honours-1.jpg";

import Heading from "../ui/Heading";

const awardsList = [
  { id: 1, img: award1, title: "Academic Excellence Award" },
  { id: 2, img: award1_1, title: "Outstanding School Leadership" },
  { id: 3, img: award1_2, title: "Best Infrastructure Recognition" },
  { id: 4, img: award2, title: "Global Education Summit Award" },
  { id: 5, img: award3, title: "Best Curricular Innovation" },
  { id: 6, img: award4, title: "National Sports Achievers Award" },
  { id: 7, img: award5, title: "Community Service Excellence" },
  { id: 8, img: award6, title: "Empowering Minds Recognition" },
  { id: 9, img: award7, title: "Digital Classroom Leadership" },
  { id: 10, img: award8, title: "Holistic Development Award" },
  { id: 11, img: award9, title: "Creative Arts Outstanding Performance" },
  { id: 12, img: award10, title: "Science & Technology Pioneers" },
  { id: 13, img: award11, title: "Eminent Institution Award" },
  { id: 14, img: award12, title: "World Class Pedagogy Honor" },
  { id: 15, img: award13, title: "Best Primary School Model" },
  { id: 16, img: award14, title: "Values-Based Education Award" },
  { id: 17, img: award15, title: "Distinguished Educational Leadership" },
  { id: 18, img: award16, title: "Top Quality Education Standard" },
  { id: 19, img: award17, title: "Meritorious Service Award" },
  { id: 20, img: award18, title: "Elite Campus Architecture Award" },
  { id: 21, img: award19, title: "Outstanding Student Development" },
  { id: 22, img: award20, title: "Green Campus Citation" },
  { id: 23, img: award21, title: "Best Senior Secondary Performance" },
  { id: 24, img: award22, title: "Innovative Learning Environments" },
  { id: 25, img: award23, title: "Sports Development Award" },
  { id: 26, img: award24, title: "Exemplary Teachers Recognition" },
  { id: 27, img: award25, title: "Digital Exam Infrastructure Lead" },
  { id: 28, img: award26, title: "National Education Excellence" },
  { id: 29, img: award27, title: "Best Wellness Practices" },
  { id: 30, img: award28, title: "Exceptional Parent-School Partnership" },
  { id: 31, img: award29, title: "Innovative Co-Curricular Design" },
  { id: 32, img: award30, title: "Student Success Enabler Award" },
  { id: 33, img: award31, title: "ACHARIYA Pride Achievement" },
  { id: 34, img: award32, title: "Pioneering Pedagogic Model" },
  { id: 35, img: award33, title: "Global Standard Certification" },
//   { id: 36, img: awardHonours, title: "Honorary Academic Recognition" },
//   { id: 37, img: awardHonours1, title: "Distinguished Alumni Award" }
];

const AchievementsAndAwards = () => {
  const [swiperRef, setSwiperRef] = useState<any | null>(null);
  const [activeAward, setActiveAward] = useState<any | null>(null);

  return (
    <section id="awards" className="py-20 relative bg-transparent overflow-hidden">
      {/* Inline Styles specifically for Swiper overlap and scaling */}
      <style>{`
        /* 
          Strictly hide any slides Swiper considers outside the "visible" range.
          With slidesPerView=5, exactly 5 slides will have .swiper-slide-visible
        */
        .awards-swiper .swiper-slide {
          opacity: 0 !important;
          pointer-events: none;
          transition: opacity 0.5s ease;
          visibility: hidden;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          transform-style: preserve-3d;
          -webkit-transform-style: preserve-3d;
        }
        .awards-swiper .swiper-slide-visible {
          opacity: 1 !important;
          pointer-events: auto;
          visibility: visible;
        }
        
        /* Make the center active item pop out significantly larger */
        .awards-swiper .swiper-slide > div {
          transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1) !important;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          transform: translateZ(0);
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .awards-swiper .swiper-slide-active > div {
          transform: scale(1.1) translateY(-10px) translateZ(0) !important;
          z-index: 50;
        }
      `}</style>

      <div className="flex flex-col items-center relative z-10 container mx-auto px-6 w-full">
        {/* Section Header */}
        <Heading
          smallTag="Recognition & Glory"
          title="Achievements & Awards"
          subtitle="Celebrating our milestones, leadership, and outstanding accomplishments in global education."

          align="center"
        />

        {/* Carousel Container */}
        <div className="relative w-full flex items-center justify-center px-2 md:px-8">
          {/* Left Navigation Button */}
          <button
            onClick={() => swiperRef?.slidePrev()}
            className="absolute left-0 md:left-2 z-10 w-12 h-12 flex items-center justify-center rounded-full border bg-brand-red text-white hover:scale-110 transition duration-300 shadow-md hover:shadow-xl cursor-pointer"
            aria-label="Previous award slide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          <div className="w-full overflow-hidden flex justify-center px-4 md:px-12">
            <Swiper
              modules={[EffectCoverflow, Autoplay]}
              effect="coverflow"
              breakpoints={{
                320: { slidesPerView: 1 },
                640: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
                1280: { slidesPerView: 5 },
              }}
              watchSlidesProgress={true}
              centeredSlides={true}
              pagination={false}
              loop={true}
              slideToClickedSlide={true}
              spaceBetween={20}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: false,
              }}
              onSwiper={setSwiperRef}
              className="w-full awards-swiper py-10"
            >
              {awardsList.map((award) => (
                <SwiperSlide key={award.id} className="flex justify-center">
                  {/* Clickable Card for each Award */}
                  <div
                    onClick={() => setActiveAward(award)}
                    className="relative w-full h-[260px] sm:h-[300px] md:h-[340px] lg:h-[385px] bg-white dark:bg-brand-dark/90 border border-brand-dark/5 dark:border-brand-dark/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center p-2 group cursor-pointer"
                  >
                          <img
                        src={award.img.src}
                        alt={award.title}
                        className="object-contain max-h-full max-w-full h-full w-full z-10 transition-transform duration-500 group-hover:scale-105"
                      />
                 
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Right Navigation Button */}
          <button
            onClick={() => swiperRef?.slideNext()}
            className="absolute right-0 md:right-2 z-10 w-12 h-12 flex items-center justify-center rounded-full border bg-brand-red text-white hover:scale-110 transition duration-300 shadow-md hover:shadow-xl cursor-pointer"
            aria-label="Next award slide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Lightbox / Zoom-in Modal for Awards */}
      {activeAward && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm transition-opacity duration-300 cursor-pointer"
          onClick={() => setActiveAward(null)}
        >
          <div 
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center p-4 bg-brand-dark/90/40 rounded-2xl"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the container itself
          >
            {/* Close Button */}
            <button
              className="absolute -top-12 right-0 md:right-4 text-white hover:text-brand-red text-2xl font-bold cursor-pointer bg-brand-dark/80/60 p-2.5 rounded-full transition-colors border border-brand-dark/40/50"
              onClick={() => setActiveAward(null)}
              aria-label="Close modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* High-res Image display */}
            <img
              src={activeAward.img.src}
              alt={activeAward.title}
              className="max-w-full max-h-[70vh] object-contain rounded-lg shadow-2xl border border-brand-dark/40/50 bg-white"
            />

            {/* Title display */}
            <h3 className="text-white text-lg md:text-xl font-heading font-bold mt-5 uppercase text-center tracking-wide px-4">
              {activeAward.title}
            </h3>
          </div>
        </div>
      )}
    </section>
  );
};

export default AchievementsAndAwards;