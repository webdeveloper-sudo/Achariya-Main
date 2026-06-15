import React from "react";

import school1 from "@/assets/images/achariya-schools-and-collages/AASC.png";
import school2 from "@/assets/images/achariya-schools-and-collages/ACET.png";
import school3 from "@/assets/images/achariya-schools-and-collages/ABSM.png";
import school4 from "@/assets/images/achariya-schools-and-collages/ACHM.png";
import school5 from "@/assets/images/achariya-schools-and-collages/ASM.png";
import school6 from "@/assets/images/achariya-schools-and-collages/Aklavya.png";
import school7 from "@/assets/images/achariya-schools-and-collages/SSV.png";
import Heading from "./ui/Heading";
import bg from "@/assets/images/bg/paint-textured-background.jpg";

const schoolsAndCollegesData = {
  title: "Our Schools And Colleges",
  logos: [school1.src, school2.src, school3.src, school4.src, school5.src, school6.src, school7.src],
};

/* ================= TYPES ================= */
interface AchariyaSchoolsAndCollegesProps {
  overrideData?: {
    title?: string;
    logos?: string[];
  };
}

/* ================= COMPONENT ================= */
const AchariyaSchoolsAndColleges: React.FC<
  AchariyaSchoolsAndCollegesProps
> = ({ overrideData }) => {
  const finalData = {
    ...schoolsAndCollegesData,
    ...overrideData,
  };

  return (
    <section className="w-full  overflow-hidden"  style={{
        backgroundImage: `url(${bg.src})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}>
      <div className=" mx-auto">
     

        {/* Logo Scroller */}
        <div className=" relative">
          <RowScroller logos={finalData.logos || []} speed="18s" />
        </div>
      </div>

      {/* Component Scoped Styles */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee linear infinite;
        }
      `}</style>
    </section>
  );
};

/* ================= ROW SCROLLER ================= */
const RowScroller = ({
  logos,
  speed = "18s",
}: {
  logos: string[];
  speed?: string;
}) => {
  if (!logos?.length) return null;

  return (
   <div className="py-12"   >
    <div className=" mx-auto">
      <Heading smallTag="Expore our" title="Our Schools And Colleges" />
       <div className="overflow-hidden relative w-full">
      {/* Left Fade */}
      <div className="absolute left-0 top-0 z-10 h-full w-12 bg-gradient-to-r from-white to-transparent pointer-events-none" />

      {/* Right Fade */}
      <div className="absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-white to-transparent pointer-events-none" />

      {/* Scrolling Track */}
      <div
        className="flex items-center gap-10 w-max animate-marquee"
        style={{
          animationDuration: speed,
        }}
      >
        {[...logos, ...logos].map((logo, i) => (
          <div
            key={i}
            className="flex items-center justify-center min-w-[260px] h-32 bg-white rounded-lg border border-gray-100 shadow-sm px-6"
          >
            <img
              src={logo}
              alt={`school-logo-${i}`}
              className="max-w-full md:max-h-48 max-h-32 object-contain  transition duration-300"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
    </div>
   </div>
  );
};

export default AchariyaSchoolsAndColleges;