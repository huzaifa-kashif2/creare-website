"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link";
import CountUp from "react-countup";

export default function OurMission() {
  const [activeTab, setActiveTab] = useState("mission");

  const tabVariants = {
    inactive: { opacity: 0.7 },
    active: { opacity: 1 },
  };

  const underlineVariants = {
    inactive: { width: 0 },
    active: { width: "100%" },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const statsVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: 0.3,
      },
    },
  };

  return (
    <main className=" bg-[#041424] text-[#FFFFFF] relative sidePadding">
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left side - Image */}
          <motion.div
            className="relative h-[300px] md:h-[550px] rounded-md"
            transition={{ duration: 0.7, delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
          >
            <img
              src="/assets/our-mission.jpg"
              alt="Business meeting"
              className="object-cover"
            />

            <motion.div
              className="w-fit p-3 absolute z-50 hidden lg:block bottom-[-20px] right-[-20px] rounded-[8px] bg-[#FFC516]"
              style={{
                boxShadow:
                  "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 40px 0px #BB9BFF26, 0px -2px 10px 0px #E9DFFF4D",
              }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              whileHover={{
                y: -5,
                boxShadow:
                  "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 50px 0px #BB9BFF40, 0px -2px 15px 0px #E9DFFF60",
              }}
            >
              <motion.div
                className="text-[#041424] text-center text-2xl font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                <CountUp end={150} duration={4} />+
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
          </motion.div>

          {/* Right side - Content */}
          <div className=" flex flex-col justify-between">
            <div>
              {/* Tabs */}
              <div className="flex justify-between mb-8">
                {[
                  { id: "mission", label: "Our Mission" },
                  { id: "vision", label: "Our Vision" },
                  { id: "values", label: "Core Values" },
                ].map((tab) => (
                  <div
                    key={tab.id}
                    className="relative cursor-pointer"
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <motion.div
                      variants={tabVariants}
                      initial="inactive"
                      animate={activeTab === tab.id ? "active" : "inactive"}
                      className={`text-lg text-${activeTab === tab.id ? "[#FFC516]" : "[#FFFFFF]"} font-medium pb-2`}
                    >
                      {tab.label}
                    </motion.div>
                    <motion.div
                      variants={underlineVariants}
                      initial="inactive"
                      animate={activeTab === tab.id ? "active" : "inactive"}
                      className="absolute bottom-0 left-0 h-0.5 bg-yellow-400"
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                ))}
              </div>

              {/* Content */}
              <motion.div
                key={activeTab}
                variants={contentVariants}
                initial="hidden"
                animate="visible"
              >
                {activeTab === "mission" && (
                  <div className="space-y-6">
                    <p className="text-[#FFFFFF]">
                      To deliver tailored solutions that solve real challenges,
                      fuel innovation, and drive sustainable, competitive
                      growth. To deliver tailored solutions that solve real
                      challenges, fuel innovation, and drive sustainable,
                      competitive growth.
                    </p>
                    <p className="text-[#FFFFFF]">
                      To deliver tailored solutions that solve real challenges,
                      fuel innovation, and drive sustainable, competitive
                      growth. To deliver tailored solutions that solve real
                      challenges, fuel innovation, and drive sustainable,
                      competitive growth.
                    </p>
                  </div>
                )}
                {activeTab === "vision" && (
                  <div className="space-y-6 text-[#FFFFFF]">
                    <p>
                   To be the go-to consulting partner for transformative business success in MENA and beyond. To be the go-to consulting partner for transformative business success in MENA and beyond.
                    </p>
                    <p className="text-[#FFFFFF]">
                   To deliver tailored solutions that solve real challenges, fuel innovation, and drive sustainable, competitive growth.To deliver tailored solutions that solve real challenges, fuel innovation, and drive sustainable, competitive growth.
                    </p>
                  </div>
                )}
              {activeTab === "values" && (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
    <div>
      <div className="flex gap-2 mb-4">
        <img src="/innovation.svg" height={32} width={32} alt="Innovation" />
        <span className="font-semibold">Innovation:</span>
      </div>
      <div>We embrace change and future-ready thinking.</div>
    </div>

    <div>
      <div className="flex gap-2 mb-4">
        <img src="/integrity.svg" height={32} width={32} alt="Integrity" />
        <span className="font-semibold">Integrity:</span>
      </div>
      <div>We deliver with transparency and trust.</div>
    </div>

    <div>
      <div className="flex gap-2 mb-4">
        <img src="/collaboration.svg" height={32} width={32} alt="Collaboration" />
        <span className="font-semibold">Collaboration:</span>
      </div>
      <div>We work as partners, not just advisors.</div>
    </div>

    <div>
      <div className="flex gap-2 mb-4">
        <img src="/excellence.svg" height={32} width={32} alt="Excellence" />
        <span className="font-semibold">Excellence:</span>
      </div>
      <div>We aim for measurable, meaningful results.</div>
    </div>
  </div>
)}

              </motion.div>
            </div>
            {/* Stats and CTA */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: false, amount: 0.5 }}
                className="mt-8"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href="/service"
                    className="bg-[#FFC516] hover:bg-yellow-500 text-[#09141E] font-medium rounded-[4px] py-2 px-6 inline-flex items-center gap-2 transition-all duration-300"
                  >
                    <span className="text-[#09141E]">Discover More</span>
                    <FaArrowRight className="text-sm" />
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
