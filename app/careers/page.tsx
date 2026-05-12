"use client"

import { useRef } from "react"
import Header from "@/components/header"
import JobListing from "@/components/job-listing"
import OurTeam from "@/components/our-team"
import WhyWorkWithUs from "@/components/why-work-with-us"
import { FaCircle, FaSearch } from "react-icons/fa"
import { motion, useInView, AnimatePresence } from "framer-motion"

const CareersPage = () => {
  // Refs for scroll animations
  const headerRef = useRef(null)
  const searchRef = useRef(null)
  const jobsRef = useRef(null)

  // Check if elements are in view
  const headerInView = useInView(headerRef, { once: false, amount: 0.5 })
  const searchInView = useInView(searchRef, { once: false, amount: 0.5 })
  const jobsInView = useInView(jobsRef, { once: false, amount: 0.3 })

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const slideUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  }

  const jobs = [
    {
      title: "Product Designer",
      description: "We are looking for a product designer with around 2-3 years of experience.",
      isOnSite: true,
      isFullTime: true,
    },
    {
      title: "Marketing Manager",
      description: "We are looking for a product designer with around 2-3 years of experience.",
      isOnSite: true,
      isFullTime: true,
    },
    {
      title: "Marketing Manager",
      description: "We are looking for a product designer with around 2-3 years of experience.",
      isOnSite: true,
      isFullTime: true,
    },
  ]

  return (
    <div className="bg-[#041424]">
      
      <Header />
      <div className="bg-[#041424]  text-white sidePadding">
        <div className="">
          {/* Header */}
          <motion.div
            ref={headerRef}
            initial="hidden"
            animate={headerInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl font-medium mb-3 mt-10 md:mt-24">
              Join Our Team
            </motion.h1>
            <motion.p variants={fadeIn} className="text-[#FFFFFF]">
              Empowering Innovation. Driving Success. Be a part of our journey.
            </motion.p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            ref={searchRef}
            initial={{ opacity: 0, y: 30 }}
            animate={searchInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="bg-[#0e2236] rounded p-2 flex flex-col md:flex-row mb-16"
          >
            <div className="flex-1 border-b md:border-b-0 md:border-r border-gray-700 p-3">
              <p className="text-[#FFC516] text-xs mb-1">Find Open Jobs</p>
              <input
                type="text"
                placeholder="Search by job title/ref. code"
                className="w-full bg-transparent outline-none text-[#FFFFFF] placeholder-gray-500"
              />
            </div>
            <div className="flex-1 p-3">
              <p className="text-[#FFC516] text-xs mb-1">Location</p>
              <input
                type="text"
                placeholder="Office, data center, or remote locations"
                className="w-full bg-transparent outline-none text-[#FFFFFF] placeholder-gray-500"
              />
            </div>
            <div className="flex items-center justify-center p-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="bg-[#FFB800] text-black h-10 w-10 rounded-full flex items-center justify-center"
              >
                <FaSearch size={16} />
              </motion.button>
            </div>
          </motion.div>

          {/* Job Listings */}
          <motion.div
            ref={jobsRef}
            initial="hidden"
            animate={jobsInView ? "visible" : "hidden"}
            variants={staggerContainer}
          >
            <motion.div variants={fadeIn} className="flex items-center mb-2">
              <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5 mr-2" />
              <p className="text-xs uppercase tracking-wider text-gray-400">JOB LISTINGS</p>
            </motion.div>
            <motion.h2 variants={fadeIn} className="text-2xl font-medium mb-8">
              Current Opportunities
            </motion.h2>

            {/* <motion.div variants={staggerContainer} className="space-y-6">
              {jobs.map((job, index) => (
                <motion.div
                  key={index}
                  variants={slideUp}
                  whileHover={{
                    y: -5,
                    transition: { type: "spring", stiffness: 300 },
                  }}
                >
                  <JobListing
                    title={job.title}
                    description={job.description}
                    isOnSite={job.isOnSite}
                    isFullTime={job.isFullTime}
                  />
                </motion.div>
              ))}
            </motion.div> */}

            <div className="text-center text-[#FFC516] ">
              No job openings for now!
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <WhyWorkWithUs />
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <OurTeam />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default CareersPage
