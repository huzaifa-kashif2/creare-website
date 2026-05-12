"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { FaCircle } from "react-icons/fa"
import { motion, AnimatePresence } from "framer-motion"

const locations = [
  {
    name: "Vienna",
    country: "Austria",
    flag: "🇦🇹",
    position: { left: "55%", top: "36%" },
    tooltipPosition: "top-right",
  },
  {
    name: "Lahore",
    country: "Pakistan",
    flag: "🇵🇰",
    position: { left: "65%", top: "43%" },
    tooltipPosition: "top",
  },
  {
    name: "Dubai",
    country: "UAE",
    flag: "🇦🇪",
    position: { left: "59%", top: "50%" },
    tooltipPosition: "left",
  },
  {
    name: "Riyadh",
    country: "KSA",
    flag: "🇸🇦",
    position: { left: "52%", top: "57%" },
    tooltipPosition: "bottom-right",
  },
]

export default function GlobalMap() {
  const [showDots, setShowDots] = useState(false)
  const [showTooltips, setShowTooltips] = useState(false)
  const sectionRef = useRef<HTMLDivElement | null>(null)

  // ✅ Clear localStorage on page reload
  useEffect(() => {
    localStorage.removeItem("globalMapSeen")
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowDots(true)

          // Delay tooltip appearance
          setTimeout(() => {
            setShowTooltips(true)
            localStorage.setItem("globalMapSeen", "true")
          }, 2000)
        }
      },
      { threshold: 0.4 },
    )

    if (sectionRef.current) observer.observe(sectionRef.current)

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current)
    }
  }, [])

  // Function to determine tooltip position class

  return (
    <section ref={sectionRef} className="bg-[#041424] text-white sidePadding">
      <div className="">
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm tracking-wider text-[#9A9FA0]">OUR LOCATIONS</span>
             <Image src="/line.svg" alt="line" width={100} height={10} className="object-contain" />
          </div>
          <h2 className="text-3xl md:text-4xl font-medium mb-6 text-[#FFFFFF]">Our Global Presence</h2>
        </div>

        <div className="relative">
          <motion.div
            className="w-full h-[200px] md:h-[500px] lg:h-[600px] relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {/* Map Background */}
            <div className="absolute inset-0">
              <img src="/assets/map.svg" alt="World Map" className="object-contain w-full h-[200px] md:h-[500px] lg:h-[600px] " />
            </div>

            {/* Location Markers */}
            {locations.map((location, index) => (
              <div
                key={index}
                className={`absolute transition-all duration-500 ease-out ${
                  showDots ? "opacity-100 scale-100" : "opacity-0 scale-75"
                }`}
                style={{
                  left: location.position.left,
                  top: location.position.top,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {/* Dot Marker */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    delay: index * 0.2,
                    duration: 0.5,
                    type: "spring",
                    stiffness: 200,
                  }}
                >
                   <img
              src="/marker.svg"
              alt="Location Marker"
              width={20}
              height={20}
              className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-5 md:h-5 z-10"
            />
                </motion.div>

                {/* Tooltip */}
                <AnimatePresence>
                  {showTooltips && (
                    <motion.div
                    // style={{paddingTop:"4px",paddingBottom:"4px"}}
                    className="absolute top-3 left-1/2 -translate-x-1/2 -translate-y-full mt-[-10px] bg-white text-black rounded-md shadow-lg p-[2px] whitespace-nowrap z-20"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{
                        delay: index * 0.2 + 0.5,
                        duration: 0.3,
                        type: "spring",
                        stiffness: 300,
                      }}
                    >
                      <div className="flex items-center space-x-2 md:px-1">
                        <span className="mr-1 text-[5px] sm:text-[8px] md:text-[16px]">{location.flag}</span>
                        <span className="font-medium text-[4px] sm:text-[6px] md:text-[10px]">
                          {location.name}, {location.country}
                        </span>
                      </div>
                      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-full w-0 h-0 border-l-[4px] md:border-l-[6px] border-l-transparent border-r-[4px] md:border-r-[6px] border-r-transparent border-t-[4px] md:border-t-[6px] border-t-white"></div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
