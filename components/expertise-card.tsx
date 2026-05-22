"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import ExpertiseCard from "./expert-card";
import { LiaArrowRightSolid, LiaArrowLeftSolid } from "react-icons/lia";
import { FaCircle } from "react-icons/fa";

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
];

export default function ExpertiseSection() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [cardsToShow, setCardsToShow] = useState<number>(2);

  const sectionRef = useRef<HTMLHeadingElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.4 });
  const areCardsInView = useInView(cardsRef, { once: true, amount: 0.2 });

  useEffect(() => {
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
  }, []);

  // Structural normalization limit values
  const maxIndex = Math.max(0, expertiseData.length - cardsToShow);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.section
      ref={sectionRef}
      className="w-full bg-[#041424] text-white sidePadding py-16 overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading Group */}
        <motion.div ref={headerRef} className="flex flex-col space-y-2 mb-10" variants={itemVariants}>
          <motion.p
            className="flex items-center space-x-2 mb-2"
            initial={{ opacity: 0, x: -20 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
          >
            <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
            <span className="text-xs font-semibold tracking-widest text-[#9A9FA0] uppercase">
              Our Industries
            </span>
          </motion.p>

          <div className="flex justify-between items-center gap-4">
            <motion.h2
              className="text-3xl md:text-4xl font-medium tracking-tight text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Areas of Expertise
            </motion.h2>

            {/* Slider Controls Trigger Actions */}
            <motion.div
              className="flex items-center space-x-3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isHeaderInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <button
                onClick={prevSlide}
                className="p-2.5 rounded-full border border-yellow-400/40 text-yellow-400 hover:bg-yellow-400 hover:text-[#041424] hover:border-yellow-400 transition-all duration-200 active:scale-95"
                aria-label="Previous slide items panel trigger"
              >
                <LiaArrowLeftSolid size={22} />
              </button>
              <button
                onClick={nextSlide}
                className="p-2.5 rounded-full border border-yellow-400/40 text-yellow-400 hover:bg-yellow-400 hover:text-[#041424] hover:border-yellow-400 transition-all duration-200 active:scale-95"
                aria-label="Next slide items panel trigger"
              >
                <LiaArrowRightSolid size={22} />
              </button>
            </motion.div>
          </div>

          <motion.p
            className="text-gray-300 max-w-3xl text-sm leading-relaxed pt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Whether for structured start-up entry strategies or scaling larger network applications, we handle critical paths 
            to bring your workflow models into stable production execution lines.
          </motion.p>
        </motion.div>

        {/* Carousel Visual Output Track Display Window */}
        <motion.div
          ref={cardsRef}
          className="relative w-full"
          initial={{ opacity: 0 }}
          animate={areCardsInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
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
        </motion.div>

        {/* Slider Indicator Navigation Layout Matrix */}
        <motion.div
          className="flex justify-center mt-10 space-x-2.5"
          initial={{ opacity: 0, y: 15 }}
          animate={areCardsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {Array.from({ length: maxIndex + 1 }).map((_, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 transition-all duration-300 rounded-full cursor-pointer ${
                  isActive ? "w-6 bg-[#FFC516]" : "w-2 bg-gray-600 hover:bg-gray-400"
                }`}
                aria-label={`Navigate explicitly to slide group identifier window line ${index + 1}`}
              />
            );
          })}
        </motion.div>

      </div>
    </motion.section>
  );
}