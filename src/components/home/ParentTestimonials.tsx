import React from "react";
import Heading from "../ui/Heading";
import { Quote } from "lucide-react";

export interface TestimonialItem {
  name: string;
  role: string;
  text: string;
  image?: string;
}

interface ParentTestimonialsProps {
  testimonialsList?: TestimonialItem[];
}

const defaultTestimonials: TestimonialItem[] = [
  {
    name: "Meera R.",
    role: "Parent of Mont 2 Student",
    text: "Selecting ACHARIYA's Montessori model has been the best decision for my toddler. The development of self-help skills and confidence is truly visible."
  },
  {
    name: "Vijay Kumar",
    role: "Parent of Grade X Student",
    text: "The teachers pay personal attention to each student. The integration of technology inside classrooms has helped my child stay highly engaged."
  },
  {
    name: "Anitha Selvam",
    role: "Parent of Grade V Student",
    text: "ACHARIYA goes beyond textbook study. The values they inculcate, along with extra-curricular options like yoga and dance, provide perfect balance."
  }
];

// Helper to assign different soft colors to user initial circles
const initialColors = [
  "bg-brand-red/10 text-brand-red",
  "bg-brand-magenta/10 text-brand-magenta",
  "bg-[#4F80C7]/10 text-[#4F80C7]",
  "bg-[#7C3EA1]/10 text-[#7C3EA1]",
  "bg-[#EF8328]/10 text-[#EF8328]",
];

const ParentTestimonials: React.FC<ParentTestimonialsProps> = ({ testimonialsList }) => {
  const displayList = testimonialsList && testimonialsList.length > 0 ? testimonialsList : defaultTestimonials;

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-brand-dark/5 dark:bg-brand-dark/95/20 scroll-mt-20 border-t border-brand-dark/5 dark:border-brand-dark/60">
      <div className="container mx-auto px-6">
        <Heading
          smallTag="Parent Trust"
          title="What Parents Say About Us"
          subtitle="Hear from our active parent community about how ACHARIYA's child-centric model shapes their children's learning pathways."
          align="center"
          tagColor="text-brand-red dark:text-brand-yellow"
          titleColor="text-brand-dark dark:text-white"
        />

        {/* Testimonials 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
          {displayList.map((item, index) => {
            const initial = item.name.charAt(0).toUpperCase();
            const colorClass = initialColors[index % initialColors.length];

            return (
              <div
                key={index}
                className="bg-white dark:bg-slate-900 border border-brand-dark/10 dark:border-brand-dark/50 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  {/* Quote Icon */}
                  <Quote className="w-8 h-8 text-brand-red/20 mb-4 transform -scale-x-100" />
                  
                  {/* Text */}
                  <p className="text-brand-dark/70 dark:text-brand-light/80 italic text-sm md:text-base leading-relaxed mb-6 font-medium">
                    &ldquo;{item.text}&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-4 border-t border-brand-dark/5 dark:border-brand-dark/50">
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-full object-cover border border-brand-dark/10 dark:border-brand-dark/50"
                    />
                  ) : (
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${colorClass}`}>
                      {initial}
                    </div>
                  )}
                  <div>
                    <h4 className="font-sans font-bold text-brand-dark dark:text-white text-sm">
                      {item.name}
                    </h4>
                    <p className="text-brand-dark/40 dark:text-brand-light/45 text-[10px] font-mono uppercase tracking-wider mt-0.5">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ParentTestimonials;
