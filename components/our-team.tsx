"use client";

import React, { useRef, useState } from "react";
import { FaCircle, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FiPlus, FiX } from "react-icons/fi";
// Imported Variants type to enforce Framer Motion configuration signatures
import { AnimatePresence, motion, useInView, Variants } from "framer-motion";
import Image from "next/image";

interface MemberProps {
  image: string;
  name: string;
  position: string;
  index: number;
}

const TeamMember = ({ image, name, position, index }: MemberProps) => {
  const memberRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(memberRef, { once: true, amount: 0.15 });
  const [showSocials, setShowSocials] = useState(false);

  // Explicitly typed as Variants to pass the fixed cubic-bezier tuple validation
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.215, 0.61, 0.355, 1], delay: index * 0.1 },
    },
  };

  return (
    <motion.div
      ref={memberRef}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="bg-[#122232] rounded-xl relative overflow-hidden border border-white/5 shadow-xl group"
    >
      {/* Visual Media Container */}
      <div className="aspect-square relative w-full overflow-hidden bg-[#1a2d3f]">
        <motion.div
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full relative"
        >
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            priority={index < 3}
          />
          {/* Theme overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#041424]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>

        {/* Social Sharing Overlay Menu */}
        <AnimatePresence>
          {showSocials && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: 10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute right-4 bottom-16 flex flex-col space-y-2.5 items-center z-20"
            >
              <motion.a
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="bg-white/90 backdrop-blur-md p-2.5 rounded-full text-[#041424] hover:bg-[#FFC516] hover:text-[#041424] shadow-lg transition-colors duration-200"
              >
                <FaLinkedinIn size={15} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="bg-white/90 backdrop-blur-md p-2.5 rounded-full text-[#041424] hover:bg-[#FFC516] hover:text-[#041424] shadow-lg transition-colors duration-200"
              >
                <FaFacebookF size={15} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="bg-white/90 backdrop-blur-md p-2.5 rounded-full text-[#041424] hover:bg-[#FFC516] hover:text-[#041424] shadow-lg transition-colors duration-200"
              >
                <FaInstagram size={15} />
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Menu Toggle Button */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowSocials(!showSocials)}
          className={`absolute bottom-4 right-4 rounded-full cursor-pointer p-2.5 text-[#041424] shadow-xl z-30 transition-colors duration-300 ${
            showSocials ? "bg-[#FFC516]" : "bg-white hover:bg-[#FFC516]"
          }`}
        >
          {showSocials ? <FiX size={18} /> : <FiPlus size={18} />}
        </motion.div>
      </div>

      {/* Information Meta Layer */}
      <div className="p-5 space-y-1.5 bg-gradient-to-b from-[#122232] to-[#0d1b2a]">
        <h3 className="font-medium text-lg text-white group-hover:text-[#FFC516] transition-colors duration-300 tracking-tight">
          {name}
        </h3>
        <p className="text-xs md:text-sm text-[#9A9FA0] leading-snug line-clamp-2 min-h-[40px]">
          {position}
        </p>
      </div>
    </motion.div>
  );
};

export default function OurTeam() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  const teamMembers = [
    {
      image: "/assets/teammember3.png",
      name: "Hashir Mehmood",
      position: "Senior Consultant / GTM & Operations Focused",
    },
    {
      image: "/assets/teammember4.png",
      name: "Rai Arslan",
      position: "Strategy Architect / Growth Maverick",
    },
    {
      image: "/assets/teammember1.png",
      name: "Fizza Ali",
      position: "Senior Consultant / Strategy & Transformation Expert",
    },
    {
      image: "/assets/teammember2.png",
      name: "Sana Liaqat",
      position: "Project Manager",
    },
  ];

  return (
    <section ref={containerRef} className="bg-[#041424] text-white sidePadding py-20 relative overflow-hidden">
      {/* Subtle ambient lighting layer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#FFC516]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2.5 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full"
          >
            <FaCircle className="text-[#FFC516] w-1.5 h-1.5 animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-[#9A9FA0] uppercase">
              Our Team
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-3xl md:text-4xl font-normal text-white tracking-tight max-w-2xl"
          >
            Strategic Solutions for <span className="text-[#FFC516]">Business Growth</span>
          </motion.h2>
        </div>

        {/* Members Layout Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <TeamMember
              key={member.name + index}
              image={member.image}
              name={member.name}
              position={member.position}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}