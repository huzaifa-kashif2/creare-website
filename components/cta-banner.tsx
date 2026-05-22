"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";

export default function CTABanner() {
  const bannerRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(bannerRef, { once: true, amount: 0.3 });

  // Parallax configuration mapped across global viewport scroll tracking
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0.8]);

  return (
    <section
      ref={bannerRef}
      className="bg-[#041424] sidePadding py-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-lg overflow-hidden h-[450px] md:h-[500px] w-full border border-[#243241]">
          
          {/* Background Asset with Parallax Animation Transforms */}
          <motion.div
            className="absolute inset-0 w-full h-full"
            style={{ y, scale, opacity }}
          >
            <Image
              src="/assets/ctaBanner.jpg"
              alt="Business professional in suit planning structural expansion layout strategy"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </motion.div>

          {/* Core Contrast Overlay Layer */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#041424]/95 via-[#041424]/75 to-[#041424]/40 mix-blend-multiply" />

          {/* Interactive Core Content Elements */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 md:px-16 z-10">
            <motion.h2
              className="text-3xl md:text-4xl lg:text-5xl font-medium text-white mb-4 max-w-3xl leading-tight tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Strategize for Sustainable Growth
            </motion.h2>

            <motion.p
              className="text-gray-200 text-sm md:text-base max-w-xl mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Book a call with our team and receive a custom action plan for
              your business development roadmap.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
              }
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href="/contact-us"
                  className="bg-[#FFC516] hover:bg-[#FFD44C] text-[#09141E] rounded-[4px] font-semibold py-3 px-8 transition-colors inline-block text-sm shadow-md"
                >
                  Book a Call
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}