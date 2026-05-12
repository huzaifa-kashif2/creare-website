"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"

interface ServiceCardProps {
  icon?: string
  title?: string
  description?: string
  index?: number
}

const ServiceCard = ({ icon, title, description, index = 0 }: ServiceCardProps) => {
  const cardRef = useRef(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.3 })

  // Animation variants
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut",
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const iconVariants = {
    hidden: { opacity: 0, scale: 0.5, rotate: -180 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 0.6, type: "spring", stiffness: 200 },
    },
  }

  const linkVariants = {
    hover: {
      color: "#FFD44C",
      textDecorationColor: "#FFD44C",
      x: 5,
      transition: { duration: 0.2 },
    },
  }

  return (
    <motion.div
      ref={cardRef}
      className="bg-[#041424] p-6 md:p-8 cursor-pointer group"
      style={{
        background: "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%)",
        boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 40px 0px #BB9BFF26, 0px -2px 10px 0px #E9DFFF4D",
      }}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{
        scale: 1,
        y: -5,
        boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 50px 0px #BB9BFF40, 0px -2px 15px 0px #E9DFFF60",
        transition: { duration: 0.2 },
      }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.div
        className="bg-[#FFC51633] w-12 h-12 flex items-center justify-center rounded-md mb-6 group-hover:bg-[#FFC516] transition-colors duration-300"
        variants={iconVariants}
        whileHover={{
          backgroundColor: "#FFC516",
        }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <motion.div whileHover={{ scale: 1.2 }} transition={{ duration: 0.2 }}>
          <img
            src={icon || "/placeholder.svg?height=24&width=24"}
            alt="Service Icon"
            width={24}
            height={24}
            className="w-6 h-6"
          />
        </motion.div>
      </motion.div>

      <motion.h3
        className="text-xl font-medium text-[#ECECEC] mb-3 group-hover:text-[#FFC516] transition-colors duration-300"
        variants={contentVariants}
        whileHover={{ x: 5 }}
        transition={{ duration: 0.2 }}
      >
        {title}
      </motion.h3>

      <motion.p
        className="text-[#9A9FA0] text-sm mb-4 group-hover:text-[#ECECEC] transition-colors duration-300"
        variants={contentVariants}
      >
        {description}
      </motion.p>

      <motion.div variants={contentVariants}>
        <Link href="/contact-us" className="inline-block">
          <motion.span
            className="text-[#FFC516] underline text-sm font-medium"
            variants={linkVariants}
            whileHover="hover"
          >
            Learn More
          </motion.span>
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default ServiceCard
