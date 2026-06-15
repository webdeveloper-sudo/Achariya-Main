import React from 'react';
import Link from 'next/link';

interface ButtonProps {
  link?: string;
  btnLink?: string;
  btnText: string;
  variant?: string;
  icon?: React.ReactNode;
}

export default function Button({ link, btnLink, btnText, variant, icon }: ButtonProps) {
  const targetLink = link || btnLink || '#';

  // Base styling for a premium modern CTA button
  const isSecondary = variant === 'secondary';
  
  const baseClasses = "inline-flex items-center justify-center gap-2.5 px-6 py-3 font-sans font-bold text-sm uppercase tracking-wider rounded-full transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none transform hover:-translate-y-0.5 active:translate-y-0 group cursor-pointer";
  const defaultClasses = isSecondary
    ? "bg-brand-dark/10 hover:bg-brand-dark/20 text-brand-dark dark:bg-brand-dark/80 dark:hover:bg-brand-dark/70 dark:text-brand-light/95 border border-brand-dark/15 dark:border-brand-dark/40" 
    : "bg-brand-red hover:bg-brand-red-dark text-white border border-brand-red hover:border-brand-red-dark";

  return (
    <Link
      href={targetLink}
      className={`${baseClasses} ${defaultClasses}`}
    >
      <span>{btnText}</span>
      {icon ? (
        icon
      ) : (
        <svg 
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      )}
    </Link>
  );
}
