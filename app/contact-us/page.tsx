"use client";

import Header from "@/components/header";
import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import Contact from "./contact-form";

const ContactPage = () => {
  // Production-ready layout tracking references
  const heroRef = useRef<HTMLDivElement>(null);
  const locationsRef = useRef<HTMLDivElement>(null);

  // High-performance viewport intersection flags
  const heroInView = useInView(heroRef, { once: true, amount: 0.15 });
  const locationsInView = useInView(locationsRef, { once: true, amount: 0.15 });

  // Strictly compiled production variants with explicit Framer Motion typing
  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const fadeInBlur: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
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

  const imageReveal: Variants = {
    hidden: { opacity: 0, scale: 1.05, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Properly parsed under the global Variants signature
      },
    },
  };

  return (
    <div className="overflow-hidden bg-[#041424] min-h-screen selection:bg-[#FFC516]/20">
      <Header />
      
      {/* Hero Header Stage Segment */}
      <motion.section 
        ref={heroRef}
        initial="hidden"
        animate={heroInView ? "visible" : "hidden"}
        variants={staggerContainer}
        className="relative w-full h-[400px] md:h-[600px] lg:h-[680px] bg-[#020A12]"
      >
        {/* Background Frame Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/contactus.jpg"
            alt="Business professionals in modern premium office background layout"
            className="w-full h-full object-cover brightness-[0.85]"
            loading="eager"
          />
          {/* Hardware Accelerated Linear Contrast Overlay Mask */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(270deg, rgba(4, 20, 36, 0.35) 0%, rgba(4, 20, 36, 0.75) 100%),
                           linear-gradient(180deg, rgba(4, 20, 36, 0.5) 0%, rgba(4, 20, 36, 0.2) 100%)`,
            }}
          />
        </div>

        {/* Dynamic Frame Context Heading Content */}
        <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center px-6">
          <motion.h1
            variants={fadeInBlur}
            className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight"
          >
            Contact Us
          </motion.h1>
        </div>
      </motion.section>

      {/* Interactive Operational Form Matrix Block */}
      <Contact />

      {/* Visual Identity Location Context Node Array */}
      <motion.div
        ref={locationsRef}
        initial="hidden"
        animate={locationsInView ? "visible" : "hidden"}
        variants={staggerContainer}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 bg-[#041424] sidePadding py-20 lg:py-28 max-w-7xl mx-auto"
      >
        {/* Left Side Imagery Node Element */}
        <motion.div
          variants={imageReveal}
          className="w-full h-[350px] md:h-[450px] lg:h-[500px] relative rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-[#0A1A2A]"
        >
          <img
            src="/assets/location.jpg"
            alt="Geographic strategy maps framework tracking location profiles"
            className="w-full h-full object-cover brightness-[0.9]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041424]/30 to-transparent pointer-events-none" />
        </motion.div>

        {/* Right Side Imagery Node Element With Floated Interaction Pin Anchor */}
        <motion.div
          variants={imageReveal}
          className="w-full h-[350px] md:h-[450px] lg:h-[500px] relative rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-[#0A1A2A]"
        >
          <img
            src="/assets/officebuilding.jpg"
            alt="Corporate premium headquarters modern physical building framework structural exterior"
            className="w-full h-full object-cover brightness-[0.9]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041424]/40 via-transparent to-transparent pointer-events-none" />

          {/* Floated Premium Interactive Visual Dashboard Panel Pin */}
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.96 }}
            animate={locationsInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 15, scale: 0.96 }}
            transition={{ delay: 0.6, duration: 0.5, ease: "easeOut" }}
            className="absolute bottom-6 left-6 right-6 sm:right-auto bg-white text-[#041424] p-4 rounded-xl shadow-2xl backdrop-blur-md border border-white/20 max-w-sm"
          >
            <div className="flex items-start">
              <motion.div
                animate={{
                  y: [0, -4, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut"
                }}
                className="mr-3 mt-0.5 text-[#FFB800]"
              >
                <FaMapMarkerAlt size={16} />
              </motion.div>
              <div>
                <p className="font-bold text-sm tracking-tight text-[#041424]">Creare Office</p>
                <p className="text-xs text-[#041424]/70 mt-0.5 leading-relaxed font-light">
                  Daftarkhawn Downtown, Gulberg 3 Lahore, Pakistan.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ContactPage;