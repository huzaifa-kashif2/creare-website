"use client";
import Image from "next/image";
import React from "react";
// Imported Variants type to validate the dynamic functional variant mapping
import { motion, Variants } from "framer-motion";

interface CardItem {
  title: string;
  description: string;
}

interface WhatThisIncludesProps {
  cards: CardItem[];
  rightBgImage: string; // background image for large right card
  leftBgImage: string;  // background for left 4 cards
}

const WhatThisIncludes: React.FC<WhatThisIncludesProps> = ({
  cards,
  rightBgImage,
  leftBgImage,
}) => {
  // Explicitly typed as Variants to maintain uniform API design
  const containerVariants: Variants = {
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

  // Explicitly typed as Variants to satisfy the custom dynamic TargetResolver signature
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: index * 0.15,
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
        viewport={{ once: true, amount: 0.15 }}
        variants={containerVariants}
      >
        {/* Heading */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm tracking-wider text-[#9A9FA0] uppercase">
              OUR SERVICES
            </span>
            <Image
              src="/line.svg"
              alt="line decoration"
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
        <div className="flex flex-col lg:flex-row gap-6 items-stretch">
          
          {/* Left 4 Cards Grid Component Column */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full lg:w-3/5">
            {cards.slice(0, 4).map((card, index) => (
              <motion.div
                key={index}
                className="relative rounded-2xl overflow-hidden border border-[#13304F] h-64 bg-[#051b30]"
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                <Image
                  src={leftBgImage || "/placeholder.svg"}
                  alt={`Background for ${card.title}`}
                  fill
                  className="object-cover opacity-80 mix-blend-overlay"
                  sizes="(max-w-7xl) 50vw, 33vw"
                />
                <div className="relative z-10 p-6 flex flex-col justify-end h-full bg-gradient-to-t from-[#041424] via-[#041424]/40 to-transparent">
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

          {/* Right Large Spotlight Feature Card */}
          {cards[4] && (
            <motion.div
              className="relative rounded-2xl overflow-hidden w-full lg:w-2/5 min-h-[350px] md:min-h-[500px] lg:min-h-auto bg-[#051b30]"
              variants={cardVariants}
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <Image
                src={rightBgImage || "/placeholder.svg"}
                alt={`Featured display highlight for ${cards[4].title}`}
                fill
                className="object-cover"
                sizes="(max-w-7xl) 50vw, 33vw"
                priority
              />

              {/* Layout Gradient Mask overlay for crisp readable body text */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-[#041424] via-[#041424]/30 to-transparent">
                <h3 className="text-xl font-medium leading-snug mb-2">
                  {cards[4].title}
                </h3>
                <p className="text-sm text-[#C8CACC] leading-relaxed">
                  {cards[4].description}
                </p>
              </div>
            </motion.div>
          )}
          
        </div>
      </motion.div>
    </section>
  );
};

export default WhatThisIncludes;