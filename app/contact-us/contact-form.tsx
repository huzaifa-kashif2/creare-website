"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      consent: formData.get("consent") === "on",
    };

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
                <p><strong>Name:</strong> ${data.name}</p>
                <p><strong>Email:</strong> ${data.email}</p>
                <p><strong>Message:</strong> ${data.message || "No message written by user"}</p>
              </body>
            </html>
          `,
        }),
      });

      if (response.ok) {
        setSuccessMessage("We have successfully received your email and will contact you shortly.");
        formRef.current?.reset();
        setTimeout(() => {
          setSuccessMessage("");
        }, 6000);
      } else {
        console.error("Failed to send form.");
      }
    } catch (error) {
      console.error("An error occurred:", error);
    } finally {
      setLoading(false);
    }
  };

  // Explicitly typed as Variants to prevent internal string mismatch errors
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <main className="bg-[#041424] text-white sidePadding py-20 md:py-32 overflow-hidden relative selection:bg-[#FFC516]/20">
      {/* Structural Ambient Background Glow Filters */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-white/[0.01] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-[#FFC516]/2 rounded-full blur-[140px] pointer-events-none" />

      <motion.div 
        className="max-w-7xl mx-auto relative z-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={containerVariants}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Column - Contact Details Information */}
          <motion.div className="md:col-span-5 space-y-12" variants={itemVariants}>
            {/* Location */}
            <div className="group">
              <h2 className="text-xs uppercase font-bold tracking-widest text-[#FFC516] mb-3 transition-colors duration-300 group-hover:text-white">
                Location
              </h2>
              <p className="text-base text-white/80 font-light leading-relaxed max-w-sm">
                Daftarkhawn Downtown, Gulberg 3 Lahore
              </p>
            </div>

            {/* Open Hours */}
            <div className="group">
              <h2 className="text-xs uppercase font-bold tracking-widest text-[#FFC516] mb-3 transition-colors duration-300 group-hover:text-white">
                Open hours
              </h2>
              <div className="text-base text-white/80 font-light space-y-1">
                <p>Weekdays — 10:00am to 6:00pm</p>
                <p className="text-white/40">Weekends — Closed</p>
              </div>
            </div>

            {/* Contact */}
            <div className="group">
              <h2 className="text-xs uppercase font-bold tracking-widest text-[#FFC516] mb-3 transition-colors duration-300 group-hover:text-white">
                Contact
              </h2>
              <a 
                href="mailto:info@creare-consulting.com" 
                className="text-base text-white/80 font-light transition-colors duration-300 hover:text-[#FFC516] underline underline-offset-4 decoration-white/20 hover:decoration-[#FFC516]"
              >
                info@creare-consulting.com
              </a>
            </div>
          </motion.div>

          {/* Right Column - Premium Animated Form Workspace Element */}
          <motion.div className="md:col-span-7 relative" variants={itemVariants}>
            <AnimatePresence mode="popLayout">
              {successMessage && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: -10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.95, y: -10, filter: "blur(4px)" }}
                  transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.4 }}
                  className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm rounded-xl shadow-2xl backdrop-blur-md"
                >
                  {successMessage}
                </motion.div>
              )}
            </AnimatePresence>

            <h2 className="text-xs uppercase font-bold tracking-widest text-[#FFC516] mb-8">
              Drop Us A Line
            </h2>

            <form ref={formRef} className="space-y-8" onSubmit={handleSubmit}>
              {/* Name and Email Stack Row Block */}
              <div className="flex flex-col sm:flex-row gap-6 lg:gap-8">
                <div className="w-full sm:w-1/2 relative group">
                  <label htmlFor="name" className="block text-white/40 text-[10px] font-bold uppercase tracking-wider mb-1 transition-colors duration-300 group-focus-within:text-[#FFC516]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    className="w-full bg-transparent border-b border-white/10 py-2.5 text-white outline-none transition-all duration-300 focus:border-[#FFC516] font-light text-base"
                    required
                  />
                </div>

                <div className="w-full sm:w-1/2 relative group">
                  <label htmlFor="email" className="block text-white/40 text-[10px] font-bold uppercase tracking-wider mb-1 transition-colors duration-300 group-focus-within:text-[#FFC516]">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    className="w-full bg-transparent border-b border-white/10 py-2.5 text-white outline-none transition-all duration-300 focus:border-[#FFC516] font-light text-base"
                    required
                  />
                </div>
              </div>

              {/* Message Input Box Block Node */}
              <div className="relative group">
                <label htmlFor="message" className="block text-white/40 text-[10px] font-bold uppercase tracking-wider mb-1 transition-colors duration-300 group-focus-within:text-[#FFC516]">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full bg-transparent border-b border-white/10 py-2.5 text-white outline-none transition-all duration-300 focus:border-[#FFC516] font-light text-base resize-none leading-relaxed"
                  required
                ></textarea>
              </div>

              {/* Interactive Consent Configuration */}
              <div className="flex items-start gap-3 mt-8 select-none">
                <label className="relative inline-flex items-center cursor-pointer mt-0.5">
                  <input
                    type="checkbox"
                    name="consent"
                    defaultChecked
                    className="peer appearance-none h-5 w-5 rounded-md border border-white/20 checked:border-[#FFB800] checked:bg-[#FFB800] transition-all duration-200 outline-none focus-visible:ring-1 focus-visible:ring-[#FFB800]/50"
                  />
                  <svg
                    className="absolute left-1/2 top-1/2 h-3 w-3 text-[#041424] transform -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity duration-200"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </label>
                <p className="text-xs text-white/60 font-light leading-relaxed">
                  I consent to Creare processing my data for dynamic contact purposes.
                </p>
              </div>

              {/* Functional Interactive Trigger Element Container */}
              <div className="pt-4">
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={loading ? {} : { scale: 1.02 }}
                  whileTap={loading ? {} : { scale: 0.98 }}
                  className={`relative flex items-center justify-center gap-2 bg-[#FFC516] hover:bg-[#FFB800] text-[#041424] rounded-xl font-bold text-sm py-3.5 px-8 transition-colors duration-300 shadow-xl shadow-[#FFC516]/5 min-w-[190px] cursor-pointer select-none ${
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
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </main>
  );
}