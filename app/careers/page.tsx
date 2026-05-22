"use client";

import { useRef } from "react";
import Header from "@/components/header";
import OurTeam from "@/components/our-team";
import WhyWorkWithUs from "@/components/why-work-with-us";
import { FaCircle, FaSearch } from "react-icons/fa";
import { motion, useInView, Variants } from "framer-motion";

const CareersPage = () => {
  // Section layout monitoring refs
  const headerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const jobsRef = useRef<HTMLDivElement>(null);

  // High-performance viewport entry state flags
  const headerInView = useInView(headerRef, { once: true, amount: 0.25 });
  const searchInView = useInView(searchRef, { once: true, amount: 0.25 });
  const jobsInView = useInView(jobsRef, { once: true, amount: 0.2 });

  // Premium orchestrated transition layouts typed explicitly as Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
      },
    },
  };

  const fadeInBlur: Variants = {
    hidden: { opacity: 0, y: 35, filter: "blur(6px)" },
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
    <div className="bg-[#041424] min-h-screen text-white overflow-hidden relative selection:bg-[#FFC516]/30">
      <Header />
      
      {/* Decorative Brand Ambient Lighting Underlay */}
      <div className="absolute top-[10%] left-[-5%] w-[500px] h-[500px] bg-white/[0.01] rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-[30%] right-[-10%] w-[600px] h-[600px] bg-[#FFC516]/2 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto sidePadding py-20 md:py-32 relative z-10">
        
        {/* Main Header Block Section */}
        <motion.div
          ref={headerRef}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16 md:mb-24"
        >
          <motion.h1 
            variants={fadeInBlur} 
            className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-[#FFFFFF]"
          >
            Join Our Team
          </motion.h1>
          <motion.p 
            variants={fadeInBlur} 
            className="text-white/75 text-base md:text-lg max-w-xl mx-auto font-light leading-relaxed"
          >
            Empowering Innovation. Driving Success. Be a part of our journey toward building the future.
          </motion.p>
        </motion.div>

        {/* Interactive Filter/Search Dashboard Element */}
        <motion.div
          ref={searchRef}
          initial={{ opacity: 0, y: 40, filter: "blur(6px)" }}
          animate={searchInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 40, filter: "blur(6px)" }}
          transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.1 }}
          className="bg-gradient-to-b from-[#0A1A2A] to-[#061626] rounded-2xl p-4 flex flex-col md:flex-row gap-3 mb-24 border border-white/10 shadow-2xl backdrop-blur-md relative"
        >
          <div className="flex-1 border-b md:border-b-0 md:border-r border-white/10 p-4 transition-all duration-300 focus-within:border-white/20">
            <p className="text-[#FFC516] text-xs font-bold tracking-widest uppercase mb-2">Find Open Jobs</p>
            <input
              type="text"
              placeholder="Search by job title or keyword..."
              className="w-full bg-transparent outline-none text-white placeholder-white/25 text-sm md:text-base font-light transition-colors duration-200 focus:placeholder-white/40"
            />
          </div>
          
          <div className="flex-1 p-4 transition-all duration-300">
            <p className="text-[#FFC516] text-xs font-bold tracking-widest uppercase mb-2">Location</p>
            <input
              type="text"
              placeholder="Office, remote, or hybrid spots..."
              className="w-full bg-transparent outline-none text-white placeholder-white/25 text-sm md:text-base font-light transition-colors duration-200 focus:placeholder-white/40"
            />
          </div>
          
          <div className="flex items-center justify-center p-2 self-stretch md:self-auto">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-[#FFB800] hover:bg-[#FFC516] text-[#041424] h-12 w-full md:w-14 rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg shadow-[#FFC516]/5 hover:shadow-[#FFC516]/15 cursor-pointer"
              aria-label="Execute Job Query Search"
            >
              <FaSearch size={16} />
            </motion.button>
          </div>
        </motion.div>

        {/* Job Openings Empty State / Results Display Area */}
        <motion.div
          ref={jobsRef}
          initial="hidden"
          animate={jobsInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="bg-[#0A1A2A]/20 border border-white/[0.03] rounded-3xl p-12 md:p-16 text-center max-w-3xl mx-auto backdrop-blur-sm relative"
        >
          <motion.div variants={fadeInBlur} className="flex items-center justify-center mb-4">
            <FaCircle className="text-white/25 w-1.5 h-1.5 mr-2.5 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-white/40">OPPORTUNITIES</span>
          </motion.div>
          
          <motion.h2 variants={fadeInBlur} className="text-3xl font-black mb-4 tracking-tight text-white">
            Current Openings
          </motion.h2>
          
          <motion.p variants={fadeInBlur} className="text-[#FFC516] text-base md:text-lg font-semibold tracking-wide">
            No active job openings available at this moment.
          </motion.p>
          <motion.p variants={fadeInBlur} className="text-white/45 text-xs font-light mt-2 max-w-md mx-auto leading-relaxed">
            Check back soon or follow our social channels for rolling operational updates.
          </motion.p>
        </motion.div>
      </div>

      {/* Structured Informational Section Appendices */}
      <motion.div
        initial={{ opacity: 0, y: 35, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, amount: 0.15 }}
      >
        <WhyWorkWithUs />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 35, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true, amount: 0.15 }}
      >
        <OurTeam />
      </motion.div>
    </div>
  );
};

export default CareersPage;