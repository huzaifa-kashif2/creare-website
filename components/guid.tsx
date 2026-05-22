"use client";

import React, { useRef } from "react";
import Image from "next/image";
// Imported Variants type to enforce Framer Motion configuration types
import { motion, useInView, Variants } from "framer-motion";

interface BlogSection {
  heading?: string;
  content: string;
}

const paragraphs: BlogSection[] = [
  {
    heading: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nisi porta massa nunc. Suspendisse viverra massa id ultrices nisi. At nunc varius adipiscing et in tellus. Nulla natoque venenatis et magna do porttent morbi. Ridiculus mus mauris vitae ultricies leo. Neque egestas congue quisque egestas diam. Risus in hendrerit gravida rutrum quisque non."
  },
  {
    heading: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nisi porta massa nunc. Suspendisse viverra massa id ultrices nisi. At nunc varius adipiscing et in tellus. Nulla natoque venenatis et magna do porttent morbi. Ridiculus mus mauris vitae ultricies leo. Neque egestas congue quisque egestas diam. Risus in hendrerit gravida rutrum quisque non."
  },
  {
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nisi porta massa nunc. Suspendisse viverra massa id ultrices nisi. At nunc varius adipiscing et in tellus. Nulla natoque venenatis et magna do porttent morbi. Ridiculus mus mauris vitae ultricies leo. Neque egestas congue quisque egestas diam. Risus in hendrerit gravida rutrum quisque non."
  },
  {
    heading: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nisi porta massa nunc. Suspendisse viverra massa id ultrices nisi. At nunc varius adipiscing et in tellus. Nulla natoque venenatis et magna do porttent morbi. Ridiculus mus mauris vitae ultricies leo. Neque egestas congue quisque egestas diam. Risus in hendrerit gravida rutrum quisque non."
  }
];

const listItems: string[] = [
  "Lorem ipsum dolor sit amet",
  "Non blandit massa enim nec scelerisque",
  "Neque egestas congue quisque egestas"
];

export default function BlogPost() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });

  // Explicitly typed as Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
  };

  // Explicitly typed as Variants
  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  // Explicitly typed as Variants
  const imageVariants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <div className="bg-[#041424] text-white min-h-screen py-16 sidePadding">
      <motion.div
        ref={containerRef}
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        
        {/* Author Metatag Header Block */}
        <motion.div className="flex items-center mb-8 mt-6" variants={fadeUpVariants}>
          <motion.div 
            className="relative w-11 h-11 rounded-full overflow-hidden mr-3.5 border border-white/10"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Image 
              src="/assets/guidPic.png" 
              alt="Andrew Jonson profile portrait" 
              fill
              className="object-cover" 
            />
          </motion.div>
          <div>
            <h3 className="text-[#FFC516] font-semibold text-sm tracking-wide">
              Andrew Jonson
            </h3>
            <p className="text-[#9A9FA0] text-xs mt-0.5 font-medium tracking-wide">
              Posted on 17th January 2023
            </p>
          </div>
        </motion.div>

        {/* Global Structural Article Title */}
        <motion.h1 
          className="text-2xl md:text-4xl font-bold tracking-tight mb-6 text-white leading-tight"
          variants={fadeUpVariants}
        >
          Step-by-step guide to choosing great font pairs
        </motion.h1>

        {/* Categorization Badges Tag Matrix */}
        <motion.div className="flex items-center mb-10" variants={fadeUpVariants}>
          <motion.div 
            className="bg-white/5 hover:bg-white/10 border border-white/5 text-white px-4 py-1.5 rounded-full flex items-center transition-colors duration-200 cursor-pointer select-none"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="relative w-4 h-4 mr-2 opacity-90">
              <Image src="/shuttle.svg" alt="Rocket shuttle graphic icon marker" fill className="object-contain" />
            </div>
            <span className="text-xs font-semibold tracking-wider uppercase text-white">Startup</span>
          </motion.div>
        </motion.div>

        {/* Hero Featured Graphical Image Canvas */}
        <motion.div 
          className="relative w-full aspect-[16/9] mb-12 rounded-xl overflow-hidden shadow-2xl border border-white/5"
          variants={imageVariants}
        >
          <Image 
            src="/assets/guidPic.png" 
            alt="Step-by-step guide featured graphic layout visualization placeholder" 
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Body Typography Content Arena */}
        <div className="space-y-8 text-gray-300">
          {paragraphs.map((paragraph, index) => (
            <motion.div 
              key={index} 
              className="space-y-3"
              variants={fadeUpVariants}
            >
              {paragraph.heading && (
                <p className="text-white font-semibold text-lg md:text-xl tracking-tight leading-snug">
                  {paragraph.heading}
                </p>
              )}
              <p className="text-sm md:text-base text-[#9A9FA0] leading-relaxed">
                {paragraph.content}
              </p>
            </motion.div>
          ))}

          {/* Core Takeaways Structural Segment Bullet Matrix */}
          <motion.ul 
            className="list-none pl-1 space-y-3 pt-4 border-t border-white/5"
            variants={fadeUpVariants}
          >
            {listItems.map((item, index) => (
              <motion.li 
                key={index}
                className="flex items-start text-sm md:text-base text-white/90 cursor-default"
                whileHover={{ x: 4, color: "#FFC516" }}
                transition={{ duration: 0.15 }}
              >
                <span className="text-[#FFC516] mr-3 select-none text-xs mt-1.5">•</span>
                <span className="leading-relaxed">{item}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

      </motion.div>
    </div>
  );
}