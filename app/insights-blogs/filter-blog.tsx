"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { FaCircle } from "react-icons/fa"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { BlogCard } from "@/components/blog-section"

interface BlogPost {
  image: string
  date: string
  title: string
  excerpt: string
  slug: string
  category: string
}

export default function BlogSection() {
  const [activeFilter, setActiveFilter] = useState("all")

  // Refs for scroll animations
  const headerRef = useRef<HTMLDivElement>(null)
  const filtersRef = useRef<HTMLDivElement>(null)
  const postsRef = useRef<HTMLDivElement>(null)

  // Check if elements are in view
  const headerInView = useInView(headerRef, { once: true, amount: 0.2 })
  const filtersInView = useInView(filtersRef, { once: true, amount: 0.2 })
  const postsInView = useInView(postsRef, { once: true, amount: 0.05 })

  const blogPosts: BlogPost[] = [
    {
      image: "/assets/blog-featured.jpg",
      date: "23 May 2026",
      title: "Altibbi Almost Died 3 Times: The Journey to Becoming MENA's Largest Digital Health Platform",
      excerpt: "The incredible evolution of how a digital health startup faced collapse multiple times before scaling across the Middle East and North Africa.",
      slug: "altibbi-journey-mena-digital-health",
      category: "case-study",
    },
    {
      image: "/assets/log-main.jpg",
      date: "23 May 2026",
      title: "Mistake Analysis: Why Chasing Features Instead of Focus Almost Shuts Down Growth",
      excerpt: "Amassing 250,000 daily users means nothing without a clear monetization structure. Discover why growth without a business model fails.",
      slug: "growth-without-revenue-business-model-mistakes",
      category: "case-study",
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "23 May 2026",
      title: "What Actually Worked: Designing Systems for Trust, Telehealth, and Anonymity",
      excerpt: "How tailoring content built deep market trust and introducing seamless anonymous telehealth monetization drove rapid regional adoption.",
      slug: "telehealth-anonymity-content-strategy-conversion",
      category: "case-study",
    },
    {
      image: "/assets/log-main.jpg",
      date: "23 May 2026",
      title: "The Strategic Advantage of Sequencing: Focus, Trust, and Scale",
      excerpt: "Most startups fail because they try to skip foundational steps. Learn why mapping your progression via structural sequencing matters.",
      slug: "startup-sequencing-focus-trust-scale",
      category: "case-study",
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "29 April 2024",
      title: "The Importance of Diversification in Investment Portfolios",
      excerpt: "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "diversification-investment-portfolios",
      category: "investing",
    },
    {
      image: "/assets/log-main.jpg",
      date: "29 April 2024",
      title: "The Impact of Inflation on Savings and Investments",
      excerpt: "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "inflation-impact-savings-investments",
      category: "economy",
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "29 April 2024",
      title: "Estate Planning Essentials: Protecting Your Legacy",
      excerpt: "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "estate-planning-essentials",
      category: "planning",
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "15 April 2024",
      title: "Understanding Market Volatility: A Guide for Investors",
      excerpt: "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "understanding-market-volatility",
      category: "investing",
    },
    {
      image: "/assets/log-main.jpg",
      date: "10 April 2024",
      title: "Retirement Planning: Early Steps for Long-Term Success",
      excerpt: "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "retirement-planning-30s",
      category: "planning",
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "5 April 2024",
      title: "The Future of Digital Banking: Trends to Watch",
      excerpt: "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "future-digital-banking",
      category: "technology",
    },
    {
      image: "/assets/log-main.jpg",
      date: "10 April 2024",
      title: "Tax-Efficient Investment Strategies for High-Income Earners",
      excerpt: "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "tax-efficient-investments",
      category: "investing",
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "25 March 2024",
      title: "Global Economic Outlook: Navigating Uncertainty",
      excerpt: "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "global-economic-outlook",
      category: "economy",
    },
    {
      image: "/assets/log-main.jpg",
      date: "20 March 2024",
      title: "Sustainable Investing: Balancing Profit and Purpose",
      excerpt: "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "sustainable-investing",
      category: "investing",
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "15 March 2024",
      title: "Cryptocurrency: Understanding the Risks and Rewards",
      excerpt: "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "cryptocurrency-risks-rewards",
      category: "technology",
    },
    {
      image: "/assets/log-main.jpg",
      date: "10 March 2024",
      title: "Estate Planning for Business Owners: Key Considerations",
      excerpt: "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "estate-planning-business-owners",
      category: "planning",
    },
    {
      image: "/assets/blog-featured.jpg",
      date: "5 March 2024",
      title: "The Psychology of Investing: Overcoming Emotional Biases",
      excerpt: "Venenatis aliquet odio orci viverra quisque ultricies nec. Mollis dolor diam vitae est varius magna.",
      slug: "psychology-investing",
      category: "investing",
    },
  ]

  // Extract explicit distinct categories
  const categories = ["all", ...Array.from(new Set(blogPosts.map((post) => post.category)))]

  // Perform operational grid filtering logic
  const filteredPosts = activeFilter === "all" ? blogPosts : blogPosts.filter((post) => post.category === activeFilter)

  return (
    // Increased paddingBottom to 180px to protect absolute card overlays from layout cropping
    <section style={{ paddingTop: "0px", paddingBottom: "180px" }} className="bg-[#041424] text-white sidePadding">
      <div className="container mx-auto px-4">
        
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
              href="/blog" 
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
            const isSelected = activeFilter === category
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
                className={`px-5 py-2.5 rounded-md text-sm font-medium border transition-all duration-200 capitalize ${
                  isSelected 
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
            )
          })}
        </motion.div>

        {/* Dynamic Card Display Grid */}
        <motion.div
          ref={postsRef}
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-40"
        >
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post) => (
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
                  slug={post.slug}
                  author="Creare Team"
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
  )
}