"use client";

import AboutSection from "@/components/about-section";
import GlobalMap from "@/components/global-map";
import Header from "@/components/header";
import OurTeam from "@/components/our-team";
// 1. Import the Variants type directly from framer-motion
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { FaCircle } from "react-icons/fa";
import OurMission from "./out-misssion";

const AboutPage = () => {
  const containerRef = useRef(null);

  // Parallax calculations bound to page scrolling
  const { scrollY } = useScroll();
  const heroImageY = useTransform(scrollY, [0, 600], ["0%", "15%"]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.3]);
  const heroTextY = useTransform(scrollY, [0, 400], [0, 40]);

  // 2. Explicitly type the container variant object
  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  // 3. Explicitly type the animation configuration object
  const fadeInBlur: Variants = {
    hidden: { opacity: 0, y: 35, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1], // Now safely treated as a proper cubic-bezier easing tuple
      },
    },
  };

  return (
    <div ref={containerRef} className="overflow-hidden bg-[#041424] selection:bg-[#FFC516]/30">
      <Header />

      {/* Hero Section with Parallax Integration */}
      <section className="relative w-full h-[500px] md:h-[680px] overflow-hidden flex items-center justify-center border-b border-white/[0.05]">
        <motion.div 
          className="absolute inset-0 w-full h-[115%]" 
          style={{ y: heroImageY, opacity: heroOpacity }}
        >
          <img
            src="/assets/aboutfrontImg.jpg"
            alt="Business professionals collaborating in an open-space office layout framework"
            className="w-full h-full object-cover object-center brightness-[0.85] contrast-[1.02]"
            loading="eager"
          />
          {/* Multi-layered Vignette Overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(270deg, rgba(4, 20, 36, 0.2) 0%, rgba(4, 20, 36, 0.8) 100%),
                           linear-gradient(180deg, rgba(4, 20, 36, 0.3) 0%, rgba(4, 20, 36, 0.95) 100%)`,
            }}
          />
        </motion.div>

        {/* Hero Typography Context */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          style={{ y: heroTextY }}
          className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 text-center"
        >
          <motion.h1
            variants={fadeInBlur}
            className="text-5xl md:text-8xl font-black tracking-tight text-[#FFFFFF] drop-shadow-xl select-none"
          >
            About Us
          </motion.h1>
        </motion.div>
        
        {/* Subtle Bottom Border Ambient Trim Line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </section>

      {/* Main Narrative Elements */}
      <AboutSection />

      {/* Our Journey Narrative Component */}
      <section className="bg-[#041424] text-white sidePadding py-24 md:py-32 border-t border-white/[0.03] relative">
        {/* Ambient Decorative Light Glow */}
        <div className="absolute top-1/3 right-[-5%] w-[450px] h-[450px] bg-[#FFC516]/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          
          {/* Typography Content Area */}
          <div className="flex flex-col justify-center h-full relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex items-center space-x-3 mb-4"
            >
              <FaCircle className="text-[#FFC516] w-1.5 h-1.5 animate-pulse" />
              <span className="text-xs font-bold tracking-widest text-white/50 uppercase">
                Our Journey
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8 text-[#FFFFFF]"
            >
              Who We Are?
            </motion.h2>

            <div className="space-y-6 text-white/80 text-base md:text-lg leading-relaxed font-light">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Creare exists to help businesses adapt, grow, and lead. Our consultants bring deep expertise, execution focus, and sector knowledge to every engagement—fueling transformation through strategy, innovation, and clarity.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.15 }}
              >
                We serve companies across diverse industries, tailoring solutions that reflect each client’s unique goals and market realities.
              </motion.p>
            </div>

            {/* Micro-interactive Action Button Wrapper */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10"
            >
              <Link
                href="/about"
                className="group bg-[#FFC516] hover:bg-[#FFB800] text-[#041424] font-bold text-sm md:text-base rounded-lg py-4 px-8 inline-flex items-center transition-all duration-300 shadow-xl shadow-[#FFC516]/5 hover:shadow-[#FFC516]/15 hover:-translate-y-0.5 select-none"
              >
                Learn more about us
              </Link>
            </motion.div>
          </div>

          {/* Premium Image Frame Structure */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[380px] md:h-[480px] lg:h-[580px] rounded-2xl overflow-visible shadow-2xl group"
          >
            {/* Visual Framing Geometric Corner Bracket */}
            <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-[#FFC516]/30 rounded-br-2xl pointer-events-none group-hover:-bottom-1 group-hover:-right-1 transition-all duration-300" />
            
            <div className="w-full h-full overflow-hidden rounded-2xl border border-white/10 relative">
              <motion.img
                src="/assets/aboutPagePic.jpg"
                alt="Business development specialists meeting to discuss project architecture"
                className="w-full h-full object-cover object-center rounded-2xl"
                whileHover={{ scale: 1.025 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Overlay shading layer */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#041424]/50 to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none mix-blend-multiply" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* System Modules Area Appendices */}
      <OurMission />

      <GlobalMap />

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <OurTeam />
      </motion.section>
    </div>
  );
};

export default AboutPage;