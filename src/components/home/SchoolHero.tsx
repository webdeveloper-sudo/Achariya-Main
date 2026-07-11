"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./hero.css";

import carousel1 from "../../assets/images/banners-and-poster/achariyanew1.jpg";
import carousel2 from "../../assets/images/banners-and-poster/achariyanew2.jpg";
import carousel3 from "../../assets/images/banners-and-poster/new-banner.jpg";
import carousel4 from "../../assets/images/banners-and-poster/Web-Banner_02.png";
import carousel5 from "../../assets/images/banners-and-poster/Web-Banner_03.png";

import mobCarousel1 from "../../assets/images/banners-and-poster/Artboard-1.jpg";
import mobCarousel2 from "../../assets/images/banners-and-poster/Mob-Banner_01.png";
import mobCarousel3 from "../../assets/images/banners-and-poster/Mob-Banner_02.png";
import mobCarousel4 from "../../assets/images/banners-and-poster/Mob-Banner_03.png";
import mobCarousel5 from "../../assets/images/banners-and-poster/Mob-Banner_04.png";

interface SchoolHeroProps {
  schoolCode: string;
  initialImages?: string[];
}

export default function SchoolHero({
  schoolCode,
  initialImages = [],
}: SchoolHeroProps) {
  const [images, setImages] = useState<string[]>(initialImages);

  useEffect(() => {
    // If we don't have initial images, fetch from the database via the API
    if (!initialImages || initialImages.length === 0) {
      const fetchSchoolDetails = async () => {
        try {
          const res = await fetch(`/api/schools/${schoolCode}`);
          if (res.ok) {
            const result = await res.json();
            if (result.success && result.data?.carouselImages?.length > 0) {
              setImages(result.data.carouselImages);
            }
          }
        } catch (error) {
          console.error("Failed to fetch school carousel images:", error);
        }
      };

      fetchSchoolDetails();
    } else {
      setImages(initialImages);
    }
  }, [schoolCode, initialImages]);

  // If dynamic images are present in the database, map them as desktop/mobile slides
  // Otherwise, use the homepage's hardcoded default banners
  const slides = images && images.length > 0
    ? images.map((img) => ({ desktop: img, mobile: img }))
    : [
        { desktop: carousel1, mobile: mobCarousel1 },
        { desktop: carousel2, mobile: mobCarousel2 },
        { desktop: carousel3, mobile: mobCarousel3 },
        { desktop: carousel4, mobile: mobCarousel4 },
        { desktop: carousel5, mobile: mobCarousel5 },
      ];

  return (
    <div className="cs-hero cs-style1 cs-bg cs-fixed_bg cs-shape_wrap_1 relative overflow-hidden h-[80vh] min-h-[500px] flex items-center">
      {/* Swiper Background Slider */}
      <div className="absolute inset-0 z-0">
        <Swiper
          modules={[Autoplay]}
          speed={1000}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          loop={true}
          className="h-full w-full"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index} className="h-full w-full relative">
              <div className="h-full w-full relative overflow-hidden ken-burns">
                <img
                  src={typeof slide.desktop === "object" ? (slide.desktop as any).src : slide.desktop}
                  alt={`School Banner ${index + 1}`}
                  className="h-full w-full object-cover object-center hidden md:block"
                />
                <img
                  src={typeof slide.mobile === "object" ? (slide.mobile as any).src : slide.mobile}
                  alt={`School Banner Mobile ${index + 1}`}
                  className="h-full w-full object-cover object-center block md:hidden"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
