"use client";

import {
  Trophy,
  UserCheck,
  ClipboardCheck,
  HandFist,
  HandHeart,
  Lightbulb,
  Zap,
  Users,
  Handshake,
  Globe,
  Flower2,
  Brain,
} from "lucide-react";
import CoreValuesWheel from "../ui/CoreValuesWheel";
import Heading from "../ui/Heading";

const valuesList = [
  {
    title: "Assertiveness",
    description: "Expressing thoughts and feelings clearly and confidently.",
    color: "#ED1C24",
    Icon: UserCheck,
  },
  {
    title: "Accountability",
    description: "Taking ownership of actions and their outcomes.",
    color: "#A7D9E8",
    Icon: ClipboardCheck,
  },
  {
    title: "Boldness",
    description: "Having the courage to take risks and try new things.",
    color: "#F57C20",
    Icon: HandFist,
  },
  {
    title: "Commitment",
    description: "Dedicating time and effort to reach goals.",
    color: "#8BC53F",
    Icon: HandHeart,
  },
  {
    title: "Creativity",
    description: "Finding innovative solutions and thinking outside the box.",
    color: "#7C3EA1",
    Icon: Lightbulb,
  },
  {
    title: "Energy",
    description: "Bringing passion and enthusiasm to every endeavor.",
    color: "#F58220",
    Icon: Zap,
  },
  {
    title: "Individuality",
    description: "Celebrating unique strengths, perspectives, and talents.",
    color: "#9CCB3B",
    Icon: Users,
  },
  {
    title: "Integrity",
    description: "Acting with honesty, ethics, and strong moral principles.",
    color: "#ED1C24",
    Icon: Handshake,
  },
  {
    title: "Responsibility",
    description: "Caring for oneself, others, and the environment.",
    color: "#A8D8E8",
    Icon: Globe,
  },
  {
    title: "Spirituality",
    description: "Developing inner peace, mindfulness, and higher purpose.",
    color: "#EC267C",
    Icon: Flower2,
  },
  {
    title: "Skillfulness",
    description: "Continuously honing practical talents and expertise.",
    color: "#F6E600",
    Icon: Brain,
  },
  {
    title: "Mastery",
    description: "Striving for excellence and deep understanding.",
    color: "#4F80C7",
    Icon: Trophy,
  },
];

export default function CoreValuesSection() {
  return (
    <section className="w-full py-12 lg:py-20">
      <div className="mx-auto container">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left Grid */}
          <div className="flex flex-col justify-center h-full">
            {/* Left aligned heading section */}
           <Heading title="Achariya Core Values" smallTag="Core philosophy" align="left"/>
            {/* List of 12 values matching the wheel */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {valuesList.map((item) => {
                const IconComp = item.Icon;
                const isDarkBlueTheme = item.title === "Accountability" || item.title === "Responsibility";
                const isYellowTheme = item.title === "Skillfulness";
                const iconColor = isDarkBlueTheme ? "#1E3A8A" : isYellowTheme ? "#ED1C24" : "#FFFFFF";

                return (
                  <div key={item.title} className="flex gap-3 items-start">
                    <div
                      className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white shadow-xs"
                      style={{ backgroundColor: item.color }}
                    >
                      <IconComp
                        color={iconColor}
                        className="w-4 h-4"
                        style={{ color: iconColor }}
                        strokeWidth={2.5}
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark dark:text-white text-md uppercase tracking-wide">
                        {item.title}
                      </h4>
                      <p className="font-normal text-brand-dark/70 dark:text-brand-light/70 mt-0.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Grid */}
          <div className="flex justify-center">
            <CoreValuesWheel />
          </div>
        </div>
      </div>
    </section>
  );
}
