"use client";
import { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";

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
    <div className="bg-[#041424] text-white sidePadding">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
        {/* Left Column */}
        <div className="space-y-8">
          <h2 className="text-3xl md:text-4xl text-[#FFFFFF] font-medium">
            Get in Touch
          </h2>

          <div className="relative rounded-lg overflow-hidden">
            <img
              src="/assets/officebuilding.jpg"
              alt="Office Building"
              width={700}
              height={500}
              className="w-full h-auto"
            />
            <div className="absolute bottom-4 left-4 bg-white text-black p-3 rounded-lg shadow-lg">
              <div className="flex items-start">
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  className="mr-2 mt-1 text-[#041424]"
                >
                  <FaMapMarkerAlt size={14} />
                </motion.div>
                <div>
                  <p className="font-medium text-sm">Create Office</p>
                  <p className="text-xs text-gray-600">
                    Daftarkhwan, Lahore, PK.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8 flex flex-col justify-between">
          {successMessage && (
            <div className="mb-6 p-4 bg-green-100 text-green-800 rounded shadow">
              {successMessage}
            </div>
          )}
          <div>
            <p className="text-[#FFFFFF]">
              Emphasis on continuous learning, mentorship, and career
              advancement and exposure to cutting-edge projects and
              technologies.
            </p>

            <div className="mt-8">
              <h3 className="text-2xl font-medium mb-6 text-[#FFFFFF]">
                Contact with our Team
              </h3>

              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[#9A9FA0] text-xs uppercase mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-gray-600 py-2 focus:outline-none focus:border-yellow-400 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[#9A9FA0] text-xs uppercase mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-gray-600 py-2 focus:outline-none focus:border-yellow-400 transition-colors"
                    required
                  />
                </div>

                <div className="sm:col-span-2 mt-2">
                  <label
                    htmlFor="message"
                    className="block text-[#9A9FA0] text-xs uppercase mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-gray-600 py-2 focus:outline-none focus:border-yellow-400 transition-colors resize-none"
                    required
                  ></textarea>
                </div>

                <div className="sm:col-span-2 pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className={`flex items-center justify-center gap-2 bg-[#FFC516] hover:bg-yellow-500 text-[#09141E] rounded-[4px] font-medium py-2 px-8 transition-colors min-w-[180px] ${
                      loading ? "opacity-70 cursor-not-allowed" : ""
                    }`}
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
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
