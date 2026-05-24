"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCircle } from "react-icons/fa";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { IoTimeOutline } from "react-icons/io5";
import { PiUserCircleLight } from "react-icons/pi";
import { BlogCard } from "@/components/blog-section";

interface BlogPost {
  image: string;
  date: string;
  title: string;
  excerpt: string;
  slug: string;
  category: string;
  description: string;
  description2: string;
}

export default function BlogSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const headerRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const postsRef = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, amount: 0.2 });
  const filtersInView = useInView(filtersRef, { once: true, amount: 0.2 });
  const postsInView = useInView(postsRef, { once: true, amount: 0.05 });

  const blogPosts: BlogPost[] = [
    {
      image: "/assets/blog-featured.jpg",
      date: "23 May 2026",
      title: "Altibbi Almost Died 3 Times: The Journey to Becoming MENA's Largest Digital Health Platform",
      excerpt: "The incredible evolution of how a digital health startup faced collapse multiple times before scaling across the Middle East and North Africa.",
      slug: "altibbi-journey-mena-digital-health",
      category: "case-study",
      description: "This comprehensive case study breaks down the historical evolution of Altibbi. It details how the founders managed to successfully cross operational chasms, secure vital investment backing, and adapt under regional pressures to transform from a struggling digital portal into the largest health platform in the Middle East and North Africa.",
      description2: "Operating in the MENA landscape presented severe challenges including fragmented regional regulations and varying infrastructural constraints. By remaining resilient through three near-extinction points, the executive team restructured their core scaling model to transition from an informational digital health encyclopedia into an integrated, end-to-end healthcare platform serving millions."
    },
    {
      image: "/assets/log-main.jpg",
      date: "23 May 2026",
      title: "Mistake Analysis: Why Chasing Features Instead of Focus Almost Shuts Down Growth",
      excerpt: "Amassing 250,000 daily users means nothing without a clear monetization structure. Discover why growth without a business model fails.",
      slug: "growth-without-revenue-business-model-mistakes",
      category: "case-study",
      description: "An in-depth analysis analyzing a critical phase in Altibbi's growth cycle: amassing a large audience of a quarter-million daily active users without an established revenue configuration. We explore the dangerous pitfalls of building features over strategic focus and how to fix a broken business model before cash reserves deplete.",
      description2: "Chasing endless features created severe engineering overhead and blurred the company's identity in the market. The operational reality proved that traffic alone does not guarantee a sustainable enterprise; without aligning product development directly to an explicit monetization loop, the platform incurred massive hosting liabilities that nearly forced total liquidation."
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "23 May 2026",
      title: "What Actually Worked: Designing Systems for Trust, Telehealth, and Anonymity",
      excerpt: "How tailoring content built deep market trust and introducing seamless anonymous telehealth monetization drove rapid regional adoption.",
      slug: "telehealth-anonymity-content-strategy-conversion",
      category: "case-study",
      description: "A breakdown of the strategic turnarounds that saved Altibbi. Learn how the company established a content matrix to build foundational trust, introduced premium telehealth monetization, and engineered deep privacy and user anonymity frameworks to overcome local cultural barriers and skyrocket conversion rates.",
      description2: "Rather than attempting to aggressively force a shift in consumer behavior, the team optimized system defaults around total client privacy. Providing authenticated, anonymous access points unlocked a wave of adoption from users who previously avoided virtual consultations due to social stigma, transforming telehealth into a reliable, recurring engine of corporate profit."
    },
    {
      image: "/assets/log-main.jpg",
      date: "23 May 2026",
      title: "The Strategic Advantage of Sequencing: Focus, Trust, and Scale",
      excerpt: "Most startups fail because they try to skip foundational steps. Learn why mapping your progression via structural sequencing matters.",
      slug: "startup-sequencing-focus-trust-scale",
      category: "case-study",
      description: "Examining the architectural frameworks that drive modern business scaling. This article unpacks the core mechanics of systematic progression—moving cleanly from hyper-focus to market trust, and finally to regional scale—highlighting why skipping critical strategic foundations causes failure in modern setups.",
      description2: "Rushing immediately toward market expansion without verifying foundational user trust introduces fatal structural friction. True strategic scaling requires an uncompromised commitment to sequencing: first executing extreme hyper-focus on a single problem, using that proof-of-concept to build trusted consumer loops, and then deploying growth capital into scalable adjacent channels."
    },
  ];

  const categories = ["all", ...Array.from(new Set(blogPosts.map((post) => post.category)))];
  const filteredPosts = activeFilter === "all" ? blogPosts : blogPosts.filter((post) => post.category === activeFilter);

  return (
    /* FIX 1: Cleaned section parameters back to natural standard padding spacing models */
    <section className="bg-[#041424] text-white pt-16 pb-24 sidePadding">
      <div className="max-w-7xl mx-auto">

        {/* Animated Title Header Platform */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6"
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
              <span className="text-sm font-medium tracking-wider text-[#9A9FA0]">BLOGS & ARTICLES</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-medium text-white max-w-2xl leading-tight">
              Insights & Updates from the Creare Team
            </h2>
          </div>
          <div className="flex shrink-0">
            <Link
              href="/insights-blogs"
              className="text-[#FFC516] hover:text-yellow-400 transition-colors duration-200 underline underline-offset-4 decoration-1 font-medium"
            >
              See All Articles
            </Link>
          </div>
        </motion.div>

        {/* Filter Navigation Array */}
        <motion.div
          className="flex flex-wrap gap-3 mb-12"
          ref={filtersRef}
          initial={{ opacity: 0, y: 20 }}
          animate={filtersInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {categories.map((category, index) => {
            const isSelected = activeFilter === category;
            return (
              <motion.button
                key={`filter-${category}`}
                onClick={() => setActiveFilter(category)}
                style={{
                  background: isSelected
                    ? "#FFC516"
                    : "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%)",
                  boxShadow: isSelected
                    ? "0px 4px 20px rgba(255, 197, 22, 0.15)"
                    : "0px -2px 10px 0px rgba(233, 223, 255, 0.15), 0px -2px 40px 0px rgba(187, 155, 255, 0.05)",
                }}
                className={`px-5 py-2.5 rounded-md text-sm font-medium border transition-all duration-200 capitalize ${isSelected
                  ? "text-[#041424] border-[#FFC516]"
                  : "text-white border-white/5 hover:border-white/20"
                  }`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.05 * index }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {category.replace("-", " ")}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Dynamic Card Display Grid */}
        {/* FIX 2: Replaced high arbitrary row gaps with standard clean gap definitions */}
        <motion.div
          ref={postsRef}
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <motion.div
                key={`post-${post.slug}`}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={postsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
                exit={{ opacity: 0, scale: 0.92, y: 20 }}
                transition={{
                  opacity: { duration: 0.4 },
                  layout: { type: "spring", stiffness: 260, damping: 30 },
                  scale: { duration: 0.4 },
                  y: { duration: 0.3 }
                }}
                className="flex flex-col h-full"
              >
                <BlogCard
                  image={post.image}
                  date={post.date}
                  title={post.title}
                  author="By Creare’s Team"
                  slug={`/${index}`}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search Matrix State Block */}
        <AnimatePresence>
          {filteredPosts.length === 0 && (
            <motion.div
              className="text-center py-24 border border-dashed border-white/10 rounded-xl bg-white/[0.01]"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-lg text-gray-400 font-medium">
                No posts found in this category.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}