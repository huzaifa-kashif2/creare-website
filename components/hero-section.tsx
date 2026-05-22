"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
// Imported Variants type to enforce Framer Motion configuration signatures
import { motion, Variants } from "framer-motion";

interface HeroSectionProps {
  label?: string;
  title: string;
  description: string;
  subDescription?: string;
  buttonText?: string;
  image: StaticImageData | string;
  reverse?: boolean;
}

export default function CommonHeroSection({
  label,
  title,
  description,
  subDescription,
  buttonText = "Learn More",
  image,
  reverse = false,
}: HeroSectionProps) {
  
  // Explicitly typed as Variants to manage inner structural configurations
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.15,
        delayChildren: 0.1
      },
    },
  };

  // Explicitly typed as Variants to pass the fixed cubic-bezier tuple validation
  const textItemVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.215, 0.61, 0.355, 1] },
    },
  };

  // Explicitly typed as Variants to pass the fixed cubic-bezier tuple validation
  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.96, x: reverse ? -30 : 30 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Safe handler to resolve image source parsing for Next.js Image Component safely
  const imageSrc = typeof image === "object" && "src" in image ? image.src : image;

  return (
    <section className="bg-[#041424] sidePadding mt-20 relative overflow-hidden py-16 md:py-24">
      {/* Decorative ambient background blur to add depth without breaking theme colors */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#FFC516]/5 blur-[120px] rounded-full pointer-events-none" />
      
      <motion.div
        className="mx-auto grid md:grid-cols-2 items-center gap-12 lg:gap-16 max-w-7xl relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {/* Text Content Column */}
        <motion.div
          className={`flex flex-col text-left ${reverse ? "md:order-last" : "md:order-first"}`}
        >
          {label && (
            <motion.div 
              variants={textItemVariants} 
              className="flex items-center space-x-3 mb-4 group"
            >
              <span className="text-xs md:text-sm font-semibold tracking-widest text-[#9A9FA0] uppercase">
                {label}
              </span>
              <div className="relative w-16 h-[2px] overflow-hidden bg-white/10 rounded-full">
                <div className="absolute inset-0 bg-[#FFC516] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out" />
                <Image
                  src="/line.svg"
                  alt=""
                  width={64}
                  height={2}
                  className="hidden" // Hiding structural reference gracefully while keeping standard file mapping references healthy
                />
              </div>
            </motion.div>
          )}

          <motion.h1 
            variants={textItemVariants}
            className="text-3xl sm:text-4xl md:text-5xl font-normal text-[#FFC516] mb-6 leading-[1.15] tracking-tight"
          >
            {title}
          </motion.h1>

          <motion.p 
            variants={textItemVariants}
            className="text-base md:text-lg text-[#C8CACC] max-w-xl leading-relaxed font-normal opacity-95"
          >
            {description}
          </motion.p>

          {subDescription && (
            <motion.p 
              variants={textItemVariants}
              className="text-sm md:text-base font-semibold text-[#FFC516] mt-5 border-l-2 border-[#FFC516]/40 pl-4 py-0.5 tracking-wide"
            >
              {subDescription}
            </motion.p>
          )}

          {buttonText && (
            <motion.div variants={textItemVariants} className="mt-8 self-start">
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="bg-[#FFC516] text-[#041424] px-8 py-3.5 rounded-full font-semibold text-sm tracking-wide shadow-[0_10px_25px_-5px_rgba(255,197,22,0.15)] hover:shadow-[0_15px_30px_-5px_rgba(255,197,22,0.3)] transition-shadow duration-300 relative overflow-hidden group"
              >
                <span className="relative z-10">{buttonText}</span>
                {/* Micro-glow interactive overlay effect inside button layer */}
                <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              </motion.button>
            </motion.div>
          )}
        </motion.div>

        {/* Visual Showcase Column */}
        <motion.div
          variants={imageVariants}
          className="flex justify-center items-center relative"
        >
          {/* Accent frame back-glow underneath the focal image */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FFC516]/5 to-transparent rounded-2xl blur-2xl opacity-60 scale-90" />
          
          <div className="relative w-full max-w-md md:max-w-full flex justify-center transform hover:scale-[1.01] transition-transform duration-500">
            <Image
              src={imageSrc}
              alt={title}
              width={540}
              height={440}
              className="w-full h-auto max-h-[440px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]"
              priority
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}