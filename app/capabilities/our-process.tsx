"use client";

import { useRef } from "react";
import { FaCircle } from "react-icons/fa";
// 1. Import the explicit Variants type from framer-motion
import { motion, useInView, Variants } from "framer-motion";

const processSteps = [
  {
    number: "01",
    title: "Discovery & Analysis:",
    description:
      "We begin by understanding your unique challenges and objectives through detailed analysis and data collection.",
  },
  {
    number: "02",
    title: "Strategy Development:",
    description:
      "Using industry insights and our extensive experience, we craft a tailored strategy tailored to your needs.",
  },
  {
    number: "03",
    title: "Implementation:",
    description:
      "Our team works with you every step of the way, ensuring seamless integration and execution of the plan.",
  },
  {
    number: "04",
    title: "Monitoring & Optimization:",
    description: 
      "Post-implementation, we continuously track performance and optimize strategies to maximize results.",
  },
];

export default function OurProcess() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  // 2. Explicitly type the high-performance orchestration layouts
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { y: 50, opacity: 0, filter: "blur(4px)" },
    visible: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 140,
        damping: 20,
      },
    },
  };

  const textNodeVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section ref={sectionRef} className="bg-[#041424] text-white sidePadding py-24 md:py-32 overflow-hidden relative selection:bg-[#FFC516]/30">
      
      {/* Decorative Brand Ambient Lighting Underlay */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#FFC516]/3 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-white/[0.01] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block Section */}
        <motion.div
          className="mb-20 md:mb-28"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
          }}
        >
          <motion.div 
            className="flex items-center space-x-3 mb-4" 
            variants={{
              hidden: { opacity: 0, x: -15 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
            }}
          >
            <FaCircle className="text-[#FFC516] w-1.5 h-1.5 animate-pulse" />
            <span className="text-xs font-bold tracking-widest text-white/50 uppercase">HOW WE WORK</span>
          </motion.div>

          <motion.h2 
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-[#FFFFFF]"
            variants={textNodeVariants}
          >
            Our Process: From Insight to Impact
          </motion.h2>

          <motion.p 
            className="text-white/70 max-w-3xl text-base md:text-lg font-light leading-relaxed"
            variants={textNodeVariants}
          >
            Whether for small or large-scale projects, we are committed to delivering cutting-edge results, contributing
            to a more sustainable and innovative energy future.
          </motion.p>
        </motion.div>

        {/* Process Steps Context Wrapper */}
        <div className="relative pt-4">
          
          {/* Connector Paths Background Layout */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 0.6 } : { opacity: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="hidden lg:block pointer-events-none select-none z-0"
          >
            <img
              src="/downArrow.svg"
              alt=""
              className="absolute bottom-[-30px] left-[19%] xl:left-[21%] w-[150px] xl:w-[170px] h-auto opacity-40 mix-blend-screen"
            />
            <img
              src="/upArrow.svg"
              alt=""
              className="absolute top-[-45px] left-[45%] xl:left-[46%] w-[150px] xl:w-[170px] h-auto opacity-40 mix-blend-screen"
            />
            <img
              src="/downArrow.svg"
              alt=""
              className="absolute bottom-[-20px] right-[19%] xl:right-[21%] w-[150px] xl:w-[170px] h-auto opacity-40 mix-blend-screen"
            />
          </motion.div>

          {/* Grid Layout Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 relative z-10"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ 
                  y: index % 2 === 0 ? -10 : -34, // Structural vertical gap tracking modifier
                  scale: 1.015,
                  backgroundColor: "rgba(10, 26, 42, 0.95)",
                  borderColor: "rgba(255, 197, 22, 1)",
                  boxShadow: "0px 20px 45px rgba(255, 197, 22, 0.05), 0px 4px 25px rgba(4, 20, 36, 0.5)"
                }}
                className={`
                  bg-gradient-to-b from-[#0A1A2A] to-[#061626] rounded-2xl p-8 h-full flex flex-col border border-[#FFC516]/25
                  transition-all duration-300 relative group backdrop-blur-sm shadow-xl
                  ${index % 2 === 0 ? "lg:mt-0" : "lg:-mt-6"}
                `}
              >
                {/* Outlined Custom Sequence Block Indicator */}
                <div
                  className="text-6xl md:text-7xl font-black tracking-tighter mb-5 select-none transition-all duration-500 group-hover:scale-105 origin-left"
                  style={{
                    WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.08)",
                    color: "transparent",
                  }}
                >
                  {step.number}
                </div>
                
                <h3 className="text-xl text-[#FFFFFF] font-extrabold mb-3.5 tracking-wide group-hover:text-[#FFC516] transition-colors duration-300">
                  {step.title}
                </h3>
                
                <p className="text-white/65 text-sm font-light leading-relaxed">
                  {step.description}
                </p>

                {/* Corner Decorative Accent Lighting on hover */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#FFC516]/10 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}