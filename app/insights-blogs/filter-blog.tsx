"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { FaCircle } from "react-icons/fa"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { BlogCard } from "@/components/blog-section"

interface BlogPostProps {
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
  const headerRef = useRef(null)
  const filtersRef = useRef(null)
  const postsRef = useRef(null)

  // Check if elements are in view
  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const filtersInView = useInView(filtersRef, { once: true, amount: 0.3 })
  const postsInView = useInView(postsRef, { once: true, amount: 0.1 })

  const blogPosts = [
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
      date: "1 April 2024",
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

  // Get unique categories for filter buttons
  const categories = ["all", ...Array.from(new Set(blogPosts.map((post) => post.category)))]

  // Filter posts based on active filter
  const filteredPosts = activeFilter === "all" ? blogPosts : blogPosts.filter((post) => post.category === activeFilter)

  return (
    <section style={{ paddingTop: "0px", paddingBottom: "70px" }} className="bg-[#041424] text-white sidePadding">
      <div className="container mx-auto px-4">
        <motion.div
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-10"
          ref={headerRef}
          initial={{ opacity: 0, y: 50 }}
          animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <motion.div
              className="flex items-center space-x-2 mb-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
              <span className="text-sm tracking-wider text-[#9A9FA0]">BLOGS & ARTICLES</span>
            </motion.div>
            <motion.h2
              className="text-3xl md:text-4xl font-medium text-[#FFFFFF]"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
            Insights & Updates from the Creare Team
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <Link href="/blog" style={{ marginTop: "1.5rem" }} className="text-[#FFC516] mt-4 md:mt-0 underline">
              See All Articles
            </Link>
          </motion.div>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          className="flex flex-wrap gap-4 mb-10"
          ref={filtersRef}
          initial={{ opacity: 0, y: 50 }}
          animate={filtersInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setActiveFilter(category)}
              style={{
                background:
                  activeFilter === category
                    ? "#FFC516"
                    : "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%)",
                boxShadow: "0px -2px 10px 0px #E9DFFF4D, 0px -2px 40px 0px #BB9BFF26",
              }}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeFilter === category ? "text-[#243241]" : "bg-[#041424] text-[#FFFFFF]"
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 * index }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px -2px 15px 0px #E9DFFF6D, 0px -2px 50px 0px #BB9BFF46",
              }}
              whileTap={{ scale: 0.95 }}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            ref={postsRef}
            initial={{ opacity: 0, y: 50 }}
            animate={postsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16"
          >
            <AnimatePresence>
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 50 }}
                  className="mb-10"
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.5,
                      delay: 0.1 * (index % 3), // Stagger effect by column
                    },
                  }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  layout
                >
                  <BlogCard
                    image={post.image}
                    date={post.date}
                    title={post.title}
                    author="Creare Team"
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {filteredPosts.length === 0 && (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.p
                className="text-xl text-gray-400"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                No posts found in this category.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
