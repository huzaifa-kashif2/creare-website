"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { FaPhone, FaEnvelope } from "react-icons/fa"
import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

export default function Footer() {
  const footerRef = useRef(null)
  const isInView = useInView(footerRef, { once: true, amount: 0.2 })
  const [email, setEmail] = useState("")

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const logoVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, type: "spring", stiffness: 200 },
    },
  }

  const linkVariants = {
    hover: {
      color: "#FFFFFF",
      x: 5,
      transition: { duration: 0.2 },
    },
  }

  const contactVariants = {
    hover: {
      scale: 1.05,
      color: "#FFC516",
      transition: { duration: 0.2 },
    },
  }

  const buttonVariants = {
    hover: {
      scale: 1.05,
      backgroundColor: "#FFD44C",
      transition: { duration: 0.2 },
    },
    tap: {
      scale: 0.95,
    },
  }

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Subscribed:", email)
    setEmail("")
  }

  return (
    <footer className="bg-[#041424] text-[#FFFFFF]">
      <motion.div
        ref={footerRef}
        className="sidePadding"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <motion.div className="mb-6" variants={logoVariants}>
              <div className="relative w-32 sm:w-40 md:w-48 lg:w-22 h-10">
                <img
                  src="/logo.png"
                  alt="Create Business Consulting & Services"
                  className="object-contain"
                />
              </div>
            </motion.div>

            <motion.p
              className="text-sm text-[#9A9FA0] max-w-xs"
              variants={itemVariants}
              whileHover={{ color: "#ECECEC" }}
              transition={{ duration: 0.2 }}
            >
             Creare delivers top notch business consultancy services in Pakistan and around the globe. We aim to adapt to and compete within today’s market dynamics while catering to all those aspects which can create competitive advantage for a business.
            </motion.p>
{/* 
            <motion.div
              className="flex items-center space-x-2 text-sm text-gray-300"
              variants={itemVariants}
              whileHover={contactVariants}
            >
              <motion.div whileHover={{ rotate: 15, scale: 1.2 }} transition={{ duration: 0.2 }}>
                <FaPhone className="h-4 w-4" />
              </motion.div>
              <span>+92 3123456789</span>
            </motion.div> */}

            <motion.div
              className="flex items-center space-x-2 text-sm text-gray-300"
              variants={itemVariants}
              whileHover={contactVariants}
            >
              <motion.div whileHover={{ rotate: 15, scale: 1.2 }} transition={{ duration: 0.2 }}>
                <FaEnvelope className="h-4 w-4" />
              </motion.div>
              <span>info@creare-consulting.com</span>
            </motion.div>
          </motion.div>

          {/* Navigation */}
          <motion.div className="grid grid-cols-2 gap-8" variants={itemVariants}>
            <div>
              <motion.h3
                className="text-sm font-medium uppercase mb-4"
                variants={itemVariants}
                whileHover={{ color: "#FFC516" }}
                transition={{ duration: 0.2 }}
              >
                Navigation
              </motion.h3>
              <motion.ul className="space-y-2" variants={containerVariants}>
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About Us" },
                  { href: "/service", label: "Services" },
                  { href: "/insights-blogs", label: "Blogs" },
                  { href: "/contact-us", label: "Contact Us" },
                ].map((link, index) => (
                  <motion.li key={link.href} variants={itemVariants}>
                    <Link href={link.href}>
                      <motion.span
                        className="text-sm text-[#9A9FA0] hover:text-white transition-colors"
                        variants={linkVariants}
                        whileHover="hover"
                      >
                        {link.label}
                      </motion.span>
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            {/* Resources */}
            <div>
              <motion.h3
                className="text-sm font-medium uppercase mb-4"
                variants={itemVariants}
                whileHover={{ color: "#FFC516" }}
                transition={{ duration: 0.2 }}
              >
                Resources
              </motion.h3>
              <motion.ul className="space-y-2" variants={containerVariants}>
                {[
                  { href: "/service", label: "Business Planning Guides" },
                  { href: "/service", label: "E-Commerce Playbook" },
                  { href: "/service", label: "Startup Pitch Templates" },
                  { href: "/service", label: "Growth Frameworks" },
                ].map((link, index) => (
                  <motion.li key={link.label} variants={itemVariants}>
                    <Link href={link.label}>
                      <motion.span
                        className="text-sm text-[#9A9FA0] hover:text-white transition-colors"
                        variants={linkVariants}
                        whileHover="hover"
                      >
                        {link.label}
                      </motion.span>
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>

          {/* Newsletter */}
          <motion.div variants={itemVariants}>
            <motion.h3
              className="text-sm font-medium uppercase mb-4"
              variants={itemVariants}
              whileHover={{ color: "#FFC516" }}
              transition={{ duration: 0.2 }}
            >
              Subscribe our newsletter
            </motion.h3>
            <motion.p
              className="text-sm text-[#9A9FA0] mb-4"
              variants={itemVariants}
              whileHover={{ color: "#ECECEC" }}
              transition={{ duration: 0.2 }}
            >
              Stay ahead with curated insights and strategies from Creare.
            </motion.p>
            <motion.form onSubmit={handleSubscribe} className="space-y-3" variants={itemVariants}>
              <motion.div variants={itemVariants}>
                <motion.div
                  className="text-xs text-[#9A9FA0] mb-2"
                  whileHover={{ color: "#FFC516" }}
                  transition={{ duration: 0.2 }}
                >
                  YOUR EMAIL
                </motion.div>
                <motion.input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-gray-600 py-0 text-sm focus:outline-none focus:border-[#FFC516] transition-colors"
                  whileFocus={{
                    borderColor: "#FFC516",
                    scale: 1.02,
                  }}
                  transition={{ duration: 0.2 }}
                  required
                />
              </motion.div>
              <motion.button
                type="submit"
                className="bg-[#FFC516] hover:bg-yellow-500 rounded-sm text-black font-medium py-2 px-6 text-sm transition-colors"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Subscribe
              </motion.button>
            </motion.form>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-center items-center"
          variants={itemVariants}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <motion.p className="text-xs" whileHover={{ color: "#FFC516" }} transition={{ duration: 0.2 }}>
            COPYRIGHT © 2025. ALL RIGHTS RESERVED.
          </motion.p>
        </motion.div>
      </motion.div>
    </footer>
  )
}
