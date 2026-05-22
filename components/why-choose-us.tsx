"use client"

import { useState, useRef } from "react"
import Image from "next/image"
// Imported Variants type to enforce Framer Motion configuration integrity
import { motion, useInView, Variants } from "framer-motion"

interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

const accordionItems: AccordionItem[] = [
  {
    id: "01",
    title: "We Transform Goals into Results",
    content: "From insight to execution, we partner in your growth by discovering new opportunities.",
  },
  {
    id: "02",
    title: "We plan for the long-run",
    content: "We build systems for sustainable impact, fostering deep long-term partnerships.",
  },
  {
    id: "03",
    title: "We put the client first",
    content: "Every single solution is uniquely tailored to your specific vision, context, and goals.",
  },
  {
    id: "04",
    title: "We challenge existing beliefs",
    content: "We bring fresh, objective thinking to unlock hidden potential and alter paths to action.",
  },
]

export default function WhyChooseUs() {
  const [activeItem, setActiveItem] = useState<string>("01")

  const headerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const accordionRef = useRef<HTMLDivElement>(null)

  const headerInView = useInView(headerRef, { once: true, amount: 0.3 })
  const accordionInView = useInView(accordionRef, { once: true, amount: 0.2 })

  // Explicitly typed as Variants to parse orchestrators like staggerChildren
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  // Explicitly typed as Variants to prevent string-widening on transition blocks
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  return (
    <section className="bg-[#041424] text-white pt-0 pb-20 sidePadding relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        
        {/* Left Column Text and Accordion */}
        <div className="space-y-6">
          <motion.div
            ref={headerRef}
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={headerInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium tracking-wider text-[#9A9FA0] uppercase">
              WHY CHOOSE US
            </span>
            <Image 
              src="/line.svg" 
              alt="Section divider line decoration" 
              width={100} 
              height={10} 
              className="object-contain" 
            />
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl font-medium tracking-tight text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            The Creare Advantage: Elevate Your Business Strategy
          </motion.h2>

          {/* Mobile-only Contextual Image */}
          <div className="relative w-full h-[280px] sm:h-[350px] block lg:hidden rounded-xl overflow-hidden shadow-xl">
            <Image
              src="/assets/graph.jpg"
              alt="Business dashboard metrics display panel"
              fill
              className="object-cover"
              sizes="(max-w-lg) 100vw, 50vw"
            />
          </div>

          {/* Interactive Accordion Group */}
          <motion.div 
            ref={accordionRef}
            variants={containerVariants}
            initial="hidden"
            animate={accordionInView ? "visible" : "hidden"}
            className="space-y-3 border border-[#243241] rounded-xl p-2 bg-[#041424]/50 backdrop-blur-sm"
          >
            {accordionItems.map((item) => {
              const isActive = activeItem === item.id

              return (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  onMouseEnter={() => setActiveItem(item.id)}
                  className={`transition-all duration-300 rounded-lg border-b border-[#243241]/40 last:border-none cursor-pointer overflow-hidden ${
                    isActive
                      ? "bg-[#FFC516] text-[#233140] shadow-md scale-[1.01]"
                      : "bg-transparent text-white hover:bg-[#132435]"
                  }`}
                >
                  {/* Accordion Header Row Toggle */}
                  <div className="flex justify-between items-center p-4 select-none">
                    <div className="font-medium text-base md:text-lg">{item.title}</div>
                    <div className={`w-8 text-right font-mono text-sm font-bold ${isActive ? "text-[#233140]" : "text-[#9A9FA0]"}`}>
                      {item.id}
                    </div>
                  </div>

                  {/* Clean Grid-based CSS Expand/Collapse Transition */}
                  <div 
                    className={`grid transition-all duration-300 ease-in-out px-4 text-sm ${
                      isActive ? "grid-rows-[1fr] opacity-100 pb-4" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className={isActive ? "text-[#233140]/90" : "text-[#9A9FA0]"}>
                        {item.content}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Right Desktop Feature Presentation Image Column */}
        <motion.div
          ref={imageRef}
          className="relative h-[550px] w-full hidden lg:block rounded-xl overflow-hidden shadow-2xl bg-[#132435]"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          whileHover={{ scale: 1.015 }}
        >
          <Image
            src="/assets/graph.jpg"
            alt="Business professional mapping growth and strategy statistics"
            fill
            className="object-cover"
            sizes="(max-w-7xl) 50vw, 33vw"
            priority
          />
        </motion.div>

      </div>
    </section>
  )
}