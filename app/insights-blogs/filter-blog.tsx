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
  description: string
  description2: string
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
    description2: "Chasing endless features created severe engineering overhead and blurred the company's identity in the market[cite: 9]. The operational reality proved that traffic alone does not guarantee a sustainable enterprise; without aligning product development directly to an explicit monetization loop [cite: 8], the platform incurred massive hosting liabilities that nearly forced total liquidation[cite: 10]."
  },
  {
    image: "/assets/blog-featured.jpg",
    date: "23 May 2026",
    title: "What Actually Worked: Designing Systems for Trust, Telehealth, and Anonymity",
    excerpt: "How tailoring content built deep market trust and introducing seamless anonymous telehealth monetization drove rapid regional adoption.",
    slug: "telehealth-anonymity-content-strategy-conversion",
    category: "case-study",
    description: "A breakdown of the strategic turnarounds that saved Altibbi. Learn how the company established a content matrix to build foundational trust, introduced premium telehealth monetization, and engineered deep privacy and user anonymity frameworks to overcome local cultural barriers and skyrocket conversion rates.",
    description2: "Rather than attempting to aggressively force a shift in consumer behavior, the team optimized system defaults around total client privacy[cite: 16]. Providing authenticated, anonymous access points unlocked a wave of adoption from users who previously avoided virtual consultations due to social stigma, transforming telehealth into a reliable, recurring engine of corporate profit[cite: 15]."
  },
  {
    image: "/assets/log-main.jpg",
    date: "23 May 2026",
    title: "The Strategic Advantage of Sequencing: Focus, Trust, and Scale",
    excerpt: "Most startups fail because they try to skip foundational steps. Learn why mapping your progression via structural sequencing matters.",
    slug: "startup-sequencing-focus-trust-scale",
    category: "case-study",
    description: "Examining the architectural frameworks that drive modern business scaling. This article unpacks the core mechanics of systematic progression—moving cleanly from hyper-focus to market trust, and finally to regional scale—highlighting why skipping critical strategic foundations causes failure in modern setups.",
    description2: "Rushing immediately toward market expansion without verifying foundational user trust introduces fatal structural friction[cite: 20]. True strategic scaling requires an uncompromised commitment to sequencing: first executing extreme hyper-focus on a single problem, using that proof-of-concept to build trusted consumer loops, and then deploying growth capital into scalable adjacent channels[cite: 19]."
  },
  {
    image: "/assets/blog-featured.jpg",
    date: "29 April 2024",
    title: "The Importance of Diversification in Investment Portfolios",
    excerpt: "Learn how asset allocation strategies lower downside variance and insulate long-term net worth against sudden volatility.",
    slug: "diversification-investment-portfolios",
    category: "investing",
    description: "An educational guide on modern portfolio theory, breaking down defensive asset correlations, risk tolerance models, and rebalancing protocols. This article shows how spreading capital across varying sectors shields generational wealth from targeted market corrections.",
    description2: "True asset diversification operates as a defense mechanism against systemic corrections. By carefully maintaining a non-correlated mix of domestic equities, international markets, fixed-income instruments, and real estate assets, investors can protect their total net worth from sharp downturns in any individual economic sector."
  },
  {
    image: "/assets/log-main.jpg",
    date: "29 April 2024",
    title: "The Impact of Inflation on Savings and Investments",
    excerpt: "Understand how hidden inflationary forces erode cash purchasing power and learn which active asset classes outpace currency debasement.",
    slug: "inflation-impact-savings-investments",
    category: "economy",
    description: "A clear look at macroeconomic inflation cycles. We dissect how prolonged price indexing quietly targets standard savings accounts, and we analyze the historical performance of commodities, real estate, and treasury yields as strategic hedges to preserve purchasing power.",
    description2: "Relying on standard cash savings accounts during prolonged inflation cycles guarantees a steady erosion of actual wealth. Successful long-term capital preservation requires shifting capital from depreciating fiat liquidity into scarce, productive tangible assets capable of naturally adjusting their pricing models upward to mirror inflationary trends."
  },
  {
    image: "/assets/blog-featured.jpg",
    date: "29 April 2024",
    title: "Estate Planning Essentials: Protecting Your Legacy",
    excerpt: "Navigating the baseline legal structures, trust accounts, and asset distribution frameworks required to safeguard family inheritances.",
    slug: "estate-planning-essentials",
    category: "planning",
    description: "A comprehensive manual for wealth transition and family legacy management. This article details the structural implementation of wills, living trusts, and healthcare directives designed to eliminate probate delays and minimize long-term tax liabilities for beneficiaries.",
    description2: "Without predefined trust structures and legal frameworks, legacy assets risk lengthy freeze periods within probate court systems. Transitioning ownership via robust revocable or irrevocable living trusts keeps family affairs confidential, ensures smooth execution, and builds a secure multi-generational transfer mechanism."
  },
  {
    image: "/assets/blog-featured.jpg",
    date: "15 April 2024",
    title: "Understanding Market Volatility: A Guide for Investors",
    excerpt: "Demystifying market adjustments, market sentiment indices, and algorithmic corrections to maintain operational discipline during market shifts.",
    slug: "understanding-market-volatility",
    category: "investing",
    description: "This guide details the structural causes of market volatility. It outlines actionable steps for high-net-worth investors to manage capital allocations smoothly without reacting emotionally to short-term pricing swings or macroeconomic news cycles.",
    description2: "Volatility is a natural characteristic of liquid markets rather than an indication of structural failure. Successful asset managers capitalize on psychological downturns by treating rapid pricing swings as opportunistic windows to accumulate high-quality assets at deep discounts, relying on historical long-term recovery curves."
  },
  {
    image: "/assets/log-main.jpg",
    date: "10 April 2024",
    title: "Retirement Planning: Early Steps for Long-Term Success",
    excerpt: "A tactical approach to maximizing compound growth through early-stage tax-advantaged accounts and systematic wealth accumulation.",
    slug: "retirement-planning-30s",
    category: "planning",
    description: "An actionable look at compounding wealth over decades. This breakdown targets retirement horizon planning, explaining optimal contribution models, expense mapping, and the long-term benefits of aggressive early-stage investment architectures.",
    description2: "The math behind compound interest exponentially rewards individuals who allocate capital early in their careers. Even small, systematic monthly allocations made during your twenties and thirties provide a massive statistical advantage over large, forced lump-sum investments attempted later in life."
  },
  {
    image: "/assets/blog-featured.jpg",
    date: "5 April 2024",
    title: "The Future of Digital Banking: Trends to Watch",
    excerpt: "Exploring next-generation financial architectures, open banking frameworks, decentralized protocols, and automated client interfaces.",
    slug: "future-digital-banking",
    category: "technology",
    description: "A forward-looking exploration of systemic evolution within global retail and corporate banking. We evaluate the rise of API-driven open ecosystems, neobank growth metrics, and the changing structural landscape of digital asset management.",
    description2: "Legacy physical bank branches are transitioning rapidly into API-driven digital banking applications. As security frameworks advance and machine learning systems automate personalized underwriting processes, traditional institutions must quickly modernize or risk losing their market share to modular platforms."
  },
  {
    image: "/assets/log-main.jpg",
    date: "10 April 2024",
    title: "Tax-Efficient Investment Strategies for High-Income Earners",
    excerpt: "Advanced asset positioning methods and regulatory tax shelters engineered to limit high-bracket fiscal exposure legally.",
    slug: "tax-efficient-investments",
    category: "investing",
    description: "An advanced wealth-management framework detailing tax-loss harvesting, municipal bond allocations, and corporate entity choices. This guide provides actionable patterns to reduce adjusted gross income while keeping long-term portfolio growth fully intact.",
    description2: "Maximizing portfolio performance requires evaluating your returns on an after-tax basis. Implementing tactical asset locations, utilizing tax-exempt accounts, and leveraging capital gains structures can protect your investments from unnecessary drag, allowing compounding to function unimpeded."
  },
  {
    image: "/assets/blog-featured.jpg",
    date: "25 March 2024",
    title: "Global Economic Outlook: Navigating Uncertainty",
    excerpt: "Analyzing interest rate updates, supply-chain shifts, and geopolitical data points impacting global capital positions.",
    slug: "global-economic-outlook",
    category: "economy",
    description: "A global macroeconomic update analyzing central bank policies, sovereign debt trends, and shifting cross-border trade relationships. It provides enterprise leaders with the data necessary to buffer portfolios against upcoming market cycles.",
    description2: "Shifting demographic patterns and evolving trade corridors require corporate leaders to proactively diversify their global business footprints. Monitoring interest rate cycles and regional policy transformations allows management teams to hedge currency exposures and navigate supply-chain changes effectively."
  },
  {
    image: "/assets/log-main.jpg",
    date: "20 March 2024",
    title: "Sustainable Investing: Balancing Profit and Purpose",
    excerpt: "Evaluating ESG frameworks and green capital systems to secure strong market returns alongside verified global impact metrics.",
    slug: "sustainable-investing",
    category: "investing",
    description: "This article details the optimization of portfolios using verified environmental, social, and governance (ESG) metrics. We outline precise corporate risk tracking techniques that allow fund managers to identify sustainable business operations without sacrificing yield.",
    description2: "Modern sustainable investing has evolved past simple moral screening into a comprehensive framework for quantifying operational risks. Firms that prioritize energy efficiency and maintain strong corporate governance are frequently better positioned to mitigate regulatory fines and handle long-term resource scarcity."
  },
  {
    image: "/assets/blog-featured.jpg",
    date: "15 March 2024",
    title: "Cryptocurrency: Understanding the Risks and Rewards",
    excerpt: "A deep dive into distributed ledger technology, asset volatility curves, and digital token allocations for modern diversified portfolios.",
    slug: "cryptocurrency-risks-rewards",
    category: "technology",
    description: "A balanced technical evaluation of alternative blockchain assets. This breakdown walks through liquidity protocols, cold-storage security systems, and speculative threat matrices, helping investors assess digital assets alongside traditional equities.",
    description2: "While digital currencies offer alternative decentralized custody solutions, their underlying asset volatility curves demand strict position sizing. Incorporating cryptographic protocols into a balanced capital strategy requires managing custody security metrics and anticipating changing regulatory environments."
  },
  {
    image: "/assets/log-main.jpg",
    date: "10 March 2024",
    title: "Estate Planning for Business Owners: Key Considerations",
    excerpt: "Managing corporate succession protocols, buy-sell agreements, and asset protections to transition corporate leadership safely.",
    slug: "estate-planning-business-owners",
    category: "planning",
    description: "A specialized estate planning resource focused entirely on corporate founders and equity partners. Learn how to draft corporate buy-out guidelines, protect operational liquidity, and pass ownership down securely without creating legal friction or tax burdens.",
    description2: "Failing to outline a clear corporate succession framework can easily fracture a privately held enterprise upon a founder's departure. Utilizing funded buy-sell agreements and assigning equity ownership through structural trusts prevents liquidity constraints and safeguards the company's daily operations."
  },
  {
    image: "/assets/blog-featured.jpg",
    date: "5 March 2024",
    title: "The Psychology of Investing: Overcoming Emotional Biases",
    excerpt: "How behavioral economics, loss aversion, and crowd biases skew investment returns and how to build system safeguards.",
    slug: "psychology-investing",
    category: "investing",
    description: "An examination of behavioral finance theory. We target specific cognitive traps such as recency bias, overconfidence, and market panic, providing structured, process-oriented frameworks to keep institutional and private investment plans steady.",
    description2: "The primary threat to long-term portfolio growth is often an investor's own emotional reactions during market extremes. Establishing systematic, algorithmic rebalancing protocols shifts decision-making away from stressful day-to-day fluctuations and centers it on structural asset targets."
  }
];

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
                  /* Pass the clean path directly using the array lookup index */
                  slug={`/${index}`}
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