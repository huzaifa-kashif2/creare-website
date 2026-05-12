"use client"

import Image from 'next/image'
import React, { useRef } from 'react'
import Header from '@/components/header'
import WhyChooseUs from '@/components/why-choose-us'
import CTABanner from '@/components/cta-banner'
import Link from 'next/link'
import ServiceCard from '@/components/service-section'
import { FaCircle } from 'react-icons/fa'
import AreasOfExpertise from '@/components/areas-of-expertise'
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion"
import Head from 'next/head'
import ExpertiseSection from '@/components/expertise-section'
import { MdKeyboardArrowRight } from 'react-icons/md'

const ServicePage = () => {
  // Refs for scroll animations
  const heroRef = useRef(null)
  const servicesRef = useRef(null)
  
  // Check if elements are in view
  const heroInView = useInView(heroRef, { once: false, amount: 0.3 })
  const servicesInView = useInView(servicesRef, { once: false, amount: 0.2 })
  
  // Parallax effect for hero image
  const { scrollY } = useScroll()
  const heroImageY = useTransform(scrollY, [0, 500], [0, 150])
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.6])
  
  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }
  
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }
  
  const slideUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring", 
        stiffness: 100, 
        damping: 15 
      }
    }
  }

  const services = [
    {
      icon: "/strategy.svg",
      title: "Strategy & Business Consulting",
      description:
        "We create data-driven strategies that drive growth, improve decision-making, and sharpen your competitive edge."
    },
    {
      icon: "/digital.svg",
      title: "Digital Transformation Consulting",
      description:
        "From automation to customer experience, we help you adopt the right digital tools for scalable impact.",
    },
    {
      icon: "/ecommerce.svg",
      title: "E-Commerce Strategy & Optimization",
      description:
        "Boost your online growth with optimized platforms, improved UX, and high-performing funnels.",
    },
    {
      icon: "/operation.svg",
      title: "Operational Excellence",
      description:
        "Redesign processes for greater productivity, reduced costs, and agile performance.",
    },
    {
      icon: "/startup.svg",
      title: "Startup Incubation & Support",
      description:
        "We turn bold ideas into fundable businesses through structured planning and mentorship.",
    },
    {
      icon: "/healthtransform.svg",
      title: "Healthcare Transformation",
      description:
        "We enhance healthcare delivery by integrating smart systems and compliance strategies.",
    },
  ]

  return (
    <div className="overflow-hidden">
      <Header />
      <motion.section className="relative w-full h-[400px] md:h-[700px]">
        {/* Background Image with Parallax */}
        <motion.div className="absolute inset-0">
          <img
            src="/assets/service.jpg"
            alt="Business professionals in office"
            // sizes="100vw"
          className="w-full h-full object-cover"
            loading="eager"
          />
          {/* Animated Dark Overlay */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
           style={{
  background: `linear-gradient(270deg, rgba(4, 20, 36, 0.3) 0.78%, rgba(4, 20, 36, 0.6) 100%),
               linear-gradient(180deg, rgba(4, 20, 36, 0.6) 0%, rgba(0, 0, 0, 0.3) 12.19%)`,
}}

          />
        </motion.div>
      
        {/* Centered Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="absolute inset-0 flex flex-col justify-center items-center text-center px-4"
        >
          <motion.h1
            variants={fadeIn}
            className="text-3xl md:text-6xl font-medium text-[#FFFFFF] mb-4"
          >
            Our Services
          </motion.h1>
          {/* <motion.p
            variants={fadeIn}
            style={{background:"#FFFFFF1A"}}
            className="text-white text-sm md:text-xl font-medium  flex items-center gap-1 p-2 md:p-3 rounded-sm"
          >
           <span>Home </span> <MdKeyboardArrowRight className="md:text-[24px] text-[16px]"/>
       <span>Services</span>
          </motion.p> */}
        </motion.div>
      </motion.section>

             <ExpertiseSection disable={true}/>



      
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        variants={staggerContainer}
        className="bg-[#041424] text-white sidePadding py-16"
      >
        <div>
          <motion.div 
            variants={fadeIn}
            className="flex flex-col md:flex-row md:items-center md:justify-between mb-10"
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
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
                </motion.div>
                <span className="text-sm tracking-wider text-[#9A9FA0]">
                  OUR SERVICES
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl text-[#FFFFFF] font-medium">
                Driving 500M+ impact in MENA & beyond
              </h2>
            </div>
         
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={slideUp}
                whileHover={{ 
                  y: -10,
                  transition: { type: "spring", stiffness: 300 }
                }}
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
   
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <WhyChooseUs />
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.8, 
            type: "spring",
            stiffness: 100
          }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <CTABanner />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default ServicePage
