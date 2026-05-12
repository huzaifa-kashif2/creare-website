"use client";

import Header from "@/components/header";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import Contact from "./contact-form";

const ContactPage = () => {
  // Refs for scroll animations
  const heroRef = useRef(null);
  const locationsRef = useRef(null);

  // Check if elements are in view
  const heroInView = useInView(heroRef, { once: false, amount: 0.3 });
  const locationsInView = useInView(locationsRef, { once: false, amount: 0.3 });

  // Parallax effect for hero image
  const { scrollY } = useScroll();
  const heroImageY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.6]);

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
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const imageReveal = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="overflow-hidden">
      <Header />
      <motion.section className="relative w-full h-[400px] md:h-[700px]">
        {/* Background Image with Parallax */}
        <motion.div className="absolute inset-0">
          <img
            src="/assets/contactus.jpg"
            alt="Business professionals in office"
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
            Contact Us
          </motion.h1>
          {/* <motion.p
                   variants={fadeIn}
                   style={{background:"#FFFFFF1A"}}
                   className="text-white text-sm md:text-xl font-medium  flex items-center gap-1 p-2 md:p-3 rounded-sm"
                 >
                  <span>Home </span> <MdKeyboardArrowRight className="md:text-[24px] text-[16px]"/>
              <span>Contact</span>
                 </motion.p> */}
        </motion.div>
      </motion.section>

      <Contact />

      <motion.div
        ref={locationsRef}
        initial="hidden"
        animate={locationsInView ? "visible" : "hidden"}
        variants={staggerContainer}
        className="flex flex-col md:flex-row gap-16 bg-[#041424] sidePadding py-16"
      >
        {/* Image Container */}
        <motion.div
          variants={imageReveal}
          className="w-full md:w-1/2 h-[500px] relative"
        >
          <img
            src="/assets/location.jpg"
            alt="First Image"
            className="object-cover rounded"
          />
        </motion.div>

        {/* Image Container */}
        <motion.div
          variants={imageReveal}
          className="w-full md:w-1/2 h-[500px] relative"
        >
          <img
            src="/assets/officebuilding.jpg"
            alt="Second Image"
            className="object-cover rounded"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="absolute bottom-4 left-4 bg-white text-black p-3 rounded-lg shadow-lg"
          >
            <div className="flex items-start">
              <motion.div
                animate={{
                  y: [0, -3, 0],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Number.POSITIVE_INFINITY,
                  repeatType: "reverse",
                }}
                className="mr-2 mt-1 text-[#041424]"
              >
                <FaMapMarkerAlt size={14} />
              </motion.div>
              <div>
                <p className="font-medium text-sm">Create Office</p>
                <p className="text-xs text-gray-600">
                  Daftarkhwan, Lahore, PK.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ContactPage;
