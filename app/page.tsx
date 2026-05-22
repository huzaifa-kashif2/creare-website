"use client";

import React, { useEffect, useRef } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useInView, useSpring } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";

import Header from "@/components/header";
import WhyChooseUs from "@/components/why-choose-us";
import GlobalMap from "@/components/global-map"
import ServiceCard from "@/components/service-section";
import ConsultationForm from "@/components/consultationForm";

interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  href: string;
}

interface StatCard {
  title: string;
  description: string;
}

interface ExpertiseItem {
  icon: string;
  title: string;
  href: string;
}

export default function Home() {
  const router = useRouter();

  const services: ServiceItem[] = [
    {
      icon: "/strategy.svg",
      title: "Strategy & Business Consulting",
      description: "We create data-driven strategies that drive growth, improve decision-making, and sharpen your competitive edge.",
      href: "/solutions/digital-transformation"
    },
    {
      icon: "/digital.svg",
      title: "Digital Transformation Consulting",
      description: "From automation to customer experience, we help you adopt the right digital tools for scalable impact.",
      href: "/solutions/automation"
    },
    {
      icon: "/ecommerce.svg",
      title: "E-Commerce Strategy & Optimization",
      description: "Boost your online growth with optimized platforms, improved UX, and high-performing funnels.",
      href: "/solutions/analytics"
    },
    {
      icon: "/operation.svg",
      title: "Operational Excellence",
      description: "Redesign processes for greater productivity, reduced costs, and agile performance.",
      href: "/solutions/performance"
    },
    {
      icon: "/startup.svg",
      title: "Startup Incubation & Support",
      description: "We turn bold ideas into fundable businesses through structured planning and mentorship.",
      href: "/solutions/startup"
    },
    {
      icon: "/healthtransform.svg",
      title: "Healthcare Transformation",
      description: "We enhance healthcare delivery by integrating smart systems and compliance strategies.",
      href: "/solutions/healthcare"
    },
  ];

  const cards: StatCard[] = [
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
  ];

  const expertise: ExpertiseItem[] = [
    {
      icon: "/health.svg",
      title: "Healthcare",
      href: "/industries/healthcare"
    },
    {
      icon: "/technology.svg",
      title: "Technology & Startups",
      href: "/industries/finance"
    },
    {
      icon: "/agritech.svg",
      title: "Agri-tech & Tourism",
      href: "/industries/retail"
    },
    {
      icon: "/fashion.svg",
      title: "Fashion & Retails",
      href: "/industries/fashion"
    },
  ];

  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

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
  };

  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  const statsSpring = useSpring(0, springConfig);

  useEffect(() => {
    if (statsInView) {
      statsSpring.set(1);
    }
  }, [statsInView, statsSpring]);

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => {
      video.currentTime = 0;
      video.play().catch((error: unknown) => {
        console.error("Error playing video:", error);
      });
    };

    video.addEventListener("ended", handleEnded);
    return () => {
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div className="bg-[#041424] overflow-hidden">
      <Head>
        <link rel="preload" href="/video/video.mp4" as="video" />
      </Head>
      
      <main className="bg-[#041424] relative overflow-hidden">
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
          <div>
            <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6 leading-tight">
              From Insight to Impact
            </h1>

            <p className="text-lg text-gray-300 mb-8 max-w-2xl leading-relaxed">
              We didn’t inherit legacy systems or polished boardrooms, we earned our stripes building from scratch, just
              like you. Born in the chaos of economic uncertainty, we’re built for agility, not red tape. We don’t just
              advify from the sidelines, we embed ourselves in your mission.
            </p>

            <button 
              onClick={() => router.push("/solutions/digital-transformation")}
              className="bg-[#FFC516] flex items-center gap-2 text-[#09141E] font-medium rounded-[4px] px-8 py-3 text-lg transition-transform active:scale-[0.98]"
            >
              Explore Our Services <FaArrowRightLong />
            </button>
          </div>
        </div>
      </main>

      <WhyChooseUs />

      {/* Stats Counter Display */}
      <section ref={statsRef} className="py-20 bg-[#041424] sidePadding">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {cards.map((stat, index) => (
              <div
                key={index}
                style={{
                  boxShadow: `
                    0px 0.5px 0px 0px #FFFFFF80 inset,
                    0px -2px 40px 0px #BB9BFF26,
                    0px -2px 10px 0px #E9DFFF4D
                  `,
                }}
                className="bg-[#041424] border border-gray-800 p-10 rounded-[10px] flex justify-center items-center flex-col text-center"
              >
                <h3 className="text-white text-4xl font-semibold mb-2 leading-tight">
                  {stat.title}
                </h3>
                <p className="text-gray-400 text-lg font-medium leading-tight">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GlobalMap />

      {/* Areas of Expertise */}
      <section className="py-20 bg-[#041424] sidePadding">
        <div className="container mx-auto">
          <div className="mb-12">
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-sm tracking-wider text-[#9A9FA0]">OUR INDUSTRIES</span>
              <Image src="/line.svg" alt="divider" width={100} height={10} className="object-contain" />
            </div>
            <h2 className="text-3xl md:text-4xl text-white font-medium mb-4">Areas of Expertise</h2>
            <p className="text-gray-400 max-w-3xl">
              Whether for small or large-scale projects, we are committed to delivering cutting-edge results,
              contributing to a more sustainable and innovative energy future.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {expertise.map((item, index) => (
              <div
                key={index}
                onClick={() => router.push(item.href)}
                style={{
                  boxShadow: `
                    0px 0.5px 0px 0px #FFFFFF80 inset,
                    0px -2px 40px 0px #BB9BFF26,
                    0px -2px 10px 0px #E9DFFF4D
                  `,
                }}
                className="bg-[#041424] cursor-pointer border border-gray-800 p-6 rounded-[10px] flex justify-center items-center flex-col transition-all hover:border-gray-700"
              >
                <div className="mb-6">
                  <Image
                    src={item.icon || "/placeholder.svg"}
                    alt={item.title}
                    width={48}
                    height={48}
                    className="w-12 h-12 object-contain"
                  />
                </div>
                <h3 className="text-white text-center text-lg font-medium leading-tight">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Portfolio Stream */}
      <AnimatePresence>
        <section className="py-20 bg-[#041424] text-white sidePadding">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-sm tracking-wider text-[#9A9FA0]">OUR SERVICES</span>
                  <Image src="/line.svg" alt="divider" width={100} height={10} className="object-contain" />
                </div>
                <h2 className="text-3xl md:text-4xl text-white font-medium">Driving 500M+ impact in MENA & beyond</h2>
              </div>
              <div className="mt-4 md:mt-0">
                <Link
                  href="/solutions/digital-transformation"
                  className="text-[#FFC516] underline hover:text-[#e5b113] transition-colors"
                >
                  Our Solutions
                </Link>
              </div>
            </div>

            <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, i) => (
                <motion.div
                  key={i}
                  variants={slideUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  onClick={() => router.push(service.href)}
                  whileHover={{
                    y: -10,
                    transition: { type: "spring", stiffness: 300 },
                  }}
                  className="cursor-pointer"
                >
                  <ServiceCard icon={service.icon} title={service.title} description={service.description} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </AnimatePresence>

      <ConsultationForm />
    </div>
  );
}