"use client";

import type React from "react";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaCircle } from "react-icons/fa";
import { MdOutlinePhone } from "react-icons/md";
import AnimatedDropdown from "./Select";
import Image from "next/image";

export default function ConsultationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });
const [loading, setLoading] = useState(false);
const [successMessage, setSuccessMessage] = useState("");


  const formRef = useRef(null);
  const headerRef = useRef(null);
  const isFormInView = useInView(formRef, { once: true, amount: 0.2 });
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.5 });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setSuccessMessage("");
console.log(formData,"formData")
  try {
    const response = await fetch("/api/mail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: "New IT Service Inquiry Received",
        html: `
          <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
              <h2 style="color: #2E86C1;">New IT Service Inquiry</h2>
              <p><strong>Name:</strong> ${formData.name}</p>
              <p><strong>Email:</strong> ${formData.email}</p>
              <p><strong>Service Interested:</strong> ${formData.service}</p>
              <p><strong>Message:</strong> ${formData.message || "No message written by user"}</p>
            </body>
          </html>
        `,
      }),
    });

    if (response.ok) {
      setSuccessMessage("We have successfully received your email and will contact you shortly.");
      setFormData({ name: "", email: "", service: "", message: "" });
       setTimeout(() => {
        setSuccessMessage("");
      }, 5000);
    } else {
      console.error("Failed to send form.");
    }
  } catch (error) {
    console.error("An error occurred:", error);
  } finally {
    setLoading(false);
  }
};

 const serviceOptions = [
    { value: "business-consulting", label: "Business Consulting" },
    { value: "digital-transformation", label: "Digital Transformation" },
    { value: "market-research", label: "Market Research" },
    { value: "strategy-development", label: "Strategy Development" },
  ]


  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

   const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  return (
    <section
      style={{ paddingTop: "0px", paddingBottom: "0px" }}
      className="bg-[#041424] text-white py-16"
    >
  
      <div className="sidePadding">
            {successMessage && (
  <div className="mb-6 p-4 bg-green-100 text-green-800 rounded shadow">
    {successMessage}
  </div>
)}

        <motion.div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={
            isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
          }
          transition={{ duration: 0.6 }}
        >
          <div>
            <motion.div
              className="flex items-center space-x-2 mb-3"
              initial={{ opacity: 0, x: -20 }}
              animate={
                isHeaderInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }
              }
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="text-sm tracking-wider text-[#9A9FA0]">
                MAKE AN APPOINTMENT
              </span>
               <Image src="/line.svg" alt="line" width={100} height={10} className="object-contain" />
            </motion.div>
            <motion.h2
              className="text-3xl md:text-4xl text-[#FFFFFF] font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={
                isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Schedule a Consultation with Creare
            </motion.h2>
          </div>

          {/* <motion.div
            className="flex items-center mt-4 md:mt-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              isHeaderInView
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.9 }
            }
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              className="bg-[#DAE5F0] rounded-full p-2 mr-3"
              whileHover={{ rotate: 15, backgroundColor: "#FFC516" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <MdOutlinePhone className="w-4 h-4" color="#09141E" />
            </motion.div>
            <span className="text-[#FFC516]">+92 3123456789</span>
          </motion.div> */}
        </motion.div>

        <motion.form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-8"
          variants={containerVariants}
          initial="hidden"
          animate={isFormInView ? "visible" : "hidden"}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div variants={itemVariants}>
              <label
                htmlFor="name"
                className="block text-[#9A9FA0] text-xs uppercase mb-2"
              >
                Your Name
              </label>
              <motion.input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-600 py-2 focus:outline-none focus:border-yellow-400 transition-colors"
                required
                whileFocus={{ borderColor: "#FFC516", scale: 1.01 }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label
                htmlFor="email"
                className="block text-[#9A9FA0] text-xs uppercase mb-2"
              >
                Your Email
              </label>
              <motion.input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-600 py-2 focus:outline-none focus:border-yellow-400 transition-colors"
                required
                whileFocus={{ borderColor: "#FFC516", scale: 1.01 }}
                transition={{ duration: 0.2 }}
              />
            </motion.div>

          <motion.div variants={itemVariants}>
            <AnimatedDropdown
              label="Select Services"
              options={serviceOptions}
              value={formData.service}
              onChange={(value) => handleSelectChange("service", value)}
              name="service"
              required
            />
          </motion.div>
          </div>

          <motion.div className="mb-8" variants={itemVariants}>
            <label
              htmlFor="message"
              className="block text-[#9A9FA0] text-xs uppercase mb-2"
            >
              Your Message
            </label>
            <motion.textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className="w-full bg-transparent border-b border-gray-600 py-2 focus:outline-none focus:border-yellow-400 transition-colors resize-none"
              required
              whileFocus={{ borderColor: "#FFC516", scale: 1.01 }}
              transition={{ duration: 0.2 }}
            ></motion.textarea>
          </motion.div>

   <motion.button
  type="submit"
  disabled={loading}
  className={`flex items-center justify-center gap-2 bg-[#FFC516] hover:bg-yellow-500 text-[#09141E] rounded-[4px] font-medium py-2 px-8 transition-colors min-w-[180px] ${
    loading ? "opacity-70 cursor-not-allowed" : ""
  }`}
  variants={itemVariants}
  whileHover={!loading ? { scale: 1.05, backgroundColor: "#FFD44C" } : {}}
  whileTap={!loading ? { scale: 0.95 } : {}}
>
  {loading ? (
    <svg
      className="animate-spin h-5 w-5 text-[#09141E]"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      ></path>
    </svg>
  ) : (
    "Make Appointment"
  )}
</motion.button>


        </motion.form>
      </div>
    </section>
  );
}
