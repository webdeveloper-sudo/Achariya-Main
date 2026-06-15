"use client";

import React from "react";
import parse from "html-react-parser";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./hero.css";
import Button from "../ui/Button";
import carousel1 from "../../assets/images/banners-and-poster/achariyanew1.jpg";
import carousel2 from "../../assets/images/banners-and-poster/achariyanew2.jpg";
import carousel3 from "../../assets/images/banners-and-poster/new-banner.jpg";
import carousel4 from "../../assets/images/banners-and-poster/Web-Banner_02.png";
import carousel5 from "../../assets/images/banners-and-poster/Web-Banner_03.png";

import mobCarousel1 from "../../assets/images/banners-and-poster/Artboard-1.jpg"
import mobCarousel2 from "../../assets/images/banners-and-poster/Mob-Banner_01.png"
import mobCarousel3 from "../../assets/images/banners-and-poster/Mob-Banner_02.png"
import mobCarousel4 from "../../assets/images/banners-and-poster/Mob-Banner_03.png"
import mobCarousel5 from "../../assets/images/banners-and-poster/Mob-Banner_04.png"

interface HeroProps {
  title?: string;
  subtitle?: string;
  btnText?: string;
  btnLink?: string;
  socialLinksHeading?: string;
  heroSocialLinks?: any;
  images?: any[];
}

const DEFAULT_SLIDES = [
  { desktop: carousel1, mobile: mobCarousel1 },
  { desktop: carousel2, mobile: mobCarousel2 },
  { desktop: carousel3, mobile: mobCarousel3 },
  { desktop: carousel4, mobile: mobCarousel4 },
  { desktop: carousel5, mobile: mobCarousel5 },
];

export default function Hero({
  title = "ACHARIYA World Class Education",
  subtitle = "Empowering Minds... Enriching Lives.",
  btnText = "Enquire Now",
  btnLink = "#admissions",
  images = [],
}: HeroProps) {
  // Use provided images if available, otherwise use defaults
  // If custom images are provided, we map them as desktop/mobile clones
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
                  src={typeof slide.desktop === "object" ? slide.desktop.src : slide.desktop}
                  alt={`Banner ${index + 1}`}
                  className="h-full w-full object-cover object-center hidden md:block"
                />
                <img
                  src={typeof slide.mobile === "object" ? slide.mobile.src : slide.mobile}
                  alt={`Banner Mobile ${index + 1}`}
                  className="h-full w-full object-cover object-center block md:hidden"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Overlay - Dark gradient cover */}
      {/* <div className="absolute inset-0 bg-black/55 z-10 pointer-events-none" /> */}

      {/* Content */}
      {/* <div className="container mx-auto px-6 relative z-20 w-full text-white">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-4xl md:text-6xl font-black font-heading leading-tight text-white uppercase drop-shadow-md">
            {parse(title)}
          </h1>
          <p className="text-lg md:text-xl font-medium tracking-wide text-brand-dark/20 drop-shadow-md max-w-2xl font-sans">
            {subtitle}
          </p>
          <div className="pt-4 flex gap-4">
            <Button link={btnLink} btnText={btnText} />
          </div>
        </div>
      </div> */}
    </div>
  );
}
