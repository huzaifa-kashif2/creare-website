"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";

export default function CTABanner() {
  const bannerRef = useRef(null);
  const isInView = useInView(bannerRef, { once: true, amount: 0.3 });

  // Parallax effect for the background image
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0.8]);

  return (
    <section
      ref={bannerRef}
      style={{ paddingTop: "0px", paddingBottom: "0px" }}
      className="bg-[#041424] sidePadding"
    >
      <div className="">
        <div className="relative rounded-md overflow-hidden">
          {/* Background Image with Parallax */}
          <motion.div
            className="relative w-full h-[500px]"
            style={{ y, scale, opacity }}
          >
            <img
              src="/assets/ctaBanner.jpg"
              alt="Business professional in suit"
              className="object-cover  h-full w-full"
              loading="eager"
            />
          </motion.div>

          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 md:px-16">
            <motion.h2
              className="text-3xl md:text-4xl font-medium text-[#FFFFFF] mb-4"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Strategize for Sustainable Growth
            </motion.h2>

            <motion.p
              className="text-[#FFFFFF] text-sm md:text-base max-w-2xl mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Book a call with our team and receive a custom action plan for
              your business.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
              }
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  href="/contact-us"
                  className="bg-[#FFC516] hover:bg-yellow-500 text-[#09141E] rounded-[4px] font-medium py-2 px-6 transition-colors inline-block"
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
