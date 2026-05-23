"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaCircle } from "react-icons/fa";
import { IoTimeOutline, IoChevronBackOutline } from "react-icons/io5";
import { PiUserCircleLight } from "react-icons/pi";

interface BlogPost {
  image: string;
  date: string;
  title: string;
  excerpt: string;
  slug: string;
  category: string;
  description: string;
  description2:string;
}

interface BlogDetailViewProps {
  posts: BlogPost[];
}

export default function BlogDetailClientView({ posts }: BlogDetailViewProps) {
  const params = useParams();
  const pageId = params?.id as string;
  const defaultPosts: BlogPost[] = posts || [];

  const targetIndex = parseInt(pageId, 10);
  
  const currentPost = !isNaN(targetIndex) && defaultPosts[targetIndex] 
    ? defaultPosts[targetIndex] 
    : defaultPosts[0];

  if (!currentPost) {
    return (
      <div className="min-h-screen bg-[#041424] text-white flex flex-col items-center justify-center sidePadding">
        <p className="text-lg text-gray-400 mb-4">No active blog items found.</p>
        <Link href="/insights-blogs" className="text-[#FFC516] underline underline-offset-4">
          Return to directory
        </Link>
      </div>
    );
  }

  return (
    <section 
      style={{ paddingTop: "60px", paddingBottom: "100px" }} 
      className="bg-[#041424] text-white sidePadding min-h-screen"
    >
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-8">
          <Link
            href="/insights-blogs"
            className="inline-flex items-center space-x-2 text-sm font-medium text-[#9A9FA0] hover:text-[#FFC516] transition-colors duration-200 group"
          >
            <IoChevronBackOutline className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Articles</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-stretch">
          
          {/* Text Content Column */}
          <div className="flex flex-col justify-between">
            <div className="flex flex-col space-y-4">
              
              <div className="flex items-center space-x-2">
                <FaCircle className="text-[#FFC516] w-1.5 h-1.5" />
                <span className="text-sm font-semibold tracking-widest text-[#9A9FA0] uppercase">
                  {currentPost.category ? currentPost.category.replace("-", " ") : "FEATURED INSIGHT"}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium text-white leading-tight">
                {currentPost.title}
              </h1>

              <div className="flex flex-wrap items-center text-sm text-gray-400 pt-2 gap-y-2">
                <div className="flex items-center space-x-1.5">
                  <PiUserCircleLight className="w-5 h-5 text-[#FFC516]" />
                  <span>By <span className="text-white font-medium">Creare Team</span></span>
                </div>
                <span className="mx-3 text-gray-600 hidden sm:inline">|</span>
                <div className="flex items-center space-x-1.5">
                  <IoTimeOutline className="w-4 h-4 text-gray-400" />
                  <span>{currentPost.date}</span>
                </div>
              </div>

              <div className="border-l-2 border-[#FFC516] pl-4 my-4">
                <p className="text-white text-base md:text-lg italic font-light leading-relaxed">
                  {currentPost.excerpt}
                </p>
              </div>

              <div className="text-[#9A9FA0] text-sm md:text-base leading-relaxed pt-4 max-w-xl space-y-4">
                <p>{currentPost.description}</p>
                <p>{currentPost.description2}</p>
              </div>
            </div>

            {/* Adjusted spacing below to push the button down cleanly */}
            <div className="pt-10 lg:pt-14 pb-4">
              <Link 
                href="/contact" 
                className="bg-[#FFC516] hover:bg-yellow-500 w-fit text-[#09141E] font-medium rounded-[4px] py-2.5 px-6 inline-block transition-colors duration-200 shadow-sm font-semibold"
              >
                Discuss This Strategy
              </Link>
            </div>
          </div>
         
          <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] xl:h-[550px] rounded-[10px] overflow-hidden group border border-white/5">
            <Image
              src={currentPost.image || "/assets/featurePost.png"}
              alt={`Cover illustration representing: ${currentPost.title}`}
              fill
              sizes="(max-w-1024px) 100vw, 50vw"
              priority
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-102"
            />
          </div>

        </div>
      </div>
    </section>
  );
}