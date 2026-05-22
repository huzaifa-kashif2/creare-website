"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { FaCircle, FaStar } from "react-icons/fa"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { LiaArrowLeftSolid, LiaArrowRightSolid } from "react-icons/lia"
import { Counter } from "./about-section"

const testimonials = [
  {
    text: "Creare delivered insights that helped us transform operations and scale efficiently. Highly recommended.",
    name: "Amir Rehman, Retail Director",
    image: "/assets/client.jpg",
    rating: 5,
  },
  {
    text: "Creare helped us scale fast and smart. Their advice was practical and deeply aligned with our goals.",
    name: "Adeel Khan, Tech Founder",
    image: "/assets/client.jpg",
    rating: 4,
  },
  {
    text: "From strategy to team building, Creare delivered results that exceeded expectations.",
    name: "Laila Hashmi, Healthcare Executive",
    image: "/assets/client.jpg",
    rating: 5,
  },
]

export default function TestimonialSection() {
  const headerRefTestimonial = useRef(null)
  const quoteRefTestimonial = useRef(null)
  const imageRefTestimonial = useRef(null)

  const headerInView = useInView(headerRefTestimonial, { once: true, amount: 0.3 })
  const quoteInView = useInView(quoteRefTestimonial, { once: true, amount: 0.3 })

  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const current = testimonials[currentIndex]

  const handlePrev = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0,
    }),
  }

  const fadeVariants = {
    enter: { opacity: 0, y: 10 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
  }

  return (
    <section style={{ paddingTop: "0px", paddingBottom: "70px" }} className="bg-[#041424] text-white relative sidePadding">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Left Image (visible on md and up) */}
          <motion.div
            ref={imageRefTestimonial}
            className="relative h-[300px] md:h-[550px] rounded-md overflow-hidden hidden md:block"
            transition={{ duration: 0.7, delay: 0.2 }}
            whileHover={{ scale: 1.01 }}
          >
            <Image 
              src="/assets/client.jpg" 
              alt="Business meeting" 
              fill
              className="object-cover" 
              priority
            />
          </motion.div>

          {/* Right Content */}
          <div className="flex flex-col justify-between min-h-[500px] md:min-h-full">
            <div>
              <motion.div
                ref={headerRefTestimonial}
                className="flex items-center space-x-2 mb-3"
                initial={{ opacity: 0, x: 20 }}
                animate={headerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
              >
                <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
                <span className="text-sm tracking-wider text-[#9A9FA0]">TESTIMONIALS</span>
              </motion.div>

              <motion.h2
                className="text-3xl md:text-4xl font-medium mb-6 text-[#FFFFFF]"
                initial={{ opacity: 0, y: 30 }}
                animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Client Success Stories: Hear What They Say
              </motion.h2>

              {/* Mobile image (below heading) */}
              <div className="block md:hidden relative h-[250px] rounded-md overflow-hidden mb-6">
                <Image 
                  src="/assets/client.jpg" 
                  alt="Business meeting" 
                  fill
                  className="object-cover" 
                />
              </div>

              <motion.div
                ref={quoteRefTestimonial}
                className="mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={quoteInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="flex items-center mb-6">
                  <div className="bg-[#E9F1F9] w-10 h-10 flex items-center justify-center rounded-full flex-shrink-0">
                    <Image src="/testimonials.svg" alt="Quote Icon" width={24} height={24} className="w-6 h-6" />
                  </div>
                  <div className="h-px bg-gray-700 flex-grow ml-4"></div>
                </div>

                {/* Testimonial Text Slider Container */}
                <div className="relative overflow-hidden mb-8 min-h-[100px] flex items-center">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.p
                      key={currentIndex}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{
                        x: { type: "spring", stiffness: 260, damping: 28 },
                        opacity: { duration: 0.2 },
                      }}
                      className="text-[#9A9FA0] text-lg md:text-xl italic leading-relaxed w-full"
                    >
                      "{current.text}"
                    </motion.p>
                  </AnimatePresence>
                </div>

                {/* Controls & Author Meta block */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-gray-800/60 pt-6">
                  
                  {/* Navigation buttons */}
                  <div className="flex space-x-3 order-2 sm:order-1">
                    <motion.button
                      onClick={handlePrev}
                      className="p-2.5 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#041424] transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <LiaArrowLeftSolid size={20} />
                    </motion.button>
                    <motion.button
                      onClick={handleNext}
                      className="p-2.5 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#041424] transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <LiaArrowRightSolid size={20} />
                    </motion.button>
                  </div>

                  {/* User info and rating */}
                  <div className="flex items-center space-x-3 order-1 sm:order-2 sm:text-right">
                    <div>
                      {/* Animated rating stars */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`rating-${currentIndex}`}
                          variants={fadeVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={{ duration: 0.2 }}
                          className="flex gap-1 sm:justify-end text-yellow-400 mb-1"
                        >
                          {[...Array(current.rating)].map((_, i) => (
                            <FaStar key={i} size={14} />
                          ))}
                        </motion.div>
                      </AnimatePresence>

                      {/* Animated name */}
                      <div className="overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.p
                            key={`name-${currentIndex}`}
                            variants={fadeVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.2, delay: 0.05 }}
                            className="text-sm font-medium text-white"
                          >
                            {current.name}
                          </motion.p>
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Animated profile image */}
                    <div className="relative w-11 h-11 rounded-full overflow-hidden border border-gray-700">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`image-${currentIndex}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute inset-0"
                        >
                          <Image
                            src={current.image || "/placeholder.svg"}
                            alt={current.name}
                            fill
                            className="object-cover"
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                  </div>
                </div>

              </motion.div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center md:justify-start mt-4 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1)
                    setCurrentIndex(index)
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "w-6 bg-yellow-400" : "w-2 bg-gray-600 hover:bg-gray-500"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Floating Badges (Desktop Only) */}
      <motion.div
        className="w-fit p-3 absolute hidden lg:block top-[20%] left-[7%] rounded-[8px] bg-[#FFFFFF]"
        style={{
          boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 40px 0px #BB9BFF26, 0px -2px 10px 0px #E9DFFF4D",
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        whileHover={{ y: -5 }}
      >
        <div className="text-[#041424] text-center text-2xl font-medium">
          <Counter from={0} to={20} duration={2.5} className="text-2xl font-medium" />+
        </div>
        <div className="text-[#041424] text-xs text-center">Expert Consultants</div>
      </motion.div>

      <motion.div
        className="w-fit p-3 absolute hidden lg:block bottom-[-20px] left-[35%] rounded-[8px] bg-[#FFC516]"
        style={{
          boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 40px 0px #BB9BFF26, 0px -2px 10px 0px #E9DFFF4D",
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        whileHover={{ y: -5 }}
      >
        <div className="text-[#041424] text-center text-2xl font-medium">
          <Counter from={0} to={150} duration={2.5} className="text-2xl font-medium" />+
        </div>
        <div className="text-[#041424] text-xs text-center">Projects Completed</div>
      </motion.div>
    </section>
  )
}