"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion"; // ✅ correct import

interface CardItem {
  title: string;
  description: string;
}

interface WhatThisIncludesProps {
  cards: CardItem[];
  rightBgImage: string; // background image for large right card
  leftBgImage: string; // background for left 4 cards
}

const WhatThisIncludes: React.FC<WhatThisIncludesProps> = ({
  cards,
  rightBgImage,
  leftBgImage,
}) => {
  // ✅ Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: index * 0.2,
        duration: 0.6,
        ease: "easeOut",
      },
    }),
  };

  return (
    <section className="bg-[#041424] text-white py-16 sidePadding overflow-hidden">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
        {/* Heading */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm tracking-wider text-[#9A9FA0] uppercase">
              OUR SERVICES
            </span>
            <Image
              src="/line.svg"
              alt="line"
              width={100}
              height={10}
              className="object-contain"
            />
          </div>
          <h2 className="text-3xl md:text-4xl text-[#FFFFFF] font-medium">
            What This Includes
          </h2>
        </motion.div>

        {/* Grid Layout */}
        <div className="flex flex-col lg:flex-row  gap-6">
          {/* Left 4 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-grow basis-[80%]">
            {cards.slice(0, 4).map((card, index) => (
              <motion.div
                key={index}
                className="relative rounded-2xl overflow-hidden border border-[#13304F] h-64"
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <Image
                  src={leftBgImage}
                  alt="card background"
                  fill
                  className="object-cover"
                />
                <div className="relative z-10 p-6 flex flex-col justify-end h-full">
                  <h3 className="text-lg font-medium mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#C8CACC] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Large Card */}
          <motion.div
            className="relative  rounded-2xl overflow-hidden flex-grow basis-[70%] lg:h-auto md:h-[500px]"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Background Image */}
            <Image
              src={rightBgImage}
              alt="Right Card Background"
              fill
              className=""
            />

            {/* Text on Top of Image */}
            <div className="absolute inset-0 flex flex-col justify-end  p-8">
              <h3 className="text-lg font-medium leading-snug">
                {cards[4]?.title}
              </h3>
              <p className="text-sm text-[#C8CACC] leading-relaxed">
                {cards[4]?.description}
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default WhatThisIncludes;
