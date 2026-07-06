import React from 'react';
import Heading from '@/components/ui/Heading';

const OurEnvironment = () => {
  return (
    <section className="py-16 md:py-24 container mx-auto px-6">
      <div className="mb-12">
        <Heading
          smallTag="Our Environment"
          title="Inside Our Learning Environment"
          subtitle="Discover how curiosity, creativity, and collaboration come together every day."
          align="center"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full">
        {[
          "AQM4_UlADd680PDzoQxhbJ7azYnFdnCCNH1NRRBvQTeqwdc2tcavrsxCKDNjnbAsC9GuUyQfX2Ya0ReuywNuMlShW_NJNLutMp5fQBg_ikol1r",
          "AQPy0cDduwcpUjpskXZKfSLLBhrHqnVcuj_qSR7E5-WNT5xbZ_B-phmNoE-j-IhxeGInLoZGvWwkjsjStqnTuLMOdMZgfCflBROCzZE_lyvy98",
          "AQNlWDCzelkaijFObe2feJC3gVLJADfnDXDv7NOIr54qMCUNn8rvnNcUDn1vBFNmDxk5q2vlazEK16kiYAn74PaAJtxNH8mR4iGbX4M_s5osz9",
        ].map((publicId, index) => (
          <div
            key={index}
            className="rounded-2xl border border-brand-dark/5 dark:border-brand-dark/30 overflow-hidden bg-brand-dark/95 shadow-md hover:shadow-xl hover:border-brand-red/20 dark:hover:border-brand-yellow/20 transition-all duration-300 w-full mx-auto group"
          >
            <div className="relative w-full aspect-[9/16] overflow-hidden bg-black">
              <iframe
                src={`https://player.cloudinary.com/embed/?cloud_name=dn743e2bt&public_id=${publicId}`}
                className="absolute top-0 left-0 w-full h-full border-0"
                allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurEnvironment;