"use client"

import Image from "next/image"
import Link from "next/link"
// Imported Variants type to satisfy the cubic-bezier type restrictions
import { motion, useInView, Variants } from "framer-motion"
import { useRef } from "react"

interface ServiceCardProps {
  icon?: string
  title?: string
  description?: string
  index?: number
}

const ServiceCard = ({ icon, title, description, index = 0 }: ServiceCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.2 })

  // Explicitly typed as Variants to pass the strict numeric tuple check
  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 40,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.215, 0.61, 0.355, 1], // Now safely resolved as a 4-element tuple
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  // Explicitly typed as Variants for clean sub-component orchestration
  const childVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  }

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover="hover"
      whileTap={{ scale: 0.98 }}
      className="bg-[#041424] p-6 md:p-8 cursor-pointer group rounded-xl border border-white/5 relative overflow-hidden transition-all duration-300"
      style={{
        background: "linear-gradient(180deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0) 100%)",
        boxShadow: "0px 0.5px 0px 0px rgba(255, 255, 255, 0.2) inset, 0px -2px 40px 0px rgba(187, 155, 255, 0.08), 0px -2px 10px 0px rgba(233, 223, 255, 0.15)",
      }}
    >
      {/* Premium Hover Glow Effect overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(circle_at_top,rgba(187,155,255,0.08),transparent_60%)]" />

      {/* Icon Frame */}
      <motion.div 
        variants={childVariants}
        className="relative bg-[#FFC51633] w-12 h-12 flex items-center justify-center rounded-xl mb-6 border border-[#FFC516]/10 group-hover:bg-[#FFC516] group-hover:border-[#FFC516] transition-all duration-300 ease-out shadow-sm"
      >
        <div className="w-5 h-5 relative group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 ease-out">
          <Image
            src={icon || "/placeholder.svg"}
            alt={title ? `${title} icon` : "Service Icon"}
            width={24}
            height={24}
            className="object-contain w-full h-full transition-all duration-300 invert-[0.1] group-hover:brightness-0"
          />
        </div>
      </motion.div>

      {/* Content Stack */}
      <div className="relative z-10 space-y-3">
        <motion.h3 
          variants={childVariants}
          className="text-xl font-semibold text-[#ECECEC] tracking-tight group-hover:text-[#FFC516] group-hover:translate-x-1 transition-all duration-300 ease-out"
        >
          {title}
        </motion.h3>

        <motion.p 
          variants={childVariants}
          className="text-[#9A9FA0] text-sm leading-relaxed min-h-[40px] group-hover:text-[#ECECEC] transition-colors duration-300"
        >
          {description}
        </motion.p>

        {/* Action Button */}
        <motion.div variants={childVariants} className="pt-2">
          <Link href="/contact-us" className="inline-flex items-center gap-1 group/link">
            <span className="text-[#FFC516] text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-[#FFD44C] after:transition-transform after:duration-300 group-hover:after:origin-bottom-left group-hover:after:scale-x-100 group-hover:text-[#FFD44C] transition-colors duration-200">
              Learn More
            </span>
            <svg 
              className="w-3.5 h-3.5 text-[#FFC516] group-hover/link:text-[#FFD44C] group-hover/link:translate-x-1 transition-all duration-300 ease-out" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default ServiceCard;