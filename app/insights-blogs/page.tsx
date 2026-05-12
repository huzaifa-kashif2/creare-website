"use client";

import Header from "@/components/header";
import { motion } from "framer-motion";
import Image from "next/image";
import FeaturedPost from "./featured-post";
import BlogSection from "./filter-blog";
import { MdKeyboardArrowRight } from "react-icons/md";

const BlogPage = () => {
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

  return (
    <div className="overflow-hidden">
      <Header />
      <motion.section className="relative w-full h-[400px] md:h-[700px]">
        {/* Background Image with Parallax */}
        <motion.div className="absolute inset-0">
          <img
            src="/assets/insight-blog.jpg"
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
            Insights & Blogs
          </motion.h1>
          {/* <motion.p
               variants={fadeIn}
               style={{background:"#FFFFFF1A"}}
               className="text-white text-sm md:text-xl font-medium  flex items-center gap-1 p-2 md:p-3 rounded-sm"
             >
              <span>Home </span> <MdKeyboardArrowRight className="md:text-[24px] text-[16px]"/>
          <span>Blogs</span>
             </motion.p> */}
        </motion.div>
      </motion.section>

      <FeaturedPost />

      <BlogSection />
    </div>
  );
};

export default BlogPage;
