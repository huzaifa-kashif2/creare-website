"use client";

import { useRef } from "react";
import Header from "@/components/header";
import ProvenApproach from "./proven-approach";
import OurProcess from "./our-process";
import ConsultationForm from "@/components/consultationForm";
// 1. Explicitly import the Variants type configuration
import { motion, useInView, Variants } from "framer-motion";

export default function HelpPage() {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true, amount: 0.15 });

  // 2. Explicitly type the orchestrated transition layouts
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

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 18,
      },
    },
  };

  return (
    <div className="overflow-hidden bg-[#041424] selection:bg-[#FFC516]/30 relative">
      <Header />
      
      {/* Decorative Brand Ambient Light Underlay */}
      <div className="absolute top-[15%] left-[-10%] w-[550px] h-[550px] bg-white/[0.01] rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-5%] w-[450px] h-[450px] bg-[#FFC516]/2 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Hero Intro Section */}
      <section 
        ref={heroRef}
        className="bg-[#041424] mt-20 md:mt-0 py-20 md:py-32 sidePadding flex items-center justify-center min-h-[75vh] relative z-10"
      >
        <motion.div 
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full"
          variants={containerVariants}
          initial="hidden"
          animate={isHeroInView ? "visible" : "hidden"}
        >
          {/* Left Content Column */}
          <motion.div className="space-y-6 flex flex-col justify-center h-full" variants={itemVariants}>
            <h1 className="text-4xl lg:text-6xl font-extrabold gradient-text tracking-tight leading-tight">
              The Creare Way
            </h1>
            <p className="text-base md:text-lg text-white/85 font-light leading-relaxed max-w-xl">
              We don't believe in one-size-fits-all strategies, because your
              business isn't built that way. At Creare, we embed ourselves in your
              world, eliminating assumptions, and co-create bold marketing grounded in
              insight, not gut feeling. We turn your brand story into a competitive
              advantage and your strategy into momentum. It's not about doing more,
              it's about doing what works.
            </p>
          </motion.div>

          {/* Right Video Masked Player Column */}
          <motion.div 
            className="relative h-80 sm:h-96 lg:h-[540px] w-full rounded-2xl overflow-hidden shadow-2xl group border border-white/5 bg-[#0A1A2A]"
            variants={itemVariants}
          >
            {/* Visual Framing Geometric Corner Bracket */}
            <div className="absolute -bottom-2 -left-2 w-12 h-12 border-b border-l border-[#FFC516]/20 rounded-bl-2xl pointer-events-none group-hover:bottom-0 group-hover:left-0 transition-all duration-300 z-20" />
            
            {/* Edge blending Vignette Layer overlay */}
            <div 
              className="absolute inset-0 z-10 pointer-events-none select-none mix-blend-multiply transition-opacity duration-500 group-hover:opacity-80"
              style={{
                background:
                  "linear-gradient(180deg, #041424 0%, rgba(4, 20, 36, 0) 15%, rgba(4, 20, 36, 0) 85%, #041424 100%), linear-gradient(90deg, #041424 0%, rgba(4, 20, 36, 0) 10%, rgba(4, 20, 36, 0) 90%, #041424 100%)",
              }}
            />
            <video
              src="/video/gif.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover transform scale-[1.01] group-hover:scale-103 transition-transform duration-1000 ease-out brightness-[0.95]"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Structured Core Process Layout Subcomponents */}
      <ProvenApproach />

      <motion.div
        initial={{ opacity: 0, y: 35, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, amount: 0.15 }}
      >
        <OurProcess />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 35, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, amount: 0.15 }}
      >
        <ConsultationForm />
      </motion.div>
    </div>
  );
}