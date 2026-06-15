"use client";

import React from "react";

import riseBg from "@/assets/images/art-elements/rise-2.png";
import halfRound from "@/assets/images/art-elements/Half-round-1.png";

import art1 from "@/assets/images/art-elements/art-1.png";
import art2 from "@/assets/images/art-elements/art-2.png";
import art3 from "@/assets/images/art-elements/art-3-1.png";
import art4 from "@/assets/images/art-elements/art-4.png";
import art5 from "@/assets/images/art-elements/art-5.png";

import label1 from "@/assets/images/art-elements/Art-name-1-4.png";
import label2 from "@/assets/images/art-elements/Art-name-1-5.png";
import label3 from "@/assets/images/art-elements/Art-name-3.png";
import label4 from "@/assets/images/art-elements/Art-name-5-2.png";
import label5 from "@/assets/images/art-elements/Art-name-5-1.png";

export default function FiveArts() {
  return (
    <section
      id="five-arts"
      className="relative w-full overflow-hidden scroll-mt-20"
      style={{
        backgroundColor: "transparent",
        backgroundImage:
          "linear-gradient(180deg, #EC1C24 0%, #FBED1A 100%)",
      }}
    >
      {/* Main artwork area */}
      <div
        className="
          relative
          w-full
          overflow-hidden

          h-[340px]
          sm:h-[420px]
          md:h-[500px]
          lg:h-[540px]
          xl:h-[560px]
        "
      >
        {/* Sunburst Background */}
        <img
          src={riseBg.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-[0.2]"
        />

        {/* ===== MALLAKHAMB ===== */}
        <div
          className="
            absolute z-20

            bottom-[55px]
            sm:bottom-[65px]
            md:bottom-[75px]
            lg:bottom-[85px]
            xl:bottom-[90px]

            left-[4%]
            sm:left-[6%]
            md:left-[8%]
            lg:left-[11%]
            xl:left-[15%]
          "
        >
          <img
            src={label5.src}
            alt="Mallakhamb"
            className="
              absolute

              -top-4
              sm:-top-5
              md:-top-6
              xl:-top-8

              left-0

              w-[70px]
              sm:w-[90px]
              md:w-[110px]
              lg:w-[130px]
              xl:w-[160px]
            "
          />

          <img
            src={art1.src}
            alt="Mallakhamb"
            className="
              object-contain

              w-[90px]
              sm:w-[120px]
              md:w-[140px]
              lg:w-[170px]
              xl:w-[200px]
            "
          />
        </div>

        {/* ===== YOGA ===== */}
        <div
          className="
            absolute z-20

            bottom-[80px]
            sm:bottom-[95px]
            md:bottom-[110px]
            lg:bottom-[125px]
            xl:bottom-[140px]

            left-[18%]
            sm:left-[20%]
            md:left-[22%]
            lg:left-[25%]
            xl:left-[29%]
          "
        >
          <img
            src={label4.src}
            alt="Yoga"
            className="
              absolute

              -top-5
              md:-top-6
              xl:-top-8

              left-2
              md:left-4
              xl:left-6

              w-[80px]
              sm:w-[100px]
              md:w-[120px]
              lg:w-[140px]
              xl:w-[170px]
            "
          />

          <img
            src={art2.src}
            alt="Yoga"
            className="
              object-contain

              w-[100px]
              sm:w-[130px]
              md:w-[160px]
              lg:w-[190px]
              xl:w-[220px]
            "
          />
        </div>

        {/* ===== MEDITATION ===== */}
        <div
          className="
            absolute
            left-1/2
            z-30
            -translate-x-1/2

            bottom-[105px]
            sm:bottom-[125px]
            md:bottom-[145px]
            lg:bottom-[160px]
            xl:bottom-[170px]
          "
        >
          <img
            src={label3.src}
            alt="Meditation"
            className="
              absolute
              left-1/2
              -translate-x-1/2

              -top-7
              md:-top-9
              xl:-top-12

              w-[90px]
              sm:w-[110px]
              md:w-[140px]
              lg:w-[160px]
              xl:w-[180px]
            "
          />

          <img
            src={art3.src}
            alt="Meditation"
            className="
              object-contain

              w-[130px]
              sm:w-[170px]
              md:w-[210px]
              lg:w-[240px]
              xl:w-[270px]
            "
          />
        </div>

        {/* ===== SILAMBAM ===== */}
        <div
          className="
            absolute z-20

            bottom-[80px]
            sm:bottom-[95px]
            md:bottom-[110px]
            lg:bottom-[125px]
            xl:bottom-[135px]

            right-[18%]
            sm:right-[20%]
            md:right-[22%]
            lg:right-[25%]
            xl:right-[29%]
          "
        >
          <img
            src={label1.src}
            alt="Silambam"
            className="
              absolute

              -top-6
              md:-top-8
              xl:-top-12

              left-4
              md:left-6
              xl:left-10

              w-[80px]
              sm:w-[100px]
              md:w-[120px]
              lg:w-[140px]
              xl:w-[170px]
            "
          />

          <img
            src={art4.src}
            alt="Silambam"
            className="
              object-contain

              w-[100px]
              sm:w-[130px]
              md:w-[160px]
              lg:w-[190px]
              xl:w-[220px]
            "
          />
        </div>

        {/* ===== CHESS ===== */}
        <div
          className="
            absolute z-20

            bottom-[55px]
            sm:bottom-[65px]
            md:bottom-[75px]
            lg:bottom-[85px]
            xl:bottom-[90px]

            right-[4%]
            sm:right-[6%]
            md:right-[8%]
            lg:right-[12%]
            xl:right-[18%]
          "
        >
          <img
            src={label2.src}
            alt="Chess"
            className="
              absolute
              left-1/2
              -translate-x-1/2

              -top-6
              md:-top-10
              xl:-top-16

              w-[70px]
              sm:w-[90px]
              md:w-[110px]
              lg:w-[130px]
              xl:w-[160px]
            "
          />

          <img
            src={art5.src}
            alt="Chess"
            className="
              object-contain

              w-[70px]
              sm:w-[90px]
              md:w-[110px]
              lg:w-[140px]
              xl:w-[170px]
            "
          />
        </div>

        {/* White Arch */}
        <img
          src={halfRound.src}
          alt=""
          className="
            absolute
            bottom-0
            left-1/2
            z-40
            max-w-none
            -translate-x-1/2

            w-[240%]
            sm:w-[180%]
            md:w-[120%]
            lg:w-[90%]
            xl:w-[70%]
          "
        />

        {/* Content */}
        <div
          className="
            absolute
            left-1/2
            z-50
            flex
            -translate-x-1/2
            flex-col
            items-center
            text-center

            bottom-[8px]
            md:bottom-[12px]
            xl:bottom-[18px]

            w-full
            max-w-[900px]

            px-4
            sm:px-6
            md:px-8
          "
        >
          <h3
            className="
              mb-1
              font-extrabold
              uppercase
              leading-none
              text-[#ef1d1d]

              text-[20px]
              sm:text-[24px]
              md:text-[28px]
              lg:text-[32px]
              xl:text-[34px]
            "
          >
            5 Arts
          </h3>

          <p
            className="
              max-w-[820px]
              text-[#6f7682]

              text-[10px]
              sm:text-[11px]
              md:text-[12px]
              lg:text-[14px]
              xl:text-[15px]

              leading-[1.4]
              md:leading-[1.6]
              xl:leading-[1.8]
            "
          >
            A powerful blend of Meditation, Mallakhamb, Yoga, Silambam, and
            Chess as part of our Achariyan Curriculum that nurtures the body,
            sharpens the mind, and strengthens the spirit.
          </p>
        </div>
      </div>
    </section>
  );
}