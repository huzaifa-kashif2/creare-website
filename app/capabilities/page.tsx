"use client";

import { useRef, useEffect } from "react";
import Header from "@/components/header";
import Image from "next/image";
import Link from "next/link";
import ProvenApproach from "./proven-approach";
import OurProcess from "./our-process";
import TestimonialSection from "@/components/testimonial-section";
import BlogSection from "@/components/blog-section";
import CTABanner from "@/components/cta-banner";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from "framer-motion";
import Head from "next/head";
import { MdKeyboardArrowRight } from "react-icons/md";
import ConsultationForm from "@/components/consultationForm";

export default function HelpPage() {
  // Refs for scroll animations
  const heroRef = useRef(null);
  const contentRef = useRef(null);

  // Check if elements are in view
  const heroInView = useInView(heroRef, { once: false, amount: 0.3 });
  const contentInView = useInView(contentRef, { once: false, amount: 0.3 });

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

  return (
    <div className="overflow-hidden">
      <Header />
   <section style={{paddingBottom:"0px"}} className="bg-[#041424] mt-20 md:mt-0 md:py-20 sidePadding">
  <div className="">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Left Content */}
      <div className="space-y-6">
        <h2 className="text-4xl lg:text-5xl font-bold gradient-text">
          The Creare Way
        </h2>
        <p className="text-lg text-[#FFFFFF] leading-relaxed">
          We don't believe in one-size-fits-all strategies, because your
          business isn't built that way. At Creare, we embed ourselves in your
          world, creating assumptions, and co-create bold marketing grounded in
          insight, not gut feeling. We turn your brand story into a competitive
          advantage and your strategy into momentum. It's not about doing more,
          it's about doing what works.
        </p>
      </div>

      {/* Right Video */}
      <div
        style={{
          background:
            "linear-gradient(180deg, #041424 0%, rgba(4, 20, 36, 0.5) 25%, rgba(4, 20, 36, 0) 50%, rgba(4, 20, 36, 0.5) 75%, #041424 100%)",
        }}
        className="relative h-96 lg:h-[600px] flex items-center justify-center"
      >
        <video
          src="/video/gif.mp4" // replace with your video path
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover rounded-xl"
        />
      </div>
    </div>
  </div>
</section>


      <ProvenApproach />

      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <OurProcess />
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        <ConsultationForm/>
       </AnimatePresence>


    </div>
  );
}
