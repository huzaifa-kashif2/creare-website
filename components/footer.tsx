"use client";

import type React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaEnvelope } from "react-icons/fa";
import { motion, useInView, Variants } from "framer-motion";
import { useRef, useState } from "react";

export default function Footer() {
  // Changed from HTMLElement to HTMLDivElement to match <motion.div>
  const footerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(footerRef, { once: true, amount: 0.15 });
  const [email, setEmail] = useState("");

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const logoVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const linkVariants: Variants = {
    hover: {
      color: "#FFFFFF",
      x: 4,
      transition: { duration: 0.2 },
    },
  };

  const buttonVariants: Variants = {
    hover: {
      backgroundColor: "#FFD44C",
      transition: { duration: 0.2 },
    },
    tap: {
      scale: 0.97,
    },
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Subscribed:", email);
    setEmail("");
  };

  return (
    <footer className="bg-[#041424] text-[#FFFFFF] py-16 border-t border-white/5">
      <motion.div
        ref={footerRef}
        className="sidePadding max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          
          {/* Brand/Company Info column */}
          <motion.div className="space-y-5" variants={itemVariants}>
            <motion.div className="relative w-40 h-10 mb-2" variants={logoVariants}>
              <Image
                src="/logo.png"
                alt="Creare Business Consulting & Services structural brand identity logo"
                fill
                className="object-contain"
                priority
              />
            </motion.div>

            <motion.p
              className="text-sm text-[#9A9FA0] leading-relaxed max-w-sm"
              variants={itemVariants}
            >
              Creare delivers top notch business consultancy services in Pakistan and around the globe. We aim to adapt to and compete within today’s market dynamics while catering to all those aspects which can create competitive advantage for a business.
            </motion.p>

            <motion.div
              className="flex items-center space-x-3 text-sm text-gray-300 transition-colors duration-200 hover:text-[#FFC516]"
              variants={itemVariants}
            >
              <FaEnvelope className="h-4 w-4 flex-shrink-0" />
              <span className="font-medium">info@creare-consulting.com</span>
            </motion.div>
          </motion.div>

          {/* Navigation Matrix Subgrid Columns */}
          <motion.div className="grid grid-cols-2 gap-6 md:gap-8" variants={itemVariants}>
            <div>
              <h3 className="text-xs font-semibold tracking-widest text-[#FFC516] uppercase mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About Us" },
                  { href: "/service", label: "Services" },
                  { href: "/insights-blogs", label: "Blogs" },
                  { href: "/contact-us", label: "Contact Us" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} passHref legacyBehavior>
                      <motion.a
                        className="inline-block text-sm text-[#9A9FA0] transition-colors cursor-pointer"
                        variants={linkVariants}
                        whileHover="hover"
                      >
                        {link.label}
                      </motion.a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-widest text-[#FFC516] uppercase mb-4">
                Resources
              </h3>
              <ul className="space-y-2.5">
                {[
                  { href: "/service", label: "Business Planning Guides" },
                  { href: "/service", label: "E-Commerce Playbook" },
                  { href: "/service", label: "Startup Pitch Templates" },
                  { href: "/service", label: "Growth Frameworks" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} passHref legacyBehavior>
                      <motion.a
                        className="inline-block text-sm text-[#9A9FA0] transition-colors cursor-pointer"
                        variants={linkVariants}
                        whileHover="hover"
                      >
                        {link.label}
                      </motion.a>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Newsletter Input Target Form Column */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h3 className="text-xs font-semibold tracking-widest text-[#FFC516] uppercase">
              Subscribe our newsletter
            </h3>
            <p className="text-sm text-[#9A9FA0] leading-relaxed">
              Stay ahead with curated insights and strategies from Creare.
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-4 pt-1">
              <div className="flex flex-col space-y-1.5">
                <label htmlFor="footer-email" className="text-[11px] font-medium tracking-wider text-[#9A9FA0] uppercase">
                  Your Email
                </label>
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-gray-600 pb-1.5 text-sm font-medium text-white transition-colors focus:outline-none focus:border-[#FFC516]"
                  required
                  autoComplete="email"
                />
              </div>
              <motion.button
                type="submit"
                className="bg-[#FFC516] rounded-sm text-[#041424] font-semibold py-2 px-6 text-sm transition-colors cursor-pointer"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>

        </div>

        {/* Global Structural Copyright Bottom Border Banner */}
        <motion.div
          className="border-t border-gray-800/60 mt-16 pt-6 flex justify-center items-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <p className="text-[11px] font-medium tracking-widest text-[#9A9FA0]">
            COPYRIGHT © 2026 CREARE. ALL RIGHTS RESERVED.
          </p>
        </motion.div>
      </motion.div>
    </footer>
  );
}