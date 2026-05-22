"use client";

import { useState } from "react";
import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function WhyWorkWithUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setSuccessMessage("");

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
              <p><strong>Message:</strong> ${
                formData.message || "No message written by user"
              }</p>
            </body>
          </html>
        `,
        }),
      });

      if (response.ok) {
        setSuccessMessage(
          "We have successfully received your email and will contact you shortly."
        );
        // Clear form fields on successful submission
        setFormData({ name: "", email: "", message: "" });
        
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="bg-[#041424] text-white py-16 sidePadding overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-7xl mx-auto items-stretch">
        
        {/* Left Column - Imagery and Map Pin Anchor */}
        <div className="space-y-6 flex flex-col justify-between">
          <h2 className="text-3xl md:text-4xl text-white font-medium tracking-tight">
            Get in Touch
          </h2> 

          <div className="relative rounded-xl overflow-hidden shadow-2xl bg-[#132435] aspect-[7/5] w-full">
            <Image
              src="/assets/officebuilding.jpg"
              alt="Create HQ Office Building Exterior"
              fill
              className="object-cover"
              sizes="(max-w-7xl) 50vw, 100vw"
              priority
            />
            {/* Dynamic Bouncing Location Pin Overlay */}
            <div className="absolute bottom-4 left-4 bg-white text-[#041424] p-3 rounded-lg shadow-xl backdrop-blur-sm bg-white/95 border border-white/20 select-none z-10">
              <div className="flex items-start">
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mr-2.5 mt-1 text-[#041424]"
                >
                  <FaMapMarkerAlt size={15} />
                </motion.div>
                <div>
                  <p className="font-semibold text-sm tracking-tight">Create Office</p>
                  <p className="text-xs text-gray-600 font-medium mt-0.5">
                    Daftarkhwan, Lahore, PK.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Mission Content and Form Interface */}
        <div className="space-y-8 flex flex-col justify-between">
          
          <div className="space-y-8">
            <p className="text-[#9A9FA0] leading-relaxed text-base">
              Emphasis on continuous learning, mentorship, and career
              advancement and exposure to cutting-edge projects and
              technologies.
            </p>

            <div className="relative">
              <h3 className="text-2xl font-medium mb-6 text-white tracking-wide">
                Contact with our Team
              </h3>

              {/* Status Alert Banner with AnimatePresence Support */}
              <AnimatePresence>
                {successMessage && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mb-6 p-4 bg-green-500/10 border border-green-500/30 text-green-400 rounded-lg text-sm"
                  >
                    {successMessage}
                  </motion.div>
                )}
              </AnimatePresence>

              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5"
              >
                <div className="group relative">
                  <label
                    htmlFor="name"
                    className="block text-[#9A9FA0] text-[11px] font-medium tracking-wider uppercase mb-1"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-[#243241] py-2 focus:outline-none focus:border-[#FFC516] text-white placeholder-gray-500 transition-colors duration-200"
                    required
                  />
                </div>

                <div className="group relative">
                  <label
                    htmlFor="email"
                    className="block text-[#9A9FA0] text-[11px] font-medium tracking-wider uppercase mb-1"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-[#243241] py-2 focus:outline-none focus:border-[#FFC516] text-white placeholder-gray-500 transition-colors duration-200"
                    required
                  />
                </div>

                <div className="sm:col-span-2 mt-2">
                  <label
                    htmlFor="message"
                    className="block text-[#9A9FA0] text-[11px] font-medium tracking-wider uppercase mb-1"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-[#243241] py-2 focus:outline-none focus:border-[#FFC516] text-white placeholder-gray-500 transition-colors duration-200 resize-none"
                    required
                  ></textarea>
                </div>

                <div className="sm:col-span-2 pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className={`flex items-center justify-center gap-2 bg-[#FFC516] hover:bg-yellow-500 text-[#041424] rounded-[4px] font-semibold py-3 px-8 transition-all duration-200 shadow-md active:scale-[0.99] min-w-[180px] ${
                      loading ? "opacity-60 cursor-not-allowed" : ""
                    }`}
                  >
                    {loading ? (
                      <svg
                        className="animate-spin h-5 w-5 text-[#041424]"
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
                  </button>
                </div>
              </form>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}