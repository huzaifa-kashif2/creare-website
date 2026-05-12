"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"
import ExpertiseCard from "./expert-card"
import { LiaArrowRightSolid } from "react-icons/lia"
import { LiaArrowLeftSolid } from "react-icons/lia"
import { FaCircle } from "react-icons/fa"

// Sample data for the expertise cards
export const expertiseData = [
  {
    id: 1,
    icon: "/health.svg",
    title: "Healthcare",
    description:
      "We restructured operations for a regional hospital network, cutting patient wait times by 40% and boosting throughput by 25%.",
    features: ["Business Planning", "Operational Transformation"],
    image: "/assets/expertPersonPic1.jpg",
  },
  {
    id: 2,
    icon: "/technology.svg",
    title: "Technology & Startups",
    description:
      "From business plans to investor pitches: we helped an EdTech startup refine its sales story, leading to $2.5 M in seed funding.",
    features: ["GTM Plans", "Pitch Decks", "Fundraising Support"],
    image: "/assets/expertPersonPic1.jpg",
  },
  {
    id: 3,
    icon: "/fashion.svg",
    title: "Fashion & Retails",
    description:
      "For a luxury fashion label, we crafted a targeted entry strategy into GCC markets achieving 20% MoM revenue growth in Q1.",
    features: ["Sales Strategies", "Market Entry"],
    image: "/assets/expertPersonPic1.jpg",
  },
  {
    id: 4,
    icon: "/agritech.svg",
    title: "Agri-tech & Tourism",
    description:
      "Craft data-driven GTM plans that accelerate market entry. For an Agri-Tech partner, our approach secured $1.5 M in first-year revenue.",
    features: ["Scaling Strategies", "Market Research"],
    image: "/assets/expertPersonPic1.jpg",
  },
]

export default function ExpertiseSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [width, setWidth] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const cardsRef = useRef(null)

  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.5 })
  const areCardsInView = useInView(cardsRef, { once: true, amount: 0.3 })

  // Calculate how many cards to show based on screen width
  const [cardsToShow, setCardsToShow] = useState(2)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsToShow(1)
      } else {
        setCardsToShow(2)
      }
    }

    // Set initial value
    handleResize()

    // Add event listener
    window.addEventListener("resize", handleResize)

    // Cleanup
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const maxIndex = expertiseData.length - cardsToShow

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  const visibleCards = expertiseData.slice(currentIndex, currentIndex + cardsToShow)

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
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

  const buttonVariants = {
    hover: {
      scale: 1.1,
      backgroundColor: "#FFC516",
      color: "#041424",
      transition: { duration: 0.2 },
    },
    tap: {
      scale: 0.95,
    },
  }

  const dotVariants = {
    active: {
      scale: 1.2,
      backgroundColor: "#FFC516",
      transition: { duration: 0.2 },
    },
    inactive: {
      scale: 1,
      backgroundColor: "#6B7280",
      transition: { duration: 0.2 },
    },
  }

  return (
    <motion.section
      ref={sectionRef}
      className="w-full bg-[#041424] text-white sidePadding"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="">
        <motion.div ref={headerRef} className="flex flex-col space-y-2" variants={itemVariants}>
          <motion.p
            className="flex items-center space-x-2 mb-3"
            initial={{ opacity: 0, x: -20 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
          >
            <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
            <span className="text-sm tracking-wider text-[#9A9FA0]">OUR INDUSTRIES</span>
          </motion.p>

          <div className="flex justify-between items-center">
            <motion.h2
              className="text-3xl md:text-4xl font-bold"
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Areas of Expertise
            </motion.h2>

            <motion.div
              className="flex space-x-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isHeaderInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <motion.button
                onClick={prevSlide}
                className="p-2 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#0a1625] transition-colors"
                aria-label="Previous slide"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <LiaArrowLeftSolid size={20} />
              </motion.button>
              <motion.button
                onClick={nextSlide}
                className="p-2 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#0a1625] transition-colors"
                aria-label="Next slide"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <LiaArrowRightSolid size={20} />
              </motion.button>
            </motion.div>
          </div>

          <motion.p
            className="text-[#FFFFFF] max-w-3xl pb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Whether for small or large-scale projects, we are committed to delivering cutting-edge results, contributing
            to a more sustainable and innovative energy future.
          </motion.p>
        </motion.div>

        <motion.div
          ref={cardsRef}
          className="relative overflow-hidden"
          initial={{ opacity: 0 }}
          animate={areCardsInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              className="flex gap-6"
              key={currentIndex}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeInOut",
              }}
            >
              {visibleCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  className="w-full p-1 md:w-1/2"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                >
                  <ExpertiseCard {...card} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="flex justify-center mt-8 space-x-2"
          initial={{ opacity: 0, y: 20 }}
          animate={areCardsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          {expertiseData.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 w-2 rounded-full ${
                index >= currentIndex && index < currentIndex + cardsToShow ? "bg-yellow-400" : "bg-gray-600"
              }`}
              aria-label={`Go to slide ${index + 1}`}
              variants={dotVariants}
              animate={index >= currentIndex && index < currentIndex + cardsToShow ? "active" : "inactive"}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
