"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView, Variants } from "framer-motion";

export default function ProvenApproach() {
  const [showMore, setShowMore] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });

  // Premium orchestrated transition layouts
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.05,
      },
    },
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, y: 40, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 18,
      },
    },
  };

  const contentBoxVariants: Variants = {
    hidden: { opacity: 0, scale: 0.98, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const buttonVariants: Variants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.03,
      transition: { duration: 0.2, ease: "easeOut" },
    },
    tap: { scale: 0.98 },
  };

  const expandVariants: Variants = {
    collapsed: {
      height: 0,
      opacity: 0,
      transition: {
        height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 0.25 },
      },
    },
    expanded: {
      height: "auto",
      opacity: 1,
      transition: {
        height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 0.35, delay: 0.1 },
      },
    },
  };

  return (
    <motion.section
      className="bg-[#041424] sidePadding py-12 md:py-24 relative selection:bg-[#041424]/20"
      ref={sectionRef}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      {/* Mobile Layout (Stacked Stack Frame) */}
      <div className="md:hidden relative flex flex-col items-center">
        {/* Image Card for Mobile */}
        <motion.div
          className="relative w-[calc(100%-24px)] max-w-[340px] h-[260px] -mb-[40px] z-20 rounded-2xl overflow-hidden shadow-xl border border-white/10"
          variants={imageVariants}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="/assets/provenImg.jpg"
            alt="Modern premium corporate workspace architecture infrastructure frame"
            className="object-cover w-full h-full brightness-[0.95]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041424]/30 to-transparent pointer-events-none" />
        </motion.div>

        {/* Brand Solid Content Container Box for Mobile */}
        <motion.div
          className="bg-[#FFB800] rounded-2xl p-6 pt-[64px] pb-8 w-full shadow-2xl relative z-10"
          variants={contentBoxVariants}
        >
          <motion.h2
            className="text-3xl font-black mb-5 text-[#041424] tracking-tight"
            variants={textVariants}
          >
            Our Proven Approach
          </motion.h2>
          <motion.p
            className="text-sm mb-6 text-[#041424]/85 font-normal leading-relaxed"
            variants={textVariants}
          >
            At Creare, we combine over 10 years of cumulative expertise with a
            passion for innovation. Our tailored solutions are designed to
            maximize operational efficiency and drive sustainable growth. We
            collaborate across multiple technology and healthcare domains and a
            deep understanding of various industries—from technology and
            healthcare to luxury fashion and agriculture—we help you stay ahead
            in a dynamic market.
          </motion.p>
          <motion.div variants={textVariants} className="pt-2">
            <Link href="/approach" className="inline-block">
              <motion.span
                className="inline-flex items-center justify-center bg-[#041424] text-[#FFC516] font-bold text-sm px-6 py-3 rounded-xl hover:bg-[#0A1A2A] transition-colors duration-300 shadow-md select-none"
                variants={buttonVariants}
                initial="initial"
                whileHover="hover"
                whileTap="tap"
              >
                Learn More
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Tablet and Desktop Layout (Overlapping Side by Side Viewport) */}
      <div className="hidden md:block relative max-w-7xl mx-auto min-h-[460px] lg:min-h-[560px] mt-12">
        {/* Overlapping Floating Image Block Frame */}
        <motion.div
          className="absolute left-[4%] lg:left-[48px] top-1/2 -translate-y-1/2 z-20 w-[280px] lg:w-[380px] h-[400px] lg:h-[520px] rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-[#0A1A2A] group"
          variants={imageVariants}
        >
          <motion.img
            src="/assets/provenImg.jpg"
            alt="Modern premium corporate workspace architecture infrastructure frame"
            className="object-cover w-full h-full rounded-2xl brightness-[0.95]"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041424]/40 via-transparent to-transparent opacity-80 pointer-events-none transition-opacity duration-500 group-hover:opacity-40" />
        </motion.div>

        {/* Content Anchor Grid Layout Background Layer */}
        <motion.div
          className="bg-[#FFB800] rounded-2xl py-12 pl-[340px] lg:pl-[470px] pr-8 lg:pr-12 w-full min-h-[380px] lg:min-h-[480px] flex items-center shadow-2xl relative top-6"
          variants={contentBoxVariants}
          style={{ transformOrigin: "right center" }}
        >
          <div className="w-full">
            <motion.h2
              className="text-3xl lg:text-4xl font-black mb-5 text-[#041424] tracking-tight"
              variants={textVariants}
            >
              Our Proven Approach
            </motion.h2>
            <motion.p 
              className="text-[#041424]/90 text-sm lg:text-base font-normal leading-relaxed mb-5 max-w-3xl" 
              variants={textVariants}
            >
              At Creare, we combine over 30 years of cumulative expertise with a
              passion for innovation. Our tailored solutions are designed to
              overcome challenges, harness opportunities, and ensure sustainable
              growth. By leveraging data-driven strategies and a deep
              understanding of various industries—from technology and healthcare
              to luxury fashion and agri-tech—we help you stay ahead in a
              dynamic market.
            </motion.p>

            {/* Expandable Text Layout Node Container */}
            <AnimatePresence initial={false}>
              {showMore && (
                <motion.div
                  key="expandable-narrative"
                  initial="collapsed"
                  animate="expanded"
                  exit="collapsed"
                  variants={expandVariants}
                  className="overflow-hidden"
                >
                  <motion.p 
                    className="text-[#041424]/90 text-sm lg:text-base font-normal leading-relaxed mb-5 max-w-3xl" 
                    variants={textVariants}
                  >
                    We collaborate across multiple technology and healthcare
                    domains and a deep understanding of various industries—from
                    technology and healthcare to luxury fashion and
                    agriculture—we help you stay ahead in a dynamic market.
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              onClick={() => setShowMore(!showMore)}
              className="inline-flex items-center justify-center bg-[#041424] text-white font-bold text-sm px-6 py-3 rounded-xl hover:bg-[#0A1A2A] transition-colors duration-300 cursor-pointer shadow-md select-none mt-2"
              variants={buttonVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
            >
              {showMore ? "Read Less" : "Read More"}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}