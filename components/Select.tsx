"use client";

import { useState, useRef, useEffect } from "react";
// Imported Variants type to handle the functional resolver and cubic-bezier tuples
import { motion, AnimatePresence, Variants } from "framer-motion";
import { HiChevronDown } from "react-icons/hi";

interface DropdownOption {
  value: string;
  label: string;
}

interface AnimatedDropdownProps {
  label: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  name: string;
  required?: boolean;
}

export default function AnimatedDropdown({
  label,
  options,
  value,
  onChange,
  name,
  required = false,
}: AnimatedDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  const selectedOption = options.find((option) => option.value === value);

  // Explicitly typed as Variants to pass the fixed cubic-bezier tuple validation
  const dropdownVariants: Variants = {
    hidden: {
      opacity: 0,
      scaleY: 0.95,
      y: -10,
      transition: {
        duration: 0.2,
        ease: [0.36, 0.66, 0.04, 1],
      },
    },
    visible: {
      opacity: 1,
      scaleY: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  // Explicitly typed as Variants to support the functional index signature mapping
  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -4 },
    visible: (custom: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: custom * 0.03,
        duration: 0.25,
        ease: "easeOut",
      },
    }),
  };

  return (
    <div ref={dropdownRef} className="relative w-full text-white">
      {/* Input Field Identifier Label */}
      <label htmlFor={name} className="block text-[#9A9FA0] text-xs font-semibold tracking-wider uppercase mb-2">
        {label}
      </label>

      {/* Styled Dropdown Trigger Interface */}
      <motion.div
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ borderColor: "#FFC516" }}
        animate={{ borderColor: isOpen ? "#FFC516" : "#4B5563" }}
        transition={{ duration: 0.2 }}
        className="w-full bg-transparent border-b py-2.5 flex justify-between items-center cursor-pointer select-none group"
      >
        <span className={`block text-sm transition-colors duration-200 ${
          !value ? "text-[#9A9FA0] group-hover:text-white/80" : "text-white"
        }`}>
          {selectedOption?.label || "Select a service"}
        </span>
        
        <motion.div 
          animate={{ rotate: isOpen ? 180 : 0 }} 
          transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
          className="flex items-center justify-center"
        >
          <HiChevronDown className={`h-4 w-4 transition-colors duration-200 ${isOpen ? "text-[#FFC516]" : "text-[#9A9FA0]"}`} />
        </motion.div>

        {/* Hidden field element optimized for programmatic extraction & form handling */}
        <select
          name={name}
          id={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className="sr-only"
          tabIndex={-1}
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

      {/* Options Panel Layer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="absolute z-50 w-full mt-2 bg-[#0d1b2a]/95 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl overflow-hidden origin-top"
          >
            <div className="py-1.5 max-h-60 overflow-y-auto custom-scrollbar">
              {options.map((option, index) => {
                const isSelected = value === option.value;
                return (
                  <motion.div
                    key={option.value}
                    variants={itemVariants}
                    custom={index}
                    initial="hidden"
                    animate="visible"
                    whileHover={{ x: 4, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                    onClick={() => handleSelect(option.value)}
                    className={`px-4 py-2.5 text-sm cursor-pointer transition-colors duration-150 relative flex items-center justify-between ${
                      isSelected ? "text-[#FFC516] font-medium bg-white/5" : "text-[#9A9FA0] hover:text-white"
                    }`}
                  >
                    <span>{option.label}</span>
                    {isSelected && (
                      <motion.span 
                        layoutId="activeIndicator" 
                        className="w-1.5 h-1.5 rounded-full bg-[#FFC516]"
                      />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}