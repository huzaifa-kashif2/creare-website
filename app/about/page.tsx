"use client"

import AboutSection from "@/components/about-section"
import GlobalMap from "@/components/global-map"
import Header from "@/components/header"
import OurTeam from "@/components/our-team"
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { FaCircle } from "react-icons/fa"
import OurMission from "./out-misssion"
import { MdKeyboardArrowRight } from "react-icons/md";


const AboutPage = () => {
  // Refs for scroll animations
  const heroRef = useRef(null)
  const journeyRef = useRef(null)
  const missionRef = useRef(null)

  // Check if elements are in view
  const heroInView = useInView(heroRef, { once: false, amount: 0.3 })
  const journeyInView = useInView(journeyRef, { once: false, amount: 0.3 })
  const missionInView = useInView(missionRef, { once: false, amount: 0.3 })

  // Parallax effect for hero image
  const { scrollY } = useScroll()
  const heroImageY = useTransform(scrollY, [0, 500], [0, 150])
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.6])

  // Animation variants
  const fadeIn  = {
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
        delayChildren: 0.3,
      },
    },
  }

  const slideUp = {
    hidden: { opacity: 0, y: 50 },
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

  return (
    <div className="overflow-hidden">
      <Header />
   <motion.section className="relative w-full h-[400px] md:h-[700px]">
  {/* Background Image with Parallax */}
  <motion.div className="absolute inset-0">
    <img
      src="/assets/aboutfrontImg.jpg"
      alt="Business professionals in office"
      className="object-cover"
      sizes="100vw"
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
      About Us
    </motion.h1>
    {/* <motion.p
      variants={fadeIn}
      style={{background:"#FFFFFF1A"}}
      className="text-white text-sm md:text-xl font-medium  flex items-center gap-1 p-2 md:p-3 rounded-sm"
    >
     <span>Home </span> <MdKeyboardArrowRight className="md:text-[24px] text-[16px]"/>
 <span>About</span>
    </motion.p> */}
  </motion.div>
</motion.section>


      <AboutSection/>

      <motion.section
        ref={journeyRef}
        style={{ paddingTop: "0px", paddingBottom: "0px" }}
        className="bg-[#041424] text-white sidePadding py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Text Content */}
          <div className="flex flex-col justify-between">
            <div className="flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: false, amount: 0.5 }}
                className="flex items-center space-x-2 mb-4"
              >
                <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
                <span style={{fontSize:"16px"}} className="text-sm tracking-wider text-[#9A9FA0]">Our Journey</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: false, amount: 0.5 }}
                className="text-3xl md:text-4xl font-medium mb-6 text-[#FFFFFF]"
              >
                Who We Are?
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false, amount: 0.5 }}
                className="text-[#FFFFFF] font-normal text-sm md:text-base mb-4"
              >
                Creare exists to help businesses adapt, grow, and lead. Our consultants bring deep expertise, execution focus, and sector knowledge to every engagement—fueling transformation through strategy, innovation, and clarity.
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: false, amount: 0.5 }}
                className="text-[#FFFFFF] font-normal text-sm md:text-base"
              >
                We serve companies across diverse industries, tailoring solutions that reflect each client’s unique goals and market realities.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: false, amount: 0.5 }}
              className="mt-8"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/about"
                  className="bg-[#FFC516] hover:bg-yellow-500 text-[#09141E] font-medium rounded-[4px] py-2 px-6 inline-block transition-all duration-300"
                >
                  Learn more about us
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            className="relative h-[300px] md:h-[400px] lg:h-[550px] rounded-md overflow-hidden"
          >
            <img
              src="/assets/aboutPagePic.jpg"
              alt="Business consultants meeting"
              className="object-cover"
            />
          </motion.div>
        </div>
      </motion.section>

<OurMission/>

<GlobalMap/>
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

export default AboutPage
