"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { HiChevronDown } from "react-icons/hi";


interface DropdownOption {
  value: string
  label: string
}

interface AnimatedDropdownProps {
  label: string
  options: DropdownOption[]
  value: string
  onChange: (value: string) => void
  name: string
  required?: boolean
}

export default function AnimatedDropdown({
  label,
  options,
  value,
  onChange,
  name,
  required = false,
}: AnimatedDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleSelect = (optionValue: string) => {
    onChange(optionValue)
    setIsOpen(false)
  }

  const selectedOption = options.find((option) => option.value === value)

  // Animation variants
  const dropdownVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: -5 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: custom * 0.05,
        duration: 0.3,
      },
    }),
  }

  return (
    <div ref={dropdownRef} className="relative w-full">
      <label htmlFor={name} className="block text-[#9A9FA0] text-xs uppercase mb-[8px]">
        {label}
      </label>

      <motion.div
       className={`w-full bg-transparent border-b border-gray-600 py-2 flex justify-between items-center cursor-pointer ${
  isOpen ? "border-yellow-400" : ""
}`}

        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ borderColor: "#FFC516" }}
        animate={{ borderColor: isOpen ? "#FFC516" : "" }}
      >
        <span className={`block ${!value ? "text-[#9A9FA0]" : ""}`}
>{selectedOption?.label || "Select a service"}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <HiChevronDown className="h-4 w-4 text-[#9A9FA0]" />
        </motion.div>

        {/* Hidden actual select for form submission */}
        <select
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className="sr-only"
        >
          <option value="" disabled>
            Select a service
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute z-10 w-full mt-1 bg-gray-800 border border-gray-700 rounded-md shadow-lg overflow-hidden"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {options.map((option, index) => (
              <motion.div
                key={option.value}
             className={`px-4 py-2 cursor-pointer hover:bg-gray-700 transition-colors ${
  value === option.value ? "bg-gray-700 text-yellow-400" : ""
}`}

                onClick={() => handleSelect(option.value)}
                variants={itemVariants}
                custom={index}
                initial="hidden"
                animate="visible"
                whileHover={{ x: 5 }}
              >
                {option.label}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
