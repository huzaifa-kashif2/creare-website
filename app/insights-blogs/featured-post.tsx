'use client'

import Image from "next/image"
import Link from "next/link"
import { FaCircle } from "react-icons/fa"

export default function FeaturedPost() {
  return (
    <section style={{ paddingTop: "0px", paddingBottom: "0px" }} className="bg-[#041424] text-white sidePadding">
      <div className="">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Text Content */}
          <div className="flex flex-col justify-between">
            <div className="flex flex-col justify-center space-y-4">
              <div className="flex items-center space-x-2 mb-2">
                <FaCircle className="text-[#9A9FA0] w-1.5 h-1.5" />
                <span className="text-sm tracking-wider text-[#9A9FA0]">FEATURED POST</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-medium text-white">
                Step-by-step guide to choosing great font pairs
              </h2>

              <div className="flex items-center text-sm text-gray-400 mt-5">
                <span>By <span className='text-[#FFC516]'>John Doe</span></span>
                <span className="mx-2">|</span>
                <span>May 23, 2022</span>
              </div>

              <p className="text-[#9A9FA0] text-sm md:text-base mt-8">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                Excepteur sint occaecat cupidatat non proident.
              </p>
            </div>

            <Link href="/blog-detail" 
              className="bg-[#FFC516] hover:bg-yellow-500 w-fit text-[#09141E] font-medium rounded-[4px] py-2 px-6 inline-block transition-colors"
            >
              Read More
            </Link>
          </div>
         
          {/* Image */}
          <div className="relative h-[300px] md:h-[400px] lg:h-[550px] rounded-md overflow-hidden">
            <img
              src="/assets/featurePost.png"
              alt="Person working at desk with computer"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
