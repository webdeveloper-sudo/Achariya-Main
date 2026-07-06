"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import Heading from "../ui/Heading";

interface ActivityGalleryProps {
  activityName: string;
  gallery: any[];
}

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
};

export default function ActivityGallery({ activityName, gallery }: ActivityGalleryProps) {
  if (!gallery || gallery.length === 0) return null;

  return (
    <section className="container mx-auto py-16 relative">
      {/* Left aligned Heading using the custom Divider system */}
      <Heading
        smallTag="Explore Gallery"
        title={`Explore ${activityName} Activity`}
        align="left"
      />

      {/* Grid gallery */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {gallery.map((imageAsset, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            className="relative aspect-video w-full rounded-2xl overflow-hidden border border-brand-dark/10 dark:border-white/5 shadow-xs hover:shadow-lg transition-all duration-300 group"
          >
            <Image
              src={imageAsset}
              alt={`${activityName} gallery image ${idx + 1}`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-w-1024px) 100vw, 30vw"
            />
            {/* Subtle overlay hover effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
