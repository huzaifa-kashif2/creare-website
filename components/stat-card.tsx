import { FiArrowUpRight } from "react-icons/fi"
import CountUp from "react-countup"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Counter } from "./about-section"

interface StatCardProps {
  number: Number
  title: string
  description?: string
  isYellow?: boolean
  titleInTop?: boolean
}

export function StatCard({
  number,
  title,
  description,
  isYellow = false,
  titleInTop,
}: StatCardProps) {
  const [startCount, setStartCount] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setStartCount(true), 200)
    return () => clearTimeout(timer)
  }, [])

  

  return (
    <div
      className={`rounded-lg p-6 ${
        isYellow ? "bg-yellow-400" : "bg-white"
      } flex flex-col justify-center items-center h-full`}
    >
      <div>
        {titleInTop && (
          <p className="text-sm md:text-[17px] font-extrabold text-[#041424]">{title}</p>
        )}
        <motion.h3
          className="text-4xl text-[#041424] text-center font-bold mb-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
           <Counter from={0} to={number} duration={2.5} className="text-4xl font-bold" />
           {number === 30 ? "+" : number === 50 ? "M" : ""}
        </motion.h3>

        {!titleInTop && (
          <p className="text-sm md:text-[17px] text-center font-extrabold text-[#041424]">{title}</p>
        )}
        {description && <p className="text-xs text-center mt-4">{description}</p>}
      </div>

      {isYellow && (
        <div className="flex justify-end mt-4">
          <div className="bg-white  rounded-full p-2">
            <FiArrowUpRight className="h-5 w-5" />
          </div>
        </div>
      )}
    </div>
  )
}


export function StatYellowCard() {
  const [startCount, setStartCount] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setStartCount(true), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="rounded-lg p-6 bg-[#F5B800] flex flex-col justify-between h-full">
      <div>
        <h3 className="text-4xl text-[#FFFFFF] font-bold mb-1">
           <Counter from={0} to={100} duration={2.5} className="text-4xl font-bold" />K+
        </h3>
        <p className="text-sm md:text-[17px] font-semibold text-[#FFFFFF]">Satisfied clients</p>
        <p className="text-sm mt-2 text-[#FFFFFF]">
         Our clients span industries and continents, driving success across MENA, Europe, and South Asia.
        </p>
      </div>

      <div className="flex justify-end mt-4">
        <Link href="/about">
       
        <div className="bg-white rounded-full p-4 cursor-pointer transition-all duration-300 ease-in-out transform hover:scale-110 hover:shadow-[0_0_12px_4px_rgba(255,255,255,0.5)]">
          <FiArrowUpRight color="#041424" className="h-5 w-5" />
        </div>
         </Link>
      </div>
    </div>
  )
}