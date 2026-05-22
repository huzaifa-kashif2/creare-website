"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link";
import CountUp from "react-countup";

export default function OurMission() {
  const [activeTab, setActiveTab] = useState("mission");

  // Explicitly typing variants removes the index signature type mismatch
  const tabVariants: Variants = {
    inactive: { opacity: 0.5, scale: 0.98 },
    active: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 25 } },
  };

  const contentVariants: Variants = {
    hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -15, filter: "blur(4px)", transition: { duration: 0.25, ease: "easeInOut" } },
  };

  const cardContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
  };

  const cardItemVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 200, damping: 22 } },
  };

  return (
    <main className="bg-[#041424] text-[#FFFFFF] relative sidePadding py-20 md:py-28 overflow-hidden selection:bg-[#FFC516]/30">
      
      {/* Decorative Radial Background Ambient Glows */}
      <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-[#FFC516]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-[-10%] w-[400px] h-[400px] bg-white/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          
          {/* Left Side - Cinematic Image Showcase with Floating Stats Dashboard */}
          <motion.div
            className="relative h-[380px] md:h-[580px] w-full rounded-2xl overflow-visible group"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Visual Framing Accent Brackets */}
            <div className="absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-[#FFC516]/30 rounded-tl-xl pointer-events-none group-hover:-top-1 group-hover:-left-1 transition-all duration-300" />
            <div className="absolute -bottom-3 -left-3 w-12 h-12 border-b-2 border-l-2 border-white/10 rounded-bl-xl pointer-events-none" />

            <div className="w-full h-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl relative">
              <div className="absolute inset-0 bg-gradient-to-t from-[#041424]/40 via-transparent to-transparent z-10 pointer-events-none mix-blend-multiply" />
              <motion.img
                src="/assets/our-mission.jpg"
                alt="Business meeting exploring technical framework solutions"
                className="w-full h-full object-cover object-center rounded-2xl filter contrast-[1.02] brightness-[0.95]"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {/* Micro-interactive Ambient Pulse Effect */}
            <div className="absolute bottom-[-10px] right-[-10px] w-[180px] h-[110px] bg-[#FFC516] opacity-10 blur-2xl rounded-full pointer-events-none group-hover:scale-125 transition-transform duration-700 hidden lg:block" />

            {/* Premium Stat Box */}
            <motion.div
              className="w-[200px] p-6 absolute z-20 hidden lg:block bottom-[-25px] right-[-25px] rounded-2xl bg-[#FFC516] border border-white/20"
              style={{
                boxShadow: "0px 20px 40px rgba(4, 20, 36, 0.3), inset 0px 1px 1px rgba(255, 255, 255, 0.4)",
              }}
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, type: "spring", stiffness: 160, damping: 18 }}
              whileHover={{
                y: -6,
                scale: 1.02,
                boxShadow: "0px 25px 50px rgba(4, 20, 36, 0.45), inset 0px 1px 1px rgba(255, 255, 255, 0.5)",
              }}
            >
              <div className="text-[#041424] text-center text-4xl font-extrabold tracking-tight mb-0.5 font-sans">
                <CountUp end={150} duration={2.5} enableScrollSpy scrollSpyOnce />+
              </div>
              <div className="text-[#041424] text-center text-[11px] font-bold uppercase tracking-widest leading-snug opacity-95">
                Projects Completed
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Dynamic Premium Narrative Content Container */}
          <div className="flex flex-col justify-between h-full min-h-[440px] py-1">
            <div>
              {/* Premium Segmented Controls Nav Navigation Tabs */}
              <div className="inline-flex bg-white/[0.03] p-1 rounded-xl border border-white/[0.06] mb-10 max-w-full overflow-x-auto scrollbar-none backdrop-blur-md">
                {[
                  { id: "mission", label: "Our Mission" },
                  { id: "vision", label: "Our Vision" },
                  { id: "values", label: "Core Values" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    className="relative px-6 py-2.5 rounded-lg text-sm md:text-base font-semibold tracking-wide transition-colors duration-300 outline-none focus:none select-none cursor-pointer"
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <motion.span
                      variants={tabVariants}
                      initial="inactive"
                      animate={activeTab === tab.id ? "active" : "inactive"}
                      className={`relative z-10 block transition-colors duration-300 ${
                        activeTab === tab.id ? "text-[#041424]" : "text-white hover:text-white/90"
                      }`}
                    >
                      {tab.label}
                    </motion.span>
                    
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTabPill"
                        className="absolute inset-0 bg-[#FFC516] rounded-lg shadow-md"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Smooth Animated Height Variable Display Deck */}
              <motion.div layout className="relative min-h-[240px]">
                <AnimatePresence mode="wait">
                  {activeTab === "mission" && (
                    <motion.div
                      key="mission"
                      variants={contentVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="space-y-6 text-white/80 text-base md:text-lg leading-relaxed font-light"
                    >
                      <p>
                        To deliver tailored solutions that solve real challenges,
                        fuel innovation, and drive sustainable, competitive
                        growth. To deliver tailored solutions that solve real
                        challenges, fuel innovation, and drive sustainable,
                        competitive growth.
                      </p>
                      <p>
                        To deliver tailored solutions that solve real challenges,
                        fuel innovation, and drive sustainable, competitive
                        growth. To deliver tailored solutions that solve real
                        challenges, fuel innovation, and drive sustainable,
                        competitive growth.
                      </p>
                    </motion.div>
                  )}

                  {activeTab === "vision" && (
                    <motion.div
                      key="vision"
                      variants={contentVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="space-y-6 text-white/80 text-base md:text-lg leading-relaxed font-light"
                    >
                      <p>
                        To be the go-to consulting partner for transformative business success in MENA and beyond. To be the go-to consulting partner for transformative business success in MENA and beyond.
                      </p>
                      <p>
                        To deliver tailored solutions that solve real challenges, fuel innovation, and drive sustainable, competitive growth.To deliver tailored solutions that solve real challenges, fuel innovation, and drive sustainable, competitive growth.
                      </p>
                    </motion.div>
                  )}

                  {activeTab === "values" && (
                    <motion.div
                      key="values"
                      variants={cardContainerVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1"
                    >
                      {[
                        { src: "/innovation.svg", title: "Innovation", desc: "We embrace change and future-ready thinking." },
                        { src: "/integrity.svg", title: "Integrity", desc: "We deliver with transparency and trust." },
                        { src: "/collaboration.svg", title: "Collaboration", desc: "We work as partners, not just advisors." },
                        { src: "/excellence.svg", title: "Excellence", desc: "We aim for measurable, meaningful results." }
                      ].map((val, idx) => (
                        <motion.div 
                          key={idx} 
                          variants={cardItemVariants}
                          whileHover={{ y: -4, backgroundColor: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.15)" }}
                          className="p-5 rounded-xl bg-gradient-to-br from-white/[0.02] to-white/[0.01] border border-white/[0.06] shadow-lg transition-all duration-300 backdrop-blur-sm"
                        >
                          <div className="flex items-center gap-3.5 mb-2.5">
                            <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                              <img src={val.src} height={24} width={24} alt={val.title} className="opacity-95 brightness-110" />
                            </div>
                            <span className="font-bold text-[#FFC516] text-base tracking-wide">{val.title}</span>
                          </div>
                          <div className="text-sm text-white/70 font-light leading-relaxed pl-0.5">{val.desc}</div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Premium Button Action Deck */}
            <div className="pt-8 mt-6">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
              >
                <Link
                  href="/service"
                  className="group bg-[#FFC516] hover:bg-[#FFB800] text-[#041424] font-bold text-sm md:text-base rounded-lg py-3.5 px-8 inline-flex items-center gap-3.5 transition-all duration-300 shadow-xl shadow-[#FFC516]/5 hover:shadow-[#FFC516]/15 hover:-translate-y-0.5 select-none"
                >
                  <span className="tracking-wide">Discover More</span>
                  <FaArrowRight className="text-xs group-hover:translate-x-1.5 transition-transform duration-300 ease-out" />
                </Link>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}