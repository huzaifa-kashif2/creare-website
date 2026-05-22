"use client";

import { useState } from "react";
import Image from "next/image";
import { FaCircle } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

interface IndustryData {
  id: string;
  title: string;
  image: string;
  description: string;
  services: string[];
}

export default function AreasOfExpertise() {
  const industries: IndustryData[] = [
    {
      id: "healthcare",
      title: "Healthcare",
      image: "/health.svg",
      description:
        "We restructured operations for a regional hospital network, cutting patient wait times by 40% and boosting throughput by 25%.",
      services: ["Business Planning", "Operational Transformation"],
    },
    {
      id: "tech",
      title: "Technology & Startups",
      image: "/technology.svg",
      description:
        "We helped a tech startup optimize their product development cycle, reducing time-to-market by 35% and increasing customer satisfaction scores by 28%.",
      services: ["Digital Transformation", "Product Strategy"],
    },
    {
      id: "fashion",
      title: "Fashion & Retail",
      image: "/fashion.svg",
      description:
        "We developed a new supply chain strategy for a fashion retailer, cutting inventory costs by 22% while improving product availability and reducing stockouts.",
      services: ["Supply Chain Optimization", "Retail Analytics"],
    },
    {
      id: "agritech",
      title: "Agri-tech & Tourism",
      image: "/agritech.svg",
      description:
        "We created a sustainable growth strategy for an agri-tech company, resulting in 45% revenue growth and successful expansion into three new markets.",
      services: ["Sustainability Planning", "Market Expansion"],
    },
  ];

  const [activeIndustry, setActiveIndustry] = useState<string>("healthcare");

  const currentIndustry =
    industries.find((industry) => industry.id === activeIndustry) || industries[0];

  return (
    <section className="bg-[#041424] text-white py-20 sidePadding overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-center space-x-2 mb-3">
            <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#9A9FA0]">
              Our Industries
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl text-white font-medium mb-4">
            Areas of Expertise
          </h2>
          <p className="text-[#9A9FA0] max-w-3xl text-sm md:text-base leading-relaxed">
            Whether for small or large-scale projects, we are committed to delivering cutting-edge results, 
            contributing to a more sustainable, resilient, and innovative business future.
          </p>
        </div>

        {/* Filter Grid Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {industries.map((industry) => {
            const isActive = activeIndustry === industry.id;
            return (
              <button
                key={industry.id}
                onClick={() => setActiveIndustry(industry.id)}
                className={`py-4 px-6 text-center rounded-[4px] border transition-all duration-300 cursor-pointer text-sm font-medium tracking-wide
                  ${
                    isActive
                      ? "border-[#FFC516] text-[#041424]"
                      : "border-[#243241] text-white hover:bg-white/[0.02] hover:border-[#354659]"
                  }
                `}
                style={{
                  background: isActive
                    ? "#FFC516"
                    : "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%)",
                  boxShadow: isActive
                    ? "none"
                    : "0px -2px 10px 0px #E9DFFF4D, 0px -2px 40px 0px #BB9BFF26",
                }}
              >
                {industry.title}
              </button>
            );
          })}
        </div>

        {/* Display Content Panel */}
        <div className="border border-[#243241] bg-white/[0.01] backdrop-blur-sm rounded-lg p-6 md:p-10 min-h-[300px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndustry.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full"
            >
              {/* Left Column: Visual Vector Context */}
              <div className="lg:col-span-4 flex justify-center lg:justify-start">
                <div className="relative w-32 h-32 md:w-40 md:h-40 p-4 rounded-full bg-white/[0.02] border border-[#243241] flex items-center justify-center">
                  <Image
                    src={currentIndustry.image}
                    alt={`${currentIndustry.title} track icon illustration`}
                    width={80}
                    height={80}
                    className="object-contain filter brightness-110 blue-accent-shadow"
                  />
                </div>
              </div>

              {/* Right Column: Case Text Copy & Target Matrix Tags */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-white mb-3">
                    {currentIndustry.title} Solutions
                  </h3>
                  <p className="text-[#9A9FA0] text-sm md:text-base leading-relaxed">
                    {currentIndustry.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#FFC516]">
                    Core Deliverables
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {currentIndustry.services.map((service, i) => (
                      <span
                        key={i}
                        className="text-xs bg-[#243241]/40 text-[#C8CACC] border border-[#243241] px-3 py-1.5 rounded-[4px]"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}