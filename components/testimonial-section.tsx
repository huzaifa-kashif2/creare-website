"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { FaCircle, FaStar } from "react-icons/fa"
import { motion, useInView,AnimatePresence } from "framer-motion"
import CountUp from "react-countup"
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
];

export default function TestimonialSection() {
  const headerRefTestimonial = useRef(null)
  const quoteRefTestimonial = useRef(null)
  const linkRefTestimonial = useRef(null)
  const imageRefTestimonial = useRef(null)

  const headerInView = useInView(headerRefTestimonial, { once: true, amount: 0.3 })
  const quoteInView = useInView(quoteRefTestimonial, { once: true, amount: 0.3 })
  const linkInView = useInView(linkRefTestimonial, { once: true, amount: 0.3 })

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
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  }

  const fadeVariants = {
    enter: {
      opacity: 0,
      y: 20,
    },
    center: {
      opacity: 1,
      y: 0,
    },
    exit: {
      opacity: 0,
      y: -20,
    },
  }

  return (
    <section style={{ paddingTop: "0px", paddingBottom: "70px" }} className="bg-[#041424] text-white relative sidePadding">
      <div className="">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Image (visible on md and up) */}
          <motion.div
            ref={imageRefTestimonial}
            className="relative h-[300px] md:h-[550px] rounded-md overflow-hidden hidden md:block"
            transition={{ duration: 0.7, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            <img src="/assets/client.jpg" alt="Business meeting" className="object-cover" />
          </motion.div>

          {/* Right Content */}
          <div className="flex flex-col justify-between">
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
              <motion.div
                ref={imageRefTestimonial}
                className="relative h-[300px] rounded-md overflow-hidden mb-6 md:hidden"
                transition={{ duration: 0.7, delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
              >
                <img src="/assets/client.jpg" alt="Business meeting" className="object-cover" />
              </motion.div>

              <motion.div
                ref={quoteRefTestimonial}
                className="mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={quoteInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <motion.div
                  className="flex items-center mb-4"
                  initial={{ opacity: 0, scaleX: 0.7 }}
                  animate={quoteInView ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.7 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <motion.div
                    className="bg-[#E9F1F9] w-10 h-10 flex items-center justify-center rounded-full"
                    initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                    animate={
                      quoteInView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.5, rotate: -20 }
                    }
                    transition={{ duration: 0.5, delay: 0.5 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <img src="/testimonials.svg" alt="Quote Icon" width={24} height={24} className="w-6 h-6" />
                  </motion.div>
                  <div className="h-px bg-gray-600 flex-grow"></div>
                </motion.div>


               <div className="relative overflow-hidden mb-6 min-h-[120px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.p
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="text-[#9A9FA0] absolute inset-0"
          >
            {current.text}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between">
        {/* Navigation buttons */}
        <div className="flex space-x-2">
          <motion.button
            onClick={handlePrev}
            className="p-2 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#0a1625] transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <LiaArrowLeftSolid size={20} />
          </motion.button>
          <motion.button
            onClick={handleNext}
            className="p-2 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#0a1625] transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <LiaArrowRightSolid size={20} />
          </motion.button>
        </div>

        {/* User info and rating */}
        <div className="flex items-center">
          <div>
            {/* Animated rating stars */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`rating-${currentIndex}`}
                variants={fadeVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="flex gap-1 justify-end mr-3 text-yellow-400"
              >
                {[...Array(current.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.1 + i * 0.1,
                      type: "spring",
                      stiffness: 200,
                    }}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                  >
                    <FaStar />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Animated name */}
            <div className="mr-3 relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={`name-${currentIndex}`}
                  variants={fadeVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="text-[12px] font-medium text-[#9A9FA0]"
                >
                  {current.name}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Animated profile image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`image-${currentIndex}`}
              initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
              transition={{
                duration: 0.4,
                type: "spring",
                stiffness: 200,
              }}
              whileHover={{ scale: 1.1 }}
              className="w-10 h-10 rounded-full overflow-hidden"
            >
              <img
                src={current.image || "/placeholder.svg"}
                alt={current.name}
                width={40}
                height={40}
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Progress indicators */}
      <div className="flex justify-center mt-6 space-x-2">
        {testimonials.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1)
              setCurrentIndex(index)
            }}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentIndex ? "bg-yellow-400" : "bg-gray-600"
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            animate={{
              scale: index === currentIndex ? 1.2 : 1,
            }}
            transition={{ duration: 0.2 }}
          />
        ))}
      </div>

                {/* <motion.p
                  className="text-[#9A9FA0] mb-6"
                  initial={{ opacity: 0 }}
                  animate={quoteInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  Working with Creare has been a game-changer for my retirement planning. Their team provided insightful
                  advice and tailored solutions that aligned perfectly with my business goals.
                </motion.p>

                <motion.div
                  ref={ratingRefTestimonial}
                  className="flex items-center justify-between"
                  initial={{ opacity: 0, y: 20 }}
                  animate={ratingInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
  <div
              className="flex space-x-2"
            >
              <button
                className="p-2 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#0a1625] transition-colors"
              
              >
                <LiaArrowLeftSolid size={20} />
              </button>
              <button
                className="p-2 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-[#0a1625] transition-colors"
              
              >
                <LiaArrowRightSolid size={20} />
              </button>
            </div>
                  <div className="flex items-center">
                    <div>
                      <motion.div
                        className="flex gap-1 justify-end mr-3 text-yellow-400"
                        initial={{ opacity: 0 }}
                        animate={ratingInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                      >
                        {[1, 2, 3, 4, 5].map((star, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={ratingInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                            transition={{ duration: 0.3, delay: 0.8 + i * 0.1 }}
                            whileHover={{ scale: 1.2, rotate: 5 }}
                          >
                            <FaStar />
                          </motion.div>
                        ))}
                      </motion.div>
                      <motion.div
                        className="mr-3"
                        initial={{ opacity: 0 }}
                        animate={ratingInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                      >
                        <p className="text-[12px] font-medium text-[#9A9FA0]">Emily Johnson, Retired Educator</p>
                      </motion.div>
                    </div>
                    <motion.div
                      className="w-10 h-10 rounded-full overflow-hidden"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={ratingInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                      transition={{ duration: 0.5, delay: 1 }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <img
                        src="/assets/client.jpg"
                        alt="Emily Johnson"
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </motion.div>
                  </div>
                </motion.div> */}
              </motion.div>
            </div>
          
          </div>
        </div>
      </div>
         <motion.div
              className="w-fit p-3 absolute hidden lg:block top-[20%] left-[7%]   rounded-[8px] bg-[#FFFFFF]"
              style={{
                boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 40px 0px #BB9BFF26, 0px -2px 10px 0px #E9DFFF4D",
              }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              whileHover={{
                y: -5,
                boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 50px 0px #BB9BFF40, 0px -2px 15px 0px #E9DFFF60",
              }}
            >
               <motion.div
                className="text-[#041424] text-center text-2xl font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                  
 <Counter from={0} to={20} duration={2.5} className="text-2xl font-medium" />
             +
             </motion.div>
              <motion.div
                className="text-[#041424] text-xs mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                Expert Consultants
              </motion.div>
            </motion.div>


              <motion.div
              className="w-fit p-3 absolute hidden lg:block bottom-[-20px] left-[30%] xl:left-[35%] rounded-[8px] bg-[#FFC516]"
              style={{
                boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 40px 0px #BB9BFF26, 0px -2px 10px 0px #E9DFFF4D",
              }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              whileHover={{
                y: -5,
                boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 50px 0px #BB9BFF40, 0px -2px 15px 0px #E9DFFF60",
              }}
            >
               <motion.div
                className="text-[#041424] text-center text-2xl font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
             <Counter from={0} to={150} duration={2.5} className="text-2xl font-medium" />+
             </motion.div>
              <motion.div
                className="text-[#041424] text-xs mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                Projects Completed
              </motion.div>
            </motion.div>
    </section>
  )
}
