"use client"

import ConsultationForm from "@/components/consultationForm"
import GlobalMap from "@/components/global-map"
import Header from "@/components/header"
import ServiceCard from "@/components/service-section"
import WhyChooseUs from "@/components/why-choose-us"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { FaArrowRightLong } from "react-icons/fa6"

import { TestimonialsSection } from "@/components/v2/testimonials-section"
import { AnimatePresence, motion, useInView, useScroll, useSpring, useTransform } from "framer-motion"
import Head from "next/head"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function Home() {
  const services = [
    {
      icon: "/strategy.svg",
      title: "Strategy & Business Consulting",
      description:
        "We create data-driven strategies that drive growth, improve decision-making, and sharpen your competitive edge.",
      href:"/solutions/digital-transformation"
    },
    {
      icon: "/digital.svg",
      title: "Digital Transformation Consulting",
      description:
        "From automation to customer experience, we help you adopt the right digital tools for scalable impact.",
      href:"/solutions/automation"
    },
    {
      icon: "/ecommerce.svg",
      title: "E-Commerce Strategy & Optimization",
      description: "Boost your online growth with optimized platforms, improved UX, and high-performing funnels.",
      href:"/solutions/analytics"
    },
    {
      icon: "/operation.svg",
      title: "Operational Excellence",
      description: "Redesign processes for greater productivity, reduced costs, and agile performance.",
      href:"/solutions/performance"
    },
    {
      icon: "/startup.svg",
      title: "Startup Incubation & Support",
      description: "We turn bold ideas into fundable businesses through structured planning and mentorship.",
      href:"/solutions/startup"
    },
    {
      icon: "/healthtransform.svg",
      title: "Healthcare Transformation",
      description: "We enhance healthcare delivery by integrating smart systems and compliance strategies.",
      href:"/solutions/healthcare"
    },
  ]

  const cards = [
    {
      title: "50M+",
      description: "Business Impact Generated",
    },
    {
      title: "04+",
      description: "Countries and Counting",
    },
    {
      title: "30+",
      description: "Years Experience",
    },
  ]

  const expertise = [
    {
      icon: "/health.svg",
      title: "Healthcare",
      href:"/industries/healthcare"
    },
    {
      icon: "/technology.svg",
      title: "Technology & Startups",
      href:"/industries/finance"
    },
    {
      icon: "/agritech.svg",
      title: "Agri-tech & Tourism",
      href:"/industries/retail"
    },
    {
      icon: "/fashion.svg",
      title: "Fashion & Retails",
      href:"/industries/fashion"
    },
  ]
  // Parallax effect for video background
  const { scrollY } = useScroll()
  const router = useRouter()
  const videoScale = useTransform(scrollY, [0, 500], [1, 1.1])
  const videoOpacity = useTransform(scrollY, [0, 300], [1, 0.6])

  // Refs for scroll animations
  const heroRef = useRef(null)
  const statsRef = useRef(null)
  const servicesRef = useRef(null)

  // Check if elements are in view
  const heroInView = useInView(heroRef, { once: false, amount: 0.3 })
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 })
  const servicesInView = useInView(servicesRef, { once: true, amount: 0.2 })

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

  // Spring animation for stats
  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 }
  const statsSpring = useSpring(0, springConfig)

  // Update stats animation when in view
  useEffect(() => {
    if (statsInView) {
      statsSpring.set(1)
    }
  }, [statsInView, statsSpring])

  const videoRef = useRef(null)

  useEffect(() => {
    const video: any = videoRef.current
    if (!video) return

    const handleEnded = () => {
      video.currentTime = 0
      video.play().catch((error: any) => {
        // Handle potential play() errors, especially with muted autoplay
        console.error("Error playing video:", error)
      })
    }

    video.addEventListener("ended", handleEnded)

    return () => {
      video.removeEventListener("ended", handleEnded)
    }
  }, [])

  return (
    <div className="bg-[#041424] overflow-hidden">
      <Head>
        <link rel="preload" href="/video/video.mp4" as="video" />
      </Head>
      <main className=" bg-[#041424] relative overflow-hidden">
        <Header />
        {/* Flowing lines background */}
        <motion.div
          className="absolute inset-0 opacity-30"
          initial={{
            backgroundPosition: "bottom right",
            y: "100%",
          }}
          animate={{
            backgroundPosition: "top right",
            y: 0,
          }}
          transition={{
            duration: 1.5,
            ease: "easeOut",
            delay: 0.2,
          }}
          style={{
            backgroundImage: "url('/assets/flowing-lines-removebg-preview.jpg')",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 pt-40 md:py-60">
          <div className="">
            <h1 className="text-5xl md:text-6xl  font-bold gradient-text mb-6 leading-tight">From Insight to Impact</h1>

            <p className="text-lg text-gray-300 mb-8 max-w-2xl leading-relaxed">
              We didn’t inherit legacy systems or polished boardrooms, we earned our stripes building from scratch, just
              like you. Born in the chaos of economic uncertainty, we’re built for agility, not red tape. We don’t just
              advise from the sidelines, we embed ourselves in your mission.
            </p>

            <button className="bg-[#FFC516] flex items-center gap-2  text-[#09141E] font-medium rounded-[4px] px-8 py-3 text-lg">
              Explore Our Services <FaArrowRightLong />
            </button>
          </div>
        </div>
      </main>

      <WhyChooseUs />

      <section className="py-20 bg-[#041424] sidePadding">
        <div className="">
          <div className="grid md:grid-cols-3 gap-8">
            {cards.map((service, index) => (
              <div
                key={index}
                style={{
                  boxShadow: `
            0px 0.5px 0px 0px #FFFFFF80 inset,
            0px -2px 40px 0px #BB9BFF26,
            0px -2px 10px 0px #E9DFFF4D
          `,
                }}
                className="bg-[#041424] border p-10 rounded-[10px] flex justify-center items-center flex-col transition-colors"
              >
                <h3 className="text-[#FFFFFF] text-center text-4xl font-semibold  leading-tight">{service.title}</h3>
                <h3 className="text-[#FFFFFF] text-center text-lg font-medium leading-tight">{service.description}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <ConsultationForm />
        </motion.div>
      </AnimatePresence> */}

      {/* <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <GlobalMap />
        </motion.div>
      </AnimatePresence> */}

      <GlobalMap />

      <section className="py-20 bg-[#041424] sidePadding">
        <div className="">
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-3">
              <motion.div></motion.div>
              <span className="text-sm tracking-wider text-[#9A9FA0]">OUR INDUSTRIES</span>
              <Image src="/line.svg" alt="line" width={100} height={10} className="object-contain" />
            </div>
            <h2 className="text-3xl md:text-4xl text-[#FFFFFF] font-medium"> Areas of Expertise</h2>
            <div className="text-[#FFFFFF]  mt-2">
              Whether for small or large-scale projects, we are committed to delivering cutting-edge results,
              contributing to a more sustainable and innovative energy future.
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {expertise.map((service, index) => (
              <div
                key={index}
                onClick={() => router.push(service.href) }
                style={{
                  boxShadow: `
      0px 0.5px 0px 0px #FFFFFF80 inset,
      0px -2px 40px 0px #BB9BFF26,
      0px -2px 10px 0px #E9DFFF4D
    `,
                }}
                className="bg-[#041424] cursor-pointer border p-6 rounded-[10px] flex justify-center items-center flex-col transition-colors"
              >
                <div className="mb-6">
                  <Image
                    src={service.icon || "/placeholder.svg"}
                    alt={service.title}
                    width={48}
                    height={48}
                    className="w-12 h-12"
                  />
                </div>

                <h3 className="text-[#FFFFFF] text-center text-lg font-medium mb-4 leading-tight">{service.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/*     
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <AreasOfExpertise />
        </motion.div>
      </AnimatePresence> */}
      {/* <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <AboutSection />
        </motion.div>
      </AnimatePresence> */}
      <AnimatePresence>
        <motion.section className="bg-[#041424] text-white sidePadding">
          <motion.div className="flex flex-col md:flex-row md:items-center md:justify-between ">
            <div className="mb-8">
              <div className="flex items-center space-x-2 mb-3">
                <span className="text-sm tracking-wider text-[#9A9FA0]">OUR SERVICES</span>
                <Image src="/line.svg" alt="line" width={100} height={10} className="object-contain" />
              </div>
              <h2 className="text-3xl md:text-4xl text-[#FFFFFF] font-medium">Driving 500M+ impact in MENA & beyond</h2>
            </div>
            <motion.div>
              <Link
                href="/solutions/digital-transformation"
                style={{ marginTop: "1.5rem" }}
                className="text-[#FFC516] underline mt-4 md:mt-0 hover:underline"
              >
                Our Solutions
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            // variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={slideUp}
                onClick={() => router.push(service.href)}
                whileHover={{
                  y: -10,
                  transition: { type: "spring", stiffness: 300 },
                }}
              >
                <ServiceCard icon={service.icon} title={service.title} description={service.description} />
              </motion.div>
            ))}
          </motion.div>
        </motion.section>
      </AnimatePresence>
      {/* <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <WhyChooseUs />
        </motion.div>
      </AnimatePresence> */}

      {/* <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <BlogSection />
        </motion.div>
      </AnimatePresence> */}
{/* 
      <div className="sidePadding">
        <TestimonialsSection />
      </div> */}

      <ConsultationForm />
    </div>
  )
}
