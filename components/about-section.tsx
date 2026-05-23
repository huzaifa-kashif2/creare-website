"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCircle } from "react-icons/fa";
import { motion, useInView, animate, Variants } from "framer-motion";

interface CounterProps {
  from: number;
  to: number;
  duration?: number;
  suffix?: string;
  className?: string;
}

// Optimized, strongly-typed numeric ticker element
export function Counter({
  from,
  to,
  duration = 2,
  suffix = "",
  className = "",
}: CounterProps) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(nodeRef, { once: true, amount: 0.3 });
  const [count, setCount] = useState<number>(from);

  useEffect(() => {
    if (inView) {
      const controls = animate(from, to, {
        duration,
        ease: "easeOut",
        onUpdate: (value) => {
          setCount(Math.floor(value));
        },
      });

      return () => controls.stop();
    }
  }, [from, to, duration, inView]);

  return (
    <span ref={nodeRef} className={className}>
      {count}
      {suffix}
    </span>
  );
}

// 1. Create an animated version of the Next.js Link component to ensure absolute type-safety
const MotionLink = motion(Link);

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const clientsRef = useRef<HTMLDivElement>(null);
  const clientsInView = useInView(clientsRef, { once: true, amount: 0.3 });

  const circlesRef = useRef<HTMLDivElement>(null);
  const circlesInView = useInView(circlesRef, { once: true, amount: 0.3 });

  const circleVariants: Variants = {
    hidden: { opacity: 0, scale: 0.85 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section ref={sectionRef} className="py-20 bg-[#041424] text-white sidePadding">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Contextual Media & Quick Contact Call-to-Actions */}
          <div className="flex flex-col">
            <motion.div
              className="relative w-full h-[300px] md:h-[420px] rounded-lg overflow-hidden border border-[#243241]"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/assets/about.jpg"
                alt="Business consultants working on metrics strategy"
                fill
                sizes="(max-w-768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </motion.div>

            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-[#9A9FA0] text-sm md:text-base leading-relaxed mb-8">
                Our expertise spans high-impact industries, including Technology, Media &amp;
                Telecommunications (TMT), Healthcare, Luxury Fashion, Tourism, Agri-Tech, Retail,
                and Education. Our team combines global insight with local understanding, shaped
                by hands-on experience in top multinational firms, regional leaders, and agile startups.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                {/* 2. Type-safe animation link without invalid custom props */}
                <MotionLink 
                  href="/contact-us"
                  className="bg-[#FFC516] hover:bg-yellow-500 text-[#09141E] font-medium px-6 py-2.5 rounded-md inline-block tracking-wide transition-colors cursor-pointer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Contact Us
                </MotionLink>

                <div className="flex items-center gap-3">
                  <div ref={clientsRef} className="flex items-center">
                    <div className="flex -space-x-3">
                      {[1, 2, 3].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-10 h-10 rounded-full border-2 border-[#041424] overflow-hidden bg-slate-800 relative"
                          initial={{ opacity: 0, x: -10 }}
                          animate={clientsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                          transition={{ duration: 0.3, delay: 0.4 + i * 0.1 }}
                          whileHover={{ y: -3, zIndex: 20 }}
                        >
                          <Image
                            src="/assets/whyChoose.jpg"
                            alt="Active client user frame"
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-white font-medium tracking-wide">
                    10M+ Impact Across the World.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Primary Messaging & Micro-Metrics Counters */}
          <div className="space-y-6 lg:pt-2">
            <div className="space-y-3">
              <motion.div
                className="flex items-center space-x-2"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
                <span className="text-xs uppercase tracking-widest font-semibold text-[#9A9FA0]">
                  About us
                </span>
              </motion.div>

              <motion.h2
                className="text-3xl md:text-4xl text-white font-medium leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Trusted Business Consultants with Proven Results
              </motion.h2>
            </div>

            <motion.p
              className="text-[#9A9FA0] text-sm md:text-base leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              In today’s fast-changing business world, Creare Business Consulting was founded to
              bridge strategy and execution through insight-led solutions. Built on Pakistan’s rising
              talent, we bring 30+ years of collective experience to help businesses thrive locally
              and globally.
            </motion.p>

            {/* Overlapping Stats Radial Elements Grid */}
            <div
              ref={circlesRef}
              className="flex flex-col md:flex-row items-center justify-center lg:justify-start gap-6 md:gap-0 pt-6"
            >
              {/* Radial Block One */}
              <motion.div
                variants={circleVariants}
                initial="hidden"
                animate={circlesInView ? "visible" : "hidden"}
                className="z-0"
              >
                <div className="w-[230px] h-[230px] rounded-full border border-white/20 bg-white/[0.03] backdrop-blur-sm flex flex-col items-center justify-center transition-colors hover:border-white/40">
                  <span className="text-4xl font-bold text-white flex items-center">
                    <Counter from={0} to={15} duration={2} />
                    <span className="text-2xl ml-0.5 text-[#FFC516]">+</span>
                  </span>
                  <p className="text-center text-xs mt-2 px-6 text-[#9A9FA0] font-medium leading-normal">
                    Experts Building Impact
                  </p>
                </div>
              </motion.div>

              {/* Radial Block Two */}
              <motion.div
                variants={circleVariants}
                initial="hidden"
                animate={circlesInView ? "visible" : "hidden"}
                className="md:-ml-5 z-10"
              >
                <div className="w-[230px] h-[230px] rounded-full border border-white/20 bg-white/[0.03] backdrop-blur-sm flex flex-col items-center justify-center transition-colors hover:border-white/40">
                  <span className="text-4xl font-bold text-white flex items-center">
                    <Counter from={0} to={50} duration={2} />
                    <span className="text-2xl ml-0.5 text-[#FFC516]">M+</span>
                  </span>
                  <p className="text-center text-xs mt-2 px-6 text-[#9A9FA0] font-medium leading-normal">
                    Value Delivered Across Sectors
                  </p>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}