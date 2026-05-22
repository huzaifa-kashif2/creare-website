"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCircle } from "react-icons/fa";
import { motion, useInView } from "framer-motion";
import { IoTimeOutline } from "react-icons/io5";
import { PiUserCircleLight } from "react-icons/pi";

interface BlogPost {
  image: string;
  date: string;
  title: string;
  excerpt: string;
  slug: string;
  author: string;
}

export default function BlogSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.1 });

  const blogPosts: BlogPost[] = [
    {
      image: "/assets/blog-featured.jpg",
      date: "29 April 2024",
      title: "Estate Planning Essentials: Protecting Your Legacy",
      excerpt:
        "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "estate-planning-essentials",
      author: "By Creare’s Team",
    },
    {
      image: "/assets/log-main.jpg",
      date: "29 April 2024",
      title: "The Impact Of Inflation on Savings and Investments",
      excerpt:
        "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "inflation-impact-savings-investments",
      author: "By Creare’s Team",
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "29 April 2024",
      title: "Portfolio Diversification Strategy in Volatile Markets",
      excerpt:
        "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "diversification-investment-portfolios",
      author: "By Creare’s Team",
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "23 May 2026",
      title: "Altibbi Almost Died 3 Times: The Journey to Becoming MENA's Largest Digital Health Platform",
      excerpt: "The incredible evolution of how a digital health startup faced collapse multiple times before scaling across the Middle East and North Africa.",
      slug: "altibbi-journey-mena-digital-health",
      author: "By Creare’s Team",
    },
    {
      image: "/assets/log-main.jpg",
      date: "23 May 2026",
      title: "Mistake Analysis: Why Chasing Features Instead of Focus Almost Shuts Down Growth",
      excerpt: "Amassing 250,000 daily users means nothing without a clear monetization structure. Discover why growth without a business model fails.",
      slug: "growth-without-revenue-business-model-mistakes",
      author: "By Creare’s Team",
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "23 May 2026",
      title: "What Actually Worked: Designing Systems for Trust, Telehealth, and Anonymity",
      excerpt: "How tailoring content built deep market trust and introducing seamless anonymous telehealth monetization drove rapid regional adoption.",
      slug: "telehealth-anonymity-content-strategy-conversion",
      author: "By Creare’s Team",
    },
    {
      image: "/assets/log-main.jpg",
      date: "23 May 2026",
      title: "The Strategic Advantage of Sequencing: Focus, Trust, and Scale",
      excerpt: "Most startups fail because they try to skip foundational steps. Learn why mapping your progression via structural sequencing matters.",
      slug: "startup-sequencing-focus-trust-scale",
      author: "By Creare’s Team",
    },
  ];

  return (
    <section className="bg-[#041424] text-white pt-12 pb-20 sidePadding overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Animated Section Header Layout */}
        <motion.div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4"
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div>
            <motion.div
              className="flex items-center space-x-2 mb-3"
              initial={{ opacity: 0, x: -20 }}
              animate={headerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
              <span className="text-xs uppercase tracking-widest font-semibold text-[#9A9FA0]">
                Blogs &amp; Articles
              </span>
            </motion.div>
            
            <motion.h2
              className="text-3xl md:text-4xl font-medium text-white max-w-2xl leading-tight"
              initial={{ opacity: 0, x: -20 }}
              animate={headerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Insights &amp; Updates: Explore Creare's Blog
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.02 }}
          >
            <Link
              href="/insights-blogs"
              className="text-[#FFC516] hover:text-yellow-400 font-medium text-sm underline underline-offset-4 transition-colors"
            >
              See All Articles
            </Link>
          </motion.div>
        </motion.div>

        {/* Dynamic Card Grid Layout */}
        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-40 gap-x-8 lg:gap-x-12"
          initial={{ opacity: 0, y: 40 }}
          animate={gridInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {blogPosts.map((post) => (
            <BlogCard
              key={post.slug}
              image={post.image}
              date={post.date}
              title={post.title}
              author={post.author}
              slug={post.slug}
            />
          ))}
        </motion.div>
        
      </div>
    </section>
  );
}

interface BlogCardProps {
  image: string;
  date: string;
  author: string;
  title: string;
  slug: string;
}

export function BlogCard({ image, date, author, title, slug }: BlogCardProps) {
  return (
    <motion.div
      className="relative w-full flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Aspect Container Layer for Image Controls */}
      <div className="relative w-full h-48 sm:h-56 md:h-60 rounded-lg overflow-hidden border border-[#243241]">
        <Image
          src={image || "/placeholder.svg"}
          alt={`Cover image for article: ${title}`}
          fill
          sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out hover:scale-105"
          priority
        />
      </div>

      {/* Floating Card Content Wrapper Overlap UI Panel */}
      <div
        className="group absolute bottom-0 left-1/2 w-[90%] transform -translate-x-1/2 translate-y-3/4 bg-white p-5 md:p-6 rounded-md shadow-2xl transition-all duration-300 ease-in-out border border-gray-100 hover:bg-[#FFC516] hover:border-[#FFC516]"
      >
        <div className="flex flex-wrap items-center justify-between text-xs text-gray-500 group-hover:text-[#041424]/80 mb-3 gap-2">
          <div className="flex items-center space-x-1.5">
            <IoTimeOutline className="w-4 h-4 text-gray-400 group-hover:text-[#041424]" />
            <span className="font-medium">{date}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <PiUserCircleLight className="w-4 h-4 text-gray-400 group-hover:text-[#041424]" />
            <span className="font-medium">{author}</span>
          </div>
        </div>

        <h3 className="text-base font-semibold text-gray-900 group-hover:text-[#041424] mb-4 line-clamp-2 leading-snug min-h-[3rem]">
          {title}
        </h3>

        <Link href={`/blog/${slug}`} passHref legacyBehavior>
          <a className="inline-block text-xs font-bold tracking-wide uppercase text-[#FFC516] group-hover:text-[#041424] underline underline-offset-4 decoration-2 transition-colors">
            Read More
          </a>
        </Link>
      </div>
    </motion.div>
  );
}