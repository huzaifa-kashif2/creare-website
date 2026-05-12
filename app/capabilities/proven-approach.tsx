"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function ProvenApproach() {
  const [showMore, setShowMore] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.6,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const contentBoxVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.2,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const buttonVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.05,
      backgroundColor: "#00223A",
      transition: { duration: 0.2 },
    },
    tap: { scale: 0.98 },
  };

  const expandVariants = {
    collapsed: {
      height: 0,
      opacity: 0,
      transition: {
        height: { duration: 0.4, ease: "easeInOut" },
        opacity: { duration: 0.3 },
      },
    },
    expanded: {
      height: "auto",
      opacity: 1,
      transition: {
        height: { duration: 0.4, ease: "easeInOut" },
        opacity: { duration: 0.4, delay: 0.1 },
      },
    },
  };

  return (
    <motion.section
      className="bg-[#041424] sidePadding"
      ref={sectionRef}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      {/* Mobile layout (stacked) */}
      <div className="md:hidden relative">
        {/* Image for mobile */}
 <motion.div
  style={{
    boxShadow:
      "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 40px 0px #BB9BFF26, 0px -2px 10px 0px #E9DFFF4D",
  }}
  className="relative w-[300px] h-[240px] mx-auto -mb-[30px] z-10 rounded-md overflow-hidden"
  variants={imageVariants}
>
  <img
    src="/assets/provenImg.jpg"
    alt="Modern architecture building"
    className="object-cover w-full h-full"
    sizes="300px"
  />
</motion.div>


        {/* Yellow content box for mobile */}
        <motion.div
          className="bg-[#FFB800] rounded-lg p-6 pt-[40px]"
          variants={contentBoxVariants}
        >
          <motion.h2
            className="text-2xl font-bold mb-7 text-[#041424]"
            variants={textVariants}
          >
            Our Proven Approach
          </motion.h2>
          <motion.p
            className="text-sm mb-8 text-[#243241]"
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
          <motion.div variants={textVariants}>
            <Link href="/approach">
              <motion.span
                className="inline-block bg-[#041424] text-[#FFC516] px-6 py-2 rounded hover:bg-[#00223A] transition-colors duration-300"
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

      {/* Tablet and desktop layout (side by side) */}
      <div className="hidden md:block relative">
        {/* Image positioned with 10% outside the box */}
        <motion.div
          className="absolute left-[5%] lg:left-[80px] -top-[10%] z-10 w-[260px] lg:w-[320px] h-[360px] lg:h-[500px]"
          variants={imageVariants}
        >
          <img
            src="/assets/provenImg.jpg"
            alt="Modern architecture building"
            className="object-cover rounded-md"
            sizes="(max-width: 1024px) 260px, 320px"
          />
        </motion.div>

        {/* Yellow content box */}
        <motion.div
          className="bg-[#FFB800] rounded-lg py-6 pl-[calc(5%+280px)] lg:pl-[520px] pr-6 lg:pr-8 mt-[60px] min-h-[360px] lg:min-h-[500px]"
          variants={contentBoxVariants}
        >
          <div>
            <motion.h2
              className="text-2xl lg:text-3xl font-bold mb-4"
              variants={textVariants}
            >
              Our Proven Approach
            </motion.h2>
            <motion.p className="text-base mb-4" variants={textVariants}>
              At Creare, we combine over 30 years of cumulative expertise with a
              passion for innovation. Our tailored solutions are designed to
              overcome challenges, harness opportunities, and ensure sustainable
              growth. By leveraging data-driven strategies and a deep
              understanding of various industries—from technology and healthcare
              to luxury fashion and agri-tech—we help you stay ahead in a
              dynamic market.
            </motion.p>

            {/* Toggle content with AnimatePresence for smooth exit animations */}
            <AnimatePresence>
              {showMore && (
                <motion.div
                  initial="collapsed"
                  animate="expanded"
                  exit="collapsed"
                  variants={expandVariants}
                >
                  <motion.p className="text-base mb-4" variants={textVariants}>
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
              className="inline-block bg-[#001020] cursor-pointer text-white px-6 py-2 rounded hover:bg-[#00223A] transition-colors duration-300"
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
