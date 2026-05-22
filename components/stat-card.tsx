"use client"

import { FiArrowUpRight } from "react-icons/fi"
import { useEffect, useRef } from "react"
// Imported Variants type to enforce clean motion architecture objects
import { motion, useInView, useMotionValue, useTransform, animate, Variants } from "framer-motion"
import Link from "next/link"

interface StatCardProps {
  number: number
  title: string
  description?: string
  isYellow?: boolean
  titleInTop?: boolean
}

function SmoothCounter({ to }: { to: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null)
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => Math.floor(latest))
  const isInView = useInView(nodeRef, { once: true, amount: 0.5 })

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, {
        duration: 2,
        // Added 'as const' to prevent array type-widening down to number[]
        ease: [0.215, 0.610, 0.355, 1.000] as const,
      })
      return () => controls.stop()
    }
    return undefined;
  }, [isInView, count, to])

  useEffect(() => {
    return rounded.on("change", (latest) => {
      if (nodeRef.current) {
        nodeRef.current.textContent = latest.toLocaleString()
      }
    })
  }, [rounded])

  return <span ref={nodeRef}>0</span>
}

export function StatCard({
  number,
  title,
  description,
  isYellow = false,
  titleInTop,
}: StatCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.2 })

  // Explicitly typed as Variants
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" } 
    }
  }

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={`rounded-xl p-6 relative overflow-hidden transition-all duration-300 flex flex-col justify-between h-full border ${
        isYellow 
          ? "bg-[#FFC516] border-[#FFC516] text-[#041424] shadow-lg shadow-[#FFC516]/10" 
          : "bg-[#041424] border-white/5 text-white shadow-xl"
      }`}
    >
      {!isYellow && (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,197,22,0.05),transparent_50%)] pointer-events-none" />
      )}

      <div className="w-full flex flex-col items-center text-center my-auto space-y-2">
        {titleInTop && (
          <p className={`text-xs uppercase tracking-wider font-bold ${isYellow ? "text-[#041424]/70" : "text-[#9A9FA0]"}`}>
            {title}
          </p>
        )}
        
        <h3 className="text-4xl md:text-5xl font-black tracking-tight flex items-center justify-center">
          <SmoothCounter to={number} />
          <span>{number === 30 ? "+" : number === 50 ? "M" : ""}</span>
        </h3>

        {!titleInTop && (
          <p className={`text-sm font-semibold tracking-wide ${isYellow ? "text-[#041424]/80" : "text-[#ECECEC]"}`}>
            {title}
          </p>
        )}
        
        {description && (
          <p className={`text-xs leading-relaxed mt-2 max-w-[200px] ${isYellow ? "text-[#041424]/70" : "text-[#9A9FA0]"}`}>
            {description}
          </p>
        )}
      </div>

      {isYellow && (
        <div className="w-full flex justify-end mt-2">
          <div className="bg-[#041424] text-white rounded-full p-2 shadow-md transition-transform duration-300 hover:rotate-45">
            <FiArrowUpRight className="h-4 w-4" />
          </div>
        </div>
      )}
    </motion.div>
  )
}

export function StatYellowCard() {
  const cardRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(cardRef, { once: true, amount: 0.2 })

  // Explicitly typed as Variants
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" } 
    }
  }

  return (
    <motion.div 
      ref={cardRef}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="rounded-xl p-6 bg-[#F5B800] border border-[#F5B800] text-white flex flex-col justify-between h-full shadow-lg shadow-[#F5B800]/10 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.15),transparent_60%)] pointer-events-none" />
      
      <div className="relative z-10 space-y-2">
        <h3 className="text-4xl md:text-5xl font-black tracking-tight">
          <SmoothCounter to={100} />K+
        </h3>
        <p className="text-sm font-bold tracking-wide text-white">Satisfied clients</p>
        <p className="text-xs leading-relaxed text-white/90 font-medium max-w-xs">
          Our clients span industries and continents, driving success across MENA, Europe, and South Asia.
        </p>
      </div>

      <div className="flex justify-end mt-6 relative z-10">
        <Link href="/about" className="block">
          <div className="bg-white rounded-full p-3.5 shadow-md group transition-all duration-300 ease-out transform hover:scale-105 hover:shadow-[0_0_15px_5px_rgba(255,255,255,0.4)]">
            <FiArrowUpRight color="#041424" className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
          </div>
        </Link>
      </div>
    </motion.div>
  )
}