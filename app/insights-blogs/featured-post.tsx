'use client'

import Image from "next/image"
import Link from "next/link"
import { FaCircle } from "react-icons/fa"

export default function FeaturedPost() {
  // Configured data object mapping the specialized study item
  const featuredBlog = {
    image: "/assets/log-main.jpg",
    date: "23 May 2026",
    title: "Mistake Analysis: Why Chasing Features Instead of Focus Almost Shuts Down Growth",
    excerpt: "Amassing 250,000 daily users means nothing without a clear monetization structure. Discover why growth without a business model fails.",
    slug: "growth-without-revenue-business-model-mistakes",
    category: "case-study",
    description: "An in-depth analysis analyzing a critical phase in Altibbi's growth cycle: amassing a large audience of a quarter-million daily active users without an established revenue configuration. We explore the dangerous pitfalls of building features over strategic focus and how to fix a broken business model before cash reserves deplete.",
    description2: "Chasing endless features created severe engineering overhead and blurred the company's identity in the market. The operational reality proved that traffic alone does not guarantee a sustainable enterprise; without aligning product development directly to an explicit monetization loop, the platform incurred massive hosting liabilities that nearly forced total liquidation."
  };

  return (
    <section style={{ paddingTop: "0px", paddingBottom: "0px" }} className="bg-[#041424] text-white sidePadding py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-stretch">
          
          {/* Text Content Column */}
          <div className="flex flex-col justify-between">
            <div className="flex flex-col space-y-4">
              
              {/* Top Section Overline Tag Indicators */}
              <div className="flex flex-col space-y-2">
                
                
                <div className="flex items-center space-x-2">
                  <FaCircle className="text-[#FFC516] w-1.5 h-1.5" />
                  <span className="text-sm font-semibold tracking-widest text-[#9A9FA0] uppercase">
                    Featured Post
                  </span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-white leading-tight">
                {featuredBlog.title}
              </h2>

              {/* Meta Info */}
              <div className="flex items-center text-sm text-gray-400 pt-2">
                <span>By <span className='text-white font-medium'>Creare Team</span></span>
                <span className="mx-3 text-gray-600">|</span>
                <span>{featuredBlog.date}</span>
              </div>

              {/* Description Paragraph Container */}
              <p className="text-[#9A9FA0] text-sm md:text-base leading-relaxed pt-4 max-w-xl">
                {featuredBlog.description}
              </p>
            </div>

            {/* Action CTA Trigger lower spacing adjustment */}
            <div className="pt-12 lg:pt-16 pb-4">
              <Link 
                href="/insights-blogs/1" 
                className="bg-[#FFC516] hover:bg-yellow-500 w-fit text-[#09141E] font-medium rounded-[4px] py-2.5 px-6 inline-block transition-colors duration-200 shadow-sm font-semibold"
              >
                Read More
              </Link>
            </div>
          </div>
         
          {/* Hero Image Container */}
          <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] xl:h-[550px] rounded-[10px] overflow-hidden group border border-white/5">
            <Image
              src={featuredBlog.image}
              alt={`Graphic representation for: ${featuredBlog.title}`}
              fill
              sizes="(max-w-1024px) 100vw, 50vw"
              priority
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

        </div>
      </div>
    </section>
  )
}