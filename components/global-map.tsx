"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

type TooltipPosition = "top" | "left" | "top-right" | "bottom-right";

interface Location {
  name: string;
  country: string;
  flag: string;
  position: { left: string; top: string };
  tooltipPosition: TooltipPosition;
}

const locations: Location[] = [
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
];

export default function GlobalMap() {
  const [animateIn, setAnimateIn] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("globalMapSeen");
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]: IntersectionObserverEntry[]) => {
        if (entry.isIntersecting) {
          setAnimateIn(true);
          localStorage.setItem("globalMapSeen", "true");
        }
      },
      { threshold: 0.2 },
    );

    const currentRef = sectionRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  // Utility configuration map for semantic variations in layout adjustments
  const getTooltipStyles = (pos: TooltipPosition) => {
    switch (pos) {
      case "top":
        return {
          container: "bottom-full left-1/2 -translate-x-1/2 mb-3",
          arrow: "top-full left-1/2 -translate-x-1/2 border-t-white border-l-transparent border-r-transparent border-b-transparent border-t-[5px]",
        };
      case "top-right":
        return {
          container: "bottom-full left-1/2 mb-3 ml-2",
          arrow: "top-full left-3 border-t-white border-l-transparent border-r-transparent border-b-transparent border-t-[5px]",
        };
      case "left":
        return {
          container: "right-full top-1/2 -translate-y-1/2 mr-3",
          arrow: "left-full top-1/2 -translate-y-1/2 border-l-white border-t-transparent border-b-transparent border-r-transparent border-l-[5px]",
        };
      case "bottom-right":
        return {
          container: "top-full left-1/2 mt-3 ml-2",
          arrow: "bottom-full left-3 border-b-white border-l-transparent border-r-transparent border-t-transparent border-b-[5px]",
        };
      default:
        return {
          container: "bottom-full left-1/2 -translate-x-1/2 mb-3",
          arrow: "top-full left-1/2 -translate-x-1/2 border-t-white border-t-[5px]",
        };
    }
  };

  return (
    <section ref={sectionRef} className="bg-[#041424] text-white sidePadding py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Branding Container Elements */}
        <div className="mb-10">
          <div className="flex items-center space-x-3 mb-2">
            <span className="text-xs font-semibold tracking-widest text-[#9A9FA0] uppercase">
              Our Locations
            </span>
            <div className="relative w-24 h-1.5 opacity-60">
              <Image src="/line.svg" alt="Decor line graphic" fill className="object-contain" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
            Our Global Presence
          </h2>
        </div>

        {/* Global Scaled Geographic Grid Arena Wrapper */}
        <div className="relative w-full aspect-[16/10] min-h-[280px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[580px]">
          
          {/* Map Vector Base Infrastructure Graphic Canvas */}
          <motion.div
            className="absolute inset-0 w-full h-full opacity-35"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={animateIn ? { opacity: 0.35, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src="/assets/map.svg"
              alt="World geographic map coordinates grid illustration overlay"
              fill
              className="object-contain select-none"
              priority
            />
          </motion.div>

          {/* Interactive Absolute Placed Marker Nodes Matrix */}
          {locations.map((location, index) => {
            const styles = getTooltipStyles(location.tooltipPosition);

            return (
              <div
                key={location.name}
                className="absolute z-10"
                style={{
                  left: location.position.left,
                  top: location.position.top,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {/* Visual Intersect Pinned Point Icon Element */}
                <motion.div
                  className="relative w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 flex items-center justify-center cursor-pointer"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={animateIn ? { scale: 1, opacity: 1 } : {}}
                  transition={{
                    delay: index * 0.15,
                    duration: 0.5,
                    type: "spring",
                    stiffness: 160,
                  }}
                >
                  <Image
                    src="/marker.svg"
                    alt={`${location.name} physical office location anchoring pin locator`}
                    fill
                    className="object-contain drop-shadow-[0_0_8px_rgba(255,197,22,0.5)]"
                  />
                </motion.div>

                {/* Micro Animated Descriptive Layout Context Box Overlay */}
                <AnimatePresence>
                  {animateIn && (
                    <motion.div
                      className={`absolute bg-white text-[#041424] rounded px-2.5 py-1 shadow-xl whitespace-nowrap pointer-events-none z-20 ${styles.container}`}
                      initial={{ opacity: 0, scale: 0.9, y: 4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        delay: index * 0.15 + 0.4,
                        duration: 0.3,
                        ease: "easeOut",
                      }}
                    >
                      <div className="flex items-center space-x-1.5">
                        <span className="text-sm md:text-base leading-none select-none">
                          {location.flag}
                        </span>
                        <span className="text-[10px] sm:text-xs font-semibold tracking-wide">
                          {location.name}, <span className="text-gray-500 font-normal">{location.country}</span>
                        </span>
                      </div>
                      
                      {/* Dynamic Arrow Pointer Triangle Indicator */}
                      <div className={`absolute w-0 h-0 border-solid ${styles.arrow}`} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}