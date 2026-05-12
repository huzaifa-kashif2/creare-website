"use client";
import React from "react";
import Image, { StaticImageData } from "next/image";
import { motion } from "framer-motion";

interface HeroSectionProps {
  label?: string;
  title: string;
  description: string;
  subDescription?: string;
  buttonText?: string;
  image: StaticImageData | string;
  reverse?: boolean; // optional — swap image and text positions
}

export default function CommonHeroSection({
  label,
  title,
  description,
  subDescription,
  buttonText = "Learn More",
  image,
  reverse = false,
}: HeroSectionProps) {
  // Motion variants for animation
  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, x: reverse ? 50 : -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut", delay: 0.3 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: reverse ? -50 : 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut", delay: 0.5 },
    },
  };

  return (
    <section  className="bg-[#041424] sidePadding mt-20 overflow-hidden">
      <motion.div
        className={`mx-auto grid md:grid-cols-2 items-center gap-12 ${
          reverse ? "md:flex-row-reverse" : ""
        }`}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Left Side - Text */}
        <motion.div
          variants={textVariants}
          className={`text-left ${reverse ? "order-2 md:order-1" : ""}`}
        >
          {label && (
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-sm tracking-wider text-[#9A9FA0]">
                {label}
              </span>
              <Image
                src="/line.svg"
                alt="line"
                width={100}
                height={10}
                className="object-contain"
              />
            </div>
          )}

          <h1 className="text-4xl md:text-5xl font-regular text-[#FFC516] mb-6 leading-tight mt-2">
            {title}
          </h1>

          <p className="text-lg md:text-xl text-[#C8CACC] max-w-4xl leading-relaxed font-medium">
            {description}
          </p>

          {subDescription && (
            <p className="text-sm md:text-md font-semibold text-[#FFC516] mt-4">
              {subDescription}
            </p>
          )}

          {buttonText && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 bg-[#FFC516] text-[#09141E] px-6 py-3 rounded font-medium hover:opacity-90 transition"
            >
              {buttonText}
            </motion.button>
          )}
        </motion.div>

        {/* Right Side - Image */}
        <motion.div
          variants={imageVariants}
          className={`flex justify-center md:justify-end ${
            reverse ? "order-1 md:order-2" : ""
          }`}
        >
          <Image
            src={image}
            alt={title}
            width={500}
            height={400}
            className="w-full max-w-md object-contain"
            priority
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
