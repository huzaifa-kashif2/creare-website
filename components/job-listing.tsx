"use client";

import React from "react";
// Imported Variants type to enforce Framer Motion configuration signatures
import { motion, Variants } from "framer-motion";
import { GrLocation } from "react-icons/gr";
import { IoMdTime } from "react-icons/io";

interface JobListingProps {
  title: string;
  description: string;
  isOnSite: boolean;
  isFullTime: boolean;
}

export default function JobListing({ title, description, isOnSite, isFullTime }: JobListingProps) {
  
  // Explicitly typed as Variants to pass the fixed cubic-bezier tuple validation
  const entryVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }
    }
  };

  return (
    <motion.div 
      variants={entryVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="border-b border-gray-800/60 pb-6 mb-6 last:mb-0 last:border-b-0 group"
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-3">
        {/* Left Side: Job Info */}
        <div className="space-y-1.5 max-w-xl">
          <h3 className="text-xl md:text-2xl font-normal text-[#FFC516] tracking-tight group-hover:text-[#FFC516]/90 transition-colors duration-200">
            {title}
          </h3>
          <p className="text-[#C8CACC] text-sm md:text-base leading-relaxed">
            {description}
          </p>
        </div>

        {/* Right Side: Quick Action Button */}
        <motion.div 
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="self-start sm:self-center"
        >
          <button className="bg-[#FFC516] text-[#041424] px-5 py-2 rounded-full text-sm font-semibold tracking-wide shadow-[0_4px_12px_rgba(255,197,22,0.1)] hover:shadow-[0_8px_20px_rgba(255,197,22,0.25)] transition-shadow duration-300 text-nowrap">
            Apply Now
          </button>
        </motion.div>
      </div>

      {/* Meta Specifications Badges */}
      <div className="flex flex-wrap gap-2.5 mt-4">
        {isOnSite && (
          <div className="flex items-center space-x-2 bg-[#041424] rounded-lg px-3.5 py-1.5 border border-white/10 text-white shadow-sm hover:border-white/20 transition-colors duration-200">
            <GrLocation className="text-[#FFC516] w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-xs font-medium tracking-wide text-white/90">On-Site</span>
          </div>
        )}
        
        {isFullTime && (
          <div className="flex items-center space-x-2 bg-[#041424] rounded-lg px-3.5 py-1.5 border border-white/10 text-white shadow-sm hover:border-white/20 transition-colors duration-200">
            <IoMdTime className="text-[#FFC516] w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-xs font-medium tracking-wide text-white/90">Full-Time</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}