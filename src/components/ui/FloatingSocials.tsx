"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import facebookIcon from "@/assets/images/sm/3dicons-facebook-front-color.png";
import instagramIcon from "@/assets/images/sm/3dicons-instagram-front-color.png";
import linkedinIcon from "@/assets/images/sm/3dicons-linkedin-front-color.png";
import xIcon from "@/assets/images/sm/3dicons-x-front-color.png";
import youtubeIcon from "@/assets/images/sm/3dicons-youtube-front-color.png";

const socials = [
  {
    name: "Facebook",
    icon: facebookIcon,
    href: "https://facebook.com/AchariyaABSMCBSEPondicherry",
    color: "hover:bg-blue-600/10",
  },
  {
    name: "Instagram",
    icon: instagramIcon,
    href: "https://instagram.com",
    color: "hover:bg-pink-600/10",
  },
  {
    name: "YouTube",
    icon: youtubeIcon,
    href: "https://youtube.com/c/AchariyaWorldClassEducation",
    color: "hover:bg-red-600/10",
  },
  {
    name: "LinkedIn",
    icon: linkedinIcon,
    href: "https://linkedin.com",
    color: "hover:bg-sky-600/10",
  },
  {
    name: "X (Twitter)",
    icon: xIcon,
    href: "https://twitter.com/achariyaschools",
    color: "hover:bg-brand-dark/80/10",
  },
];

export default function FloatingSocials() {
  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2  items-center py-4 px-2.5 bg-white/90 dark:bg-brand-dark/90/90 backdrop-blur-md border border-l-0 border-brand-dark/10 dark:border-brand-dark/50 rounded-r-2xl shadow-xl select-none hidden sm:flex">
      {socials.map((social, index) => (
        <motion.a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          title={social.name}
          className={`flex items-center justify-center w-11 h-11  rounded-xl transition-all duration-300 cursor-pointer ${social.color}`}
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: index * 0.1,
          }}
          whileHover={{
            scale: 1.15,
            x: 6,
            rotate: 8,
          }}
          whileTap={{ scale: 0.95 }}
        >
          <Image
            src={social.icon}
            alt={social.name}
            className="w-9 h-9 object-cover"
          />
        </motion.a>
      ))}
    </div>
  );
}
