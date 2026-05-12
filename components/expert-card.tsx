"use client"

import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { FiArrowUpRight } from "react-icons/fi"
import { useRef } from "react"
import Link from "next/link"

interface ExpertiseCardProps {
  id: number
  icon: string
  title: string
  description: string
  features: string[]
  image: string
}

export default function ExpertiseCard({ id, icon, title, description, features, image }: ExpertiseCardProps) {
  const cardRef = useRef(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.3 })

  // Animation variants
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const contentVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.7 },
    },
  }

  const featureVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  }

  const buttonVariants = {
    hover: {
      scale: 1.1,
      backgroundColor: "#FFC516",
      rotate: 45,
      transition: { duration: 0.2 },
    },
    tap: {
      scale: 0.95,
    },
  }

  return (
    <motion.div
      ref={cardRef}
      className="w-full max-w-4xl mx-auto overflow-hidden rounded-lg bg-[#0a1625] group"
      style={{
        boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 40px 0px #BB9BFF26, 0px -2px 10px 0px #E9DFFF4D",
      }}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="flex flex-col md:flex-row">
        {/* Left content section */}
        <motion.div
          style={{ paddingTop: "15px", paddingLeft: "15px" }}
          className="w-full md:w-3/5 p-6 md:p-8 flex flex-col justify-between"
          variants={contentVariants}
        >
          {/* Icon */}
          <motion.div
            className="mb-2"
            // initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            // animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.5, rotate: -180 }}
            // transition={{ duration: 0.6, delay: 0.3 }}
            // whileHover={{ scale: 1.1, rotate: 10 }}
          >
            <img
              src={icon || "/placeholder.svg"}
              alt="Expertise icon"
              width={48}
              height={48}
              className="text-[#FFB800] mb-4"
            />
          </motion.div>

          {/* Title */}
          <motion.h2
            className="text-2xl font-bold text-[#FFFFFF] mb-3"
            variants={contentVariants}
            whileHover={{ color: "#FFC516" }}
            transition={{ duration: 0.2 }}
          >
            {title}
          </motion.h2>

          {/* Description */}
          <motion.p className="text-[#9A9FA0] text-sm mb-6" variants={contentVariants}>
            {description}
          </motion.p>

          {/* Features */}
          <motion.div className="space-y-3 mt-auto" variants={contentVariants}>
            {features?.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-center text-[#FFFFFF]"
                variants={featureVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ x: 5, color: "#FFC516" }}
              >
                <motion.div whileHover={{ scale: 1.2, rotate: 360 }} transition={{ duration: 0.3 }}>
                  <img src="/tick.svg" alt="Feature icon" width={24} height={24} className="mr-2" />
                </motion.div>
                {feature}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right image section */}
        <motion.div className="relative w-full md:w-3/5 h-64 md:h-96 " variants={imageVariants}>
          <motion.div className="relative w-full h-full" whileHover={{ scale: 1.05 }} transition={{ duration: 0.4 }}>
            <img
              src={image || "/placeholder.svg"}
              alt="Healthcare professionals"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </motion.div>

          {/* Arrow button */}
          <Link href={"/service"}>
          <motion.button
            className="absolute left-[-40] top-[50%] hidden  md:block  w-18 h-18 cursor-pointer hover:bg-[#FFC516] rounded-full bg-white shadow-md transition-colors"
            aria-label="Learn more about healthcare"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <FiArrowUpRight color="#041424" className="h-6 w-6 m-auto" />
          </motion.button>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  )
}
