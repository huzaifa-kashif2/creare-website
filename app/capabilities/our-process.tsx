"use client"

import { useRef } from "react"
import Image from "next/image"
import { FaCircle } from "react-icons/fa"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"

const processSteps = [
  {
    number: "01",
    title: "Discovery & Analysis:",
    description:
      "We begin by understanding your unique challenges and objectives through detailed analysis and data collection.",
    highlighted: true,
  },
  {
    number: "02",
    title: "Strategy Development:",
    description:
      "Using industry insights and our extensive experience, we craft a tailored strategy tailored to your needs.",
    highlighted: true,
  },
  {
    number: "03",
    title: "Implementation:",
    description:
      "Our team works with you every step of the way, ensuring seamless integration and execution of the plan.",
    highlighted: true,
  },
  {
    number: "04",
    title: "Monitoring & Optimization:",
    description: "Post-implementation, we continuously track performance and optimize strategies to maximize results.",
    highlighted: true,
  },
]

export default function OurProcess() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  }

  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section ref={sectionRef} className="bg-[#041424] text-white sidePadding py-16 overflow-hidden">
      <div className="">
        <motion.div
          className="mb-12"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          <motion.div className="flex items-center space-x-2 mb-3" variants={titleVariants}>
            <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
            <span className="text-sm tracking-wider text-[#9A9FA0]">HOW WE WORK</span>
          </motion.div>

          <motion.h2 className="text-3xl md:text-4xl font-medium mb-6 text-[#FFFFFF]" variants={titleVariants}>
            Our Process: From Insight to Impact
          </motion.h2>

          <motion.p className="text-[#FFFFFF] max-w-3xl mb-20" variants={titleVariants}>
            Whether for small or large-scale projects, we are committed to delivering cutting-edge results, contributing
            to a more sustainable and innovative energy future.
          </motion.p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Responsive arrows with different sizes for different screens */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="hidden lg:block"
          >
            <img
              src="/downArrow.svg"
              alt="downArrow"
              width={200}
              height={150}
              className="absolute bottom-[-50px] left-[5%] md:left-[10%] lg:left-[240px] w-[120px] md:w-[150px] lg:w-[200px] h-auto"
            />

            <img
              src="/upArrow.svg"
              alt="upArrow"
              width={200}
              height={150}
              className="absolute top-[-70px] left-[40%] md:left-[45%] lg:left-[600px] w-[120px] md:w-[150px] lg:w-[200px] h-auto"
            />

            <img
              src="/downArrow.svg"
              alt="downArrow"
              width={200}
              height={150}
              className="absolute bottom-[-40px] right-[5%] md:right-[10%] lg:right-[220px] w-[120px] md:w-[150px] lg:w-[200px] h-auto"
            />
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10 mb-20"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
              
                className={`
                  bg-[#0A1A2A] rounded-2xl p-8 h-full flex flex-col 
                  ${step.highlighted ? "border border-[#FFC516] lg:-mt-6" : "border border-[#1A2A3A] lg:mt-0"}
                  ${index % 2 === 0 ? "lg:mt-0" : "lg:-mt-6"}
                  transition-all duration-300
                `}
              >
                <motion.div
                  className="text-6xl mt-2 outlined-text outlined-text-hover font-bold mb-4"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                  transition={{ delay: 0.2 * index + 0.5, duration: 0.4 }}
                >
                  {step.number}
                </motion.div>
                <h3 className="text-xl text-[#FFFFFF] font-semibold mb-3">{step.title}</h3>
                <p className="text-[#FFFFFF] text-sm mb-8">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
