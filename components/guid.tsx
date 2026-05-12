"use client"

import React, { useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"

export default function BlogPost() {
  const authorRef = useRef(null)
  const titleRef = useRef(null)
  const tagsRef = useRef(null)
  const imageRef = useRef(null)
  const contentRef = useRef(null)
  
  const authorInView = useInView(authorRef, { once: true, amount: 0.8 })
  const titleInView = useInView(titleRef, { once: true, amount: 0.8 })
  const tagsInView = useInView(tagsRef, { once: true, amount: 0.8 })
  const imageInView = useInView(imageRef, { once: true, amount: 0.3 })
  const contentInView = useInView(contentRef, { once: true, amount: 0.1 })

  const paragraphs = [
    {
      heading: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nisi porta massa nunc. Suspendisse viverra massa id ultrices nisi. At nunc varius adipiscing et in tellus. Nulla natoque venenatis et magna do porttent morbi. Ridiculus mus mauris vitae ultricies leo. Neque egestas congue quisque egestas diam. Risus in hendrerit gravida rutrum quisque non."
    },
    {
      heading: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nisi porta massa nunc. Suspendisse viverra massa id ultrices nisi. At nunc varius adipiscing et in tellus. Nulla natoque venenatis et magna do porttent morbi. Ridiculus mus mauris vitae ultricies leo. Neque egestas congue quisque egestas diam. Risus in hendrerit gravida rutrum quisque non."
    },
    {
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nisi porta massa nunc. Suspendisse viverra massa id ultrices nisi. At nunc varius adipiscing et in tellus. Nulla natoque venenatis et magna do porttent morbi. Ridiculus mus mauris vitae ultricies leo. Neque egestas congue quisque egestas diam. Risus in hendrerit gravida rutrum quisque non."
    },
    {
      heading: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Nisi porta massa nunc. Suspendisse viverra massa id ultrices nisi. At nunc varius adipiscing et in tellus. Nulla natoque venenatis et magna do porttent morbi. Ridiculus mus mauris vitae ultricies leo. Neque egestas congue quisque egestas diam. Risus in hendrerit gravida rutrum quisque non."
    }
  ]

  const listItems = [
    "Lorem ipsum dolor sit amet",
    "Non blandit massa enim nec scelerisque",
    "Neque egestas congue quisque egestas"
  ]

  return (
    <div className="bg-[#041424] text-white min-h-screen sidePadding">
      <div className="">
        {/* Author Info */}
        <motion.div 
          ref={authorRef}
          className="flex items-center mb-6 mt-14"
          initial={{ opacity: 0, x: -30 }}
          animate={authorInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="relative w-10 h-10 rounded-full overflow-hidden mr-3"
            initial={{ scale: 0 }}
            animate={authorInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.1 }}
          >
            <img src="/assets/guidPic.png" alt="Andrew Jonson" className="object-cover" />
          </motion.div>
          <div>
            <motion.h3 
              className="text-[#FFC516] font-medium"
              initial={{ opacity: 0 }}
              animate={authorInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Andrew Jonson
            </motion.h3>
            <motion.p 
              className="text-[#9A9FA0] text-sm"
              initial={{ opacity: 0 }}
              animate={authorInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Posted on 17th January 2023
            </motion.p>
          </div>
        </motion.div>

        {/* Blog Title */}
        <motion.h1 
          ref={titleRef}
          className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-[#FFFFFF]"
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Step-by-step guide to choosing great font pairs
        </motion.h1>

        {/* Tags */}
        <motion.div 
          ref={tagsRef}
          className="flex items-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={tagsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.div 
            className="bg-[#0a1a2a] text-white px-3 py-1 rounded-full flex items-center"
            whileHover={{ scale: 1.05, backgroundColor: "#0d2035" }}
            transition={{ duration: 0.2 }}
          >
            <img src="/shuttle.svg" alt="Tag" width={16} height={16} className="mr-2" />
            <span className="text-sm text-[#FFFFFF]">Startup</span>
          </motion.div>
        </motion.div>

        {/* Featured Image */}
        <motion.div 
          ref={imageRef}
          className="relative w-full h-[300px] md:h-[700px] mb-8 rounded-lg overflow-hidden"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={imageInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.95 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ scale: 1.01 }}
        >
          <img src="/assets/guidPic.png" alt="Featured Image" className="object-cover" />
        </motion.div>

        {/* Blog Content */}
        <motion.div 
          ref={contentRef}
          className="space-y-6 text-gray-300"
          initial={{ opacity: 0 }}
          animate={contentInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {paragraphs.map((paragraph, index) => (
            <React.Fragment key={index}>
              {paragraph.heading && (
                <motion.p 
                  className="text-[#FFFFFF] font-medium text-[18px] md:text-[20px]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={contentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  {paragraph.heading}
                </motion.p>
              )}
              <motion.p 
                className="text-sm text-[#9A9FA0]"
                initial={{ opacity: 0, y: 20 }}
                animate={contentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              >
                {paragraph.content}
              </motion.p>
            </React.Fragment>
          ))}

          <motion.ul 
            className="list-disc pl-5 text-sm space-y-2 text-[#FFFFFF]"
            initial={{ opacity: 0, y: 20 }}
            animate={contentInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            {listItems.map((item, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={contentInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                whileHover={{ x: 5 }}
              >
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </div>
  )
}
