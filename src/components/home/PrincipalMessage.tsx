import React from "react";
import Image from "next/image";

interface PrincipalMessageProps {
  principalName: string;
  principalPhoto: string;
  schoolShortName: string;
  city: string;
  customMessage?: string;
  qualification?: string;
}

const PrincipalMessage: React.FC<PrincipalMessageProps> = ({
  principalName,
  principalPhoto,
  schoolShortName,
  city,
  customMessage,
  qualification,
}) => {
  // Generate a dynamic message if no custom message is provided
  const displayMessage =
    customMessage ||
    `${principalName} is a dynamic leader dedicated to fostering a nurturing and inclusive environment. With years of experience in education, they are passionate about academic excellence and holistic student development. Their vision drives innovative teaching practices, ensuring each child thrives. Under their guidance, the school continues to set new standards of success.`;

  return (
    <section id="principal" className="py-16 md:py-24 bg-white dark:bg-[#090d16] scroll-mt-20">
      {/* Title section (outside of the pink band) */}
      <div className="container mx-auto px-6 mb-8">
        <div className="w-16 h-1 bg-brand-red mb-4"></div>
        <h2 className="text-3xl md:text-4xl font-black font-heading text-brand-dark dark:text-white uppercase tracking-tight">
          Meet the Principal
        </h2>
      </div>

      {/* Pink container band */}
      <div className="bg-[#FDECEE] dark:bg-brand-red/5 py-12 md:py-16 px-6 md:px-12">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            {/* Left Column: White Card with border */}
            <div className="lg:col-span-6 flex justify-center w-full">
              <div className="relative bg-white dark:bg-slate-900 border-2 border-[#900A22] dark:border-brand-red/40 rounded-[24px] shadow-xl overflow-hidden flex flex-col justify-between w-full max-w-xl transition-all duration-300 hover:shadow-2xl">
                
                {/* Photo and quote */}
                <div className="flex flex-col sm:flex-row gap-6 p-6 sm:p-8 items-start sm:items-center">
                  
                  {/* Photo with yellow diamond decoration */}
                  <div className="relative flex-shrink-0 w-36 h-36 md:w-40 md:h-40 mx-auto sm:mx-0">
                    {/* Yellow Diamond shape */}
                    <div className="absolute top-1 left-1 w-28 h-28 bg-[#FFC72C] rotate-45 rounded-[18px] z-0"></div>
                    
                    {/* Image */}
                    <Image
                      src={principalPhoto}
                      alt={principalName}
                      width={160}
                      height={160}
                      unoptimized
                      className="relative z-10 w-full h-full object-cover rounded-2xl border-2 border-white shadow-sm"
                    />
                  </div>
                  
                  {/* Meet Title and Quote */}
                  <div className="flex-1 text-center sm:text-left z-10">
                    <h3 className="text-brand-red font-heading font-black text-xl md:text-2xl uppercase tracking-tight">
                      Meet the Principal
                    </h3>
                    <p className="text-brand-dark/70 dark:text-brand-light/75 italic text-sm md:text-base leading-relaxed mt-2 font-medium">
                      &ldquo;Change is the end result of all true learning&rdquo;
                    </p>
                  </div>
                </div>

                {/* Bottom Red Banner */}
                <div className="bg-[#900A22] text-white px-6 py-4 rounded-tr-[24px] w-fit max-w-[90%] sm:max-w-[85%] shadow-md self-start z-10">
                  <h4 className="font-sans font-bold text-sm md:text-base leading-snug tracking-wide">
                    {principalName} {qualification && <span className="text-xs font-normal">({qualification})</span>}
                  </h4>
                  <p className="text-white/80 text-[10px] md:text-xs font-semibold tracking-wider uppercase mt-1">
                    Principal at {schoolShortName}, {city}
                  </p>
                </div>
                
              </div>
            </div>

            {/* Right Column: Message Paragraph */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-brand-dark/80 dark:text-brand-light/90 font-medium leading-relaxed text-sm md:text-lg">
                {displayMessage}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrincipalMessage;
