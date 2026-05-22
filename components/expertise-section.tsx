"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ExpertiseCard from "./expert-card";
import { LiaArrowRightSolid, LiaArrowLeftSolid } from "react-icons/lia";
import { FaCircle } from "react-icons/fa";

// Structured Domain Interface Dataset
const expertiseData = [
  {
    id: 1,
    icon: "/health.svg",
    title: "Healthcare",
    description:
      "We streamlined operations for a multi-site hospital, reducing costs and improving patient satisfaction.",
    features: ["Business Planning", "Operational Excellence", "Digital Transformation"],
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
];

interface ExpertiseSectionProps {
  disable?: boolean;
}

export default function ExpertiseSection({ disable = false }: ExpertiseSectionProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [cardsToShow, setCardsToShow] = useState<number>(2);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (disable) return;

    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsToShow(1);
      } else {
        setCardsToShow(2);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [disable]);

  const maxIndex = Math.max(0, expertiseData.length - cardsToShow);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  return (
    <motion.section
      className="w-full bg-[#041424] text-white sidePadding py-16 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading Group */}
        <div className="flex flex-col space-y-2 mb-10">
          <p className="flex items-center space-x-2 mb-2">
            <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
            <span className="text-xs font-semibold tracking-widest text-[#9A9FA0] uppercase">
              Our Industries
            </span>
          </p>
          
          <div className="flex justify-between items-center gap-4">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight">Areas of Expertise</h2>
            
            {/* Desktop Carousel Controls */}
            {!disable && (
              <div className="hidden md:flex items-center space-x-3">
                <button
                  onClick={prevSlide}
                  className="p-2.5 rounded-full border border-yellow-400/40 text-yellow-400 hover:bg-yellow-400 hover:text-[#041424] hover:border-yellow-400 transition-all duration-200 active:scale-95"
                  aria-label="Previous slide panel layout group"
                >
                  <LiaArrowLeftSolid size={22} />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-2.5 rounded-full border border-yellow-400/40 text-yellow-400 hover:bg-yellow-400 hover:text-[#041424] hover:border-yellow-400 transition-all duration-200 active:scale-95"
                  aria-label="Next slide panel layout group"
                >
                  <LiaArrowRightSolid size={22} />
                </button>
              </div>
            )}
          </div>
          
          <p className="text-[#9A9FA0] max-w-3xl text-sm leading-relaxed pt-2">
            Whether you&apos;re an early-stage startup or an established enterprise, Creare delivers insight-led strategies and measurable outcomes.
          </p>
        </div>

        {/* Main Content Presentation Layer */}
        {disable ? (
          /* Static Matrix Overview Mode */
          <div className="w-full" ref={carouselRef}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-0.5">
              {expertiseData.map((card) => (
                <div key={card.id} className="w-full">
                  <ExpertiseCard {...card} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Animated Slider Mode */
          <div className="w-full" ref={carouselRef}>
            <div className="overflow-hidden w-full px-0.5 py-2">
              <AnimatePresence mode="wait">
                <motion.div
                  className="flex w-full gap-6"
                  key={currentIndex}
                  initial={{ x: 40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -40, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  {expertiseData
                    .slice(currentIndex, currentIndex + cardsToShow)
                    .map((card) => (
                      <div
                        key={card.id}
                        className="w-full flex-shrink-0 md:w-[calc(50%-12px)] transition-all"
                      >
                        <ExpertiseCard {...card} />
                      </div>
                    ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Slider Pagination Dots Matrix */}
            <div className="flex justify-center mt-10 space-x-2.5">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                      isActive ? "w-6 bg-[#FFC516]" : "w-2 bg-gray-600 hover:bg-gray-400"
                    }`}
                    aria-label={`Go explicitly to slide viewport position indicator group ${index + 1}`}
                  />
                );
              })}
            </div>

            {/* Mobile Adaptive Inline Slider Trigger Buttons */}
            <div className="flex md:hidden justify-end mt-6 space-x-3">
              <button
                onClick={prevSlide}
                className="p-2.5 rounded-full border border-yellow-400/40 text-yellow-400 active:bg-yellow-400 active:text-[#041424] transition-colors"
                aria-label="Previous mobile view slide items panel trigger"
              >
                <LiaArrowLeftSolid size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="p-2.5 rounded-full border border-yellow-400/40 text-yellow-400 active:bg-yellow-400 active:text-[#041424] transition-colors"
                aria-label="Next mobile view slide items panel trigger"
              >
                <LiaArrowRightSolid size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.section>
  );
}