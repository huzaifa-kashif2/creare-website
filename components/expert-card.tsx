"use client";

// Imported Variants type from framer-motion
import { motion, useInView, Variants } from "framer-motion";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { useRef } from "react";
import Link from "next/link";

interface ExpertiseCardProps {
  id: number;
  icon: string;
  title: string;
  description: string;
  features: string[];
  image: string;
}

// Create an animated wrapper around the Next.js Link component for type safety
const MotionLink = motion(Link);

export default function ExpertiseCard({ icon, title, description, features, image }: ExpertiseCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });

  // Explicitly typed with 'Variants' to enforce valid Framer Motion properties
  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.98,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const contentVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.7 },
    },
  };

  const featureVariants: Variants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  };

  const buttonVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, delay: 0.6 }
    },
    hover: {
      scale: 1.1,
      backgroundColor: "#FFC516",
      rotate: 45,
      transition: { duration: 0.2 },
    },
    tap: {
      scale: 0.95,
    },
  };

  return (
    <motion.div
      ref={cardRef}
      className="w-full max-w-4xl mx-auto overflow-hidden rounded-lg bg-[#0a1625] group border border-white/10"
      style={{
        boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 40px 0px #BB9BFF26, 0px -2px 10px 0px #E9DFFF4D",
      }}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="flex flex-col md:flex-row">
        
        {/* Left Interactive Content Area Container */}
        <motion.div
          className="w-full md:w-3/5 p-6 md:p-8 pt-10 pl-6 md:pt-10 md:pl-10 flex flex-col justify-between"
          variants={contentVariants}
        >
          {/* Dynamic Graphic Asset Wrapper */}
          <div className="relative w-12 h-12 mb-4">
            <Image
              src={icon || "/placeholder.svg"}
              alt={`${title} structural domain architectural indicator branding representation`}
              fill
              className="object-contain"
            />
          </div>

          {/* Core Descriptive Text Typography Blocks */}
          <div className="flex flex-col">
            <motion.h2
              className="text-2xl font-bold text-white mb-3 transition-colors duration-200 group-hover:text-[#FFC516]"
              variants={contentVariants}
            >
              {title}
            </motion.h2>

            <motion.p className="text-[#9A9FA0] text-sm leading-relaxed mb-6" variants={contentVariants}>
              {description}
            </motion.p>
          </div>

          {/* Checklist Attributes Matrix Layout */}
          <motion.div className="space-y-3.5 mt-auto" variants={contentVariants}>
            {features?.map((feature, index) => (
              <motion.div
                key={`${feature}-${index}`}
                className="flex items-center text-white text-sm font-medium tracking-wide gap-3"
                variants={featureVariants}
                whileHover={{ x: 4, color: "#FFC516" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="relative w-5 h-5 flex-shrink-0">
                  <Image 
                    src="/tick.svg" 
                    alt="Execution structural validation element identifier tick mark" 
                    fill
                    className="object-contain"
                  />
                </div>
                <span>{feature}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Fluid Visual Asset Wrapper Presentation Panel */}
        <motion.div className="relative w-full md:w-2/5 h-64 md:h-96 overflow-hidden" variants={imageVariants}>
          <div className="relative w-full h-full">
            <Image
              src={image || "/placeholder.svg"}
              alt={`Industrial workplace workspace showcase for domain: ${title}`}
              fill
              sizes="(max-w-768px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          {/* Contextual Link Action Navigation Control Box */}
          <MotionLink
            href="/service"
            className="absolute left-4 md:-left-9 top-1/2 -translate-y-1/2 hidden md:flex w-16 h-16 items-center justify-center cursor-pointer rounded-full bg-white shadow-2xl z-20 border border-gray-100"
            aria-label={`Maps details dashboard for ${title}`}
            variants={buttonVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            whileHover="hover"
            whileTap="tap"
          >
            <FiArrowUpRight className="h-6 w-6 text-[#041424]" />
          </MotionLink>
        </motion.div>

      </div>
    </motion.div>
  );
}