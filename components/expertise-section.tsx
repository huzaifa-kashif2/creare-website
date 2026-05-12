"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import ExpertiseCard from "./expert-card"
import { LiaArrowRightSolid } from "react-icons/lia";
import { LiaArrowLeftSolid } from "react-icons/lia";
import { FaCircle } from "react-icons/fa";




// Sample data for the expertise cards
const expertiseData = [
  {
    id: 1,
    icon: "/health.svg",
    title: "Healthcare",
    description:
      "We streamlined operations for a multi-site hospital, reducing costs and improving patient satisfaction.",
    features: ["Business Planning", "Operational Excellence","Digital Transformation"],
    image: "/assets/expertPersonPic1.jpg",
  },
  {
    id: 2,
    icon: "/technology.svg",
    title: "Technology & Startups",
    description:
      "Helped a FinTech startup raise $1.5M by refining its pitch and GTM strategy.",
    features: ["GTM Plans", "Startup Mentorship", "Fundraising Support"],
    image: "/assets/expertPersonPic3.jpg",
  },
  {
    id: 3,
    icon: "/fashion.svg",
    title: "Fashion & Retails",
    description:
      "For a luxury fashion label, we crafted a targeted entry strategy into GCC markets achieving 20% MoM revenue growth in Q1.",
    features: ["Sales Strategies", "Market Entry"],
    image: "/assets/expertPersonPic2.jpg",
  },
  {
    id: 4,
    icon: "/agritech.svg",
    title: "Agri-tech & Tourism",
    description:
      "Craft data-driven GTM plans that accelerate market entry. For an Agri-Tech partner, our approach secured $1.5 M in first-year revenue.",
    features: ["Scaling Strategies", "Market Research"],
    image: "/assets/expertPersonPic4.jpg",
  },
]

export default function ExpertiseSection({disable}: {disable?:any}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [width, setWidth] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)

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

  return (
    <motion.section
      className="w-full bg-[#041424] text-white sidePadding"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="">
        <div className="flex flex-col space-y-2">
          <p className="flex items-center space-x-2 mb-3">
           <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
                     <span className="text-sm tracking-wider text-[#9A9FA0]">OUR INDUSTRIES</span>
                     </p>
          <div className="flex justify-between items-center">
            <h2 className="text-3xl md:text-4xl font-bold">Areas of Expertise</h2>
            {!disable && <div className="hidden md:block space-x-2">
              <button
                onClick={prevSlide}
                className="p-2 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#0a1625] transition-colors"
                aria-label="Previous slide"
              >
                {/* <ChevronLeft size={20} /> */}
               
                <LiaArrowLeftSolid  size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="p-2 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#0a1625] transition-colors"
                aria-label="Next slide"
              >
                {/* <ChevronRight size={20} /> */}
                <LiaArrowRightSolid size={20} />
                

              </button>
            </div>}
          </div>
          <p className="text-[#9A9FA0] max-w-3xl pb-8">
           Whether you're an early-stage startup or an established enterprise, Creare delivers insight-led strategies and measurable outcomes.
          </p>
        </div>

       { disable ? <div className="relative overflow-hidden" ref={carouselRef}>
  <AnimatePresence mode="wait">
    <motion.div
      className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6"
      key={currentIndex}
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {expertiseData.map((card) => (
        <div key={card.id} className="w-full p-1">
          <ExpertiseCard {...card} />
        </div>
      ))}
    </motion.div>
  </AnimatePresence>
</div>
 :<div className="relative overflow-hidden" ref={carouselRef}>
          <AnimatePresence mode="wait">
            <motion.div
            
              className={"flex gap-6"}
              key={currentIndex}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {visibleCards.map((card) => (
                <div key={card.id}  className="w-full p-1 md:w-1/2">
                  <ExpertiseCard {...card} />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>}



      {!disable &&  <div className="flex justify-center mt-8 space-x-2">
          {expertiseData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 w-2 rounded-full ${
                index >= currentIndex && index < currentIndex + cardsToShow ? "bg-yellow-400" : "bg-gray-600"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>}

       {!disable && <div className="flex md:hidden justify-end mt-2 space-x-2">
              <button
                onClick={prevSlide}
                className="p-2 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#0a1625] transition-colors"
                aria-label="Previous slide"
              >
                {/* <ChevronLeft size={20} /> */}
               
                <LiaArrowLeftSolid  size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="p-2 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#0a1625] transition-colors"
                aria-label="Next slide"
              >
                {/* <ChevronRight size={20} /> */}
                <LiaArrowRightSolid size={20} />
                

              </button>
            </div>}
      </div>
    </motion.section>
  )
}
