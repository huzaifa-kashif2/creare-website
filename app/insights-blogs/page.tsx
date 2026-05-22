"use client";

import { useRef } from "react";
import Header from "@/components/header";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import Image from "next/image";
import FeaturedPost from "./featured-post";
import BlogSection from "./filter-blog";
import { MdKeyboardArrowRight } from "react-icons/md";

export default function BlogPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Hook for subtle parallax tracking across the hero section window
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 700], [0, 220]);

  // Explicitly typing variants handles the cubic-bezier array array-to-tuple inference mismatch
  const fadeIn: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 1, 0.5, 1], // Custom cubic-bezier for smoother deceleration
      },
    },
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <div ref={containerRef} className="overflow-hidden bg-[#041424]">
      <Header />
      
      {/* Hero Window Area */}
      <motion.section className="relative w-full h-[450px] md:h-[650px] bg-[#020b14] overflow-hidden">
        
        {/* Parallax Image Layer Container */}
        <motion.div 
          className="absolute inset-0 w-full h-[120%]" 
          style={{ y: yParallax }}
        >
          <Image
            src="/assets/insight-blog.jpg"
            alt="Business professionals in office"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center pointer-events-none select-none"
          />
          
          {/* Multi-layered Vignette Overlay */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            style={{
              background: `linear-gradient(270deg, rgba(4, 20, 36, 0.25) 0.78%, rgba(4, 20, 36, 0.75) 100%),
                           linear-gradient(180deg, rgba(4, 20, 36, 0.5) 0%, rgba(4, 20, 36, 0.9) 100%)`,
            }}
          />
        </motion.div>

        {/* Hero Copy & Navigation Elements */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 z-10"
        >
          <motion.h1
            variants={fadeIn}
            className="text-4xl md:text-6xl lg:text-7xl font-medium text-white mb-6 tracking-tight max-w-4xl"
          >
            Insights & Blogs
          </motion.h1>

          {/* Cleaned & Balanced Active Breadcrumbs */}
          <motion.div
            variants={fadeIn}
            className="backdrop-blur-md bg-white/[0.06] border border-white/10 px-4 py-2 rounded-full text-white/90 text-xs md:text-sm font-medium flex items-center gap-1.5 shadow-lg shadow-black/10 select-none"
          >
            <span className="text-white/60 hover:text-white transition-colors duration-200 cursor-pointer">
              Home
            </span> 
            <MdKeyboardArrowRight className="text-white/40 text-lg" />
            <span className="text-[#FFC516]">Blogs</span>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Main Core Document Layout Stream */}
      <div className="relative z-20 bg-[#041424]">
        <FeaturedPost />
        <BlogSection />
      </div>
    </div>
  );
}