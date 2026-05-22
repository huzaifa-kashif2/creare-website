'use client'

import Image from "next/image"
import Link from "next/link"
import { FaCircle } from "react-icons/fa"

export default function FeaturedPost() {
  return (
    <section style={{ paddingTop: "0px", paddingBottom: "0px" }} className="bg-[#041424] text-white sidePadding py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-stretch">
          
          {/* Text Content Column */}
          <div className="flex flex-col justify-between space-y-8 lg:space-y-0">
            <div className="flex flex-col space-y-4">
              {/* Overline Label */}
              <div className="flex items-center space-x-2">
                <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
                <span className="text-sm font-medium tracking-wider text-[#9A9FA0]">FEATURED POST</span>
              </div>

              {/* Title */}
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-white leading-tight">
                Step-by-step guide to choosing great font pairs
              </h2>

              {/* Meta Info */}
              <div className="flex items-center text-sm text-gray-400 pt-2">
                <span>By <span className='text-[#FFC516] font-medium'>John Doe</span></span>
                <span className="mx-3 text-gray-600">|</span>
                <span>May 23, 2022</span>
              </div>

              {/* Excerpt Paragraph */}
              <p className="text-[#9A9FA0] text-sm md:text-base leading-relaxed pt-4 max-w-xl">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                Excepteur sint occaecat cupidatat non proident.
              </p>
            </div>

            {/* Action CTA Trigger */}
            <div className="pt-4 lg:pt-0">
              <Link 
                href="/blog-detail" 
                className="bg-[#FFC516] hover:bg-yellow-500 w-fit text-[#09141E] font-medium rounded-[4px] py-2.5 px-6 inline-block transition-colors duration-200 shadow-sm"
              >
                Read More
              </Link>
            </div>
          </div>
         
          {/* Hero Image Container */}
          <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] xl:h-[550px] rounded-[10px] overflow-hidden group border border-white/5">
            <Image
              src="/assets/featurePost.png"
              alt="Person working at desk with computer"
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