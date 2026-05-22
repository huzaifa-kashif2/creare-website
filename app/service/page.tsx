"use client"

import React, { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/header'
import WhyChooseUs from '@/components/why-choose-us'
import CTABanner from '@/components/cta-banner'
import ServiceCard from '@/components/service-section'
import ExpertiseSection from '@/components/expertise-section'
import { FaCircle } from 'react-icons/fa'
import { MdKeyboardArrowRight } from 'react-icons/md'
import { motion, useScroll, useTransform, Variants } from "framer-motion"

interface ServiceItem {
  icon: string
  title: string
  description: string
}

export default function ServicePage() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Hook for smooth parallax tracking across the hero container window
  const { scrollY } = useScroll()
  const yParallax = useTransform(scrollY, [0, 700], [0, 220])

  // Explicitly typing variants handles the cubic-bezier array array-to-tuple inference mismatch
  const fadeIn: Variants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: [0.25, 1, 0.5, 1]
      }
    }
  }
  
  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }
  
  const slideUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring", 
        stiffness: 100, 
        damping: 16 
      }
    }
  }

  const services: ServiceItem[] = [
    {
      icon: "/strategy.svg",
      title: "Strategy & Business Consulting",
      description: "We create data-driven strategies that drive growth, improve decision-making, and sharpen your competitive edge."
    },
    {
      icon: "/digital.svg",
      title: "Digital Transformation Consulting",
      description: "From automation to customer experience, we help you adopt the right digital tools for scalable impact."
    },
    {
      icon: "/ecommerce.svg",
      title: "E-Commerce Strategy & Optimization",
      description: "Boost your online growth with optimized platforms, improved UX, and high-performing funnels."
    },
    {
      icon: "/operation.svg",
      title: "Operational Excellence",
      description: "Redesign processes for greater productivity, reduced costs, and agile performance."
    },
    {
      icon: "/startup.svg",
      title: "Startup Incubation & Support",
      description: "We turn bold ideas into fundable businesses through structured planning and mentorship."
    },
    {
      icon: "/healthtransform.svg",
      title: "Healthcare Transformation",
      description: "We enhance healthcare delivery by integrating smart systems and compliance strategies."
    }
  ]

  return (
    <div ref={containerRef} className="overflow-hidden bg-[#041424]">
      <Header />
      
      {/* Hero Window Area */}
      <motion.section className="relative w-full h-[450px] md:h-[650px] bg-[#020b14] overflow-hidden">
        
        {/* Parallax Image Layer Container */}
        <motion.div 
          className="absolute inset-0 w-full h-[120%]" 
          style={{ y: yParallax }}
        >
          <Image
            src="/assets/service.jpg"
            alt="Business professionals in office"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center pointer-events-none select-none"
          />
          
          {/* Multi-layered Vignette Overlay */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            style={{
              background: `linear-gradient(270deg, rgba(4, 20, 36, 0.25) 0.78%, rgba(4, 20, 36, 0.75) 100%),
                           linear-gradient(180deg, rgba(4, 20, 36, 0.5) 0%, rgba(4, 20, 36, 0.9) 100%)`,
            }}
          />
        </motion.div>
      
        {/* Hero Copy & Navigation Elements */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="absolute inset-0 flex flex-col justify-center items-center text-center px-6 z-10"
        >
          <motion.h1
            variants={fadeIn}
            className="text-4xl md:text-6xl lg:text-7xl font-medium text-white mb-6 tracking-tight max-w-4xl"
          >
            Our Services
          </motion.h1>

          {/* Connected Page Breadcrumbs */}
          <motion.div
            variants={fadeIn}
            className="backdrop-blur-md bg-white/[0.06] border border-white/10 px-4 py-2 rounded-full text-white/90 text-xs md:text-sm font-medium flex items-center gap-1.5 shadow-lg shadow-black/10 select-none"
          >
            <span className="text-white/60 hover:text-white transition-colors duration-200 cursor-pointer">
              Home
            </span> 
            <MdKeyboardArrowRight className="text-white/40 text-lg" />
            <span className="text-[#FFC516]">Services</span>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Main Core Document Layout Stream */}
      <div className="relative z-20 bg-[#041424]">
        
        <ExpertiseSection disable={true} />
        
        {/* Core Services Section Container */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="text-white sidePadding py-16 md:py-24"
        >
          <div className="max-w-7xl mx-auto">
            <motion.div 
              variants={fadeIn}
              className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6"
            >
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 1, 0.7]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity, // Fixed: numeric constant fallback used safely instead of string literal
                      repeatType: "reverse"
                    }}
                  >
                    <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
                  </motion.div>
                  <span className="text-sm font-medium tracking-wider text-[#9A9FA0]">
                    OUR SERVICES
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-medium max-w-2xl leading-tight">
                  Driving 500M+ impact in MENA & beyond
                </h2>
              </div>
            </motion.div>

            {/* Grid Layout Cards */}
            <motion.div 
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
            >
              {services.map((service, i) => (
                <motion.div
                  key={`service-card-${i}`}
                  variants={slideUp}
                  whileHover={{ 
                    y: -8,
                    transition: { type: "spring", stiffness: 300, damping: 20 }
                  }}
                  className="h-full"
                >
                  <ServiceCard
                    icon={service.icon}
                    title={service.title}
                    description={service.description}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>
      
        {/* Supplemental Informational Display Layers */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <WhyChooseUs />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <CTABanner />
        </motion.div>

      </div>
    </div>
  )
}