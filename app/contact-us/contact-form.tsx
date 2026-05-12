"use client";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      consent: formData.get("consent") === "on", // checkbox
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

    console.log("Form Data:", data);
  };

  return (
    <main className=" bg-[#041424] text-white sidePadding">
      <div className="">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left content */}
          <div className="space-y-10">
            {/* Location */}
            <div>
              <h2 className="text-xl font-light mb-5 text-[#FFFFFF]">Location</h2>
              <p className="text-sm text-[#FFFFFF]">Daftarkhawn Downtown, Gulberg 3 Lahore </p>
            </div>
            {/* Open Hours */}
            <div>
              <h2 className="text-xl font-light mb-5 text-[#FFFFFF]">Open hours</h2>
              <p className="text-sm text-[#FFFFFF]">Weekdays - 10:00am to 6:00pm</p>
              <p className="text-sm text-[#FFFFFF]">Weekends - Closed</p>
            </div>
            {/* Contact */}
            <div>
              <h2 className="text-xl font-light mb-5 text-[#FFFFFF]">Contact</h2>
              <p className="text-sm text-[#FFFFFF]">info@creare-consulting.com</p>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div>
            {successMessage && (
  <div className="mb-6 p-4 bg-green-100 text-green-800 rounded shadow">
    {successMessage}
  </div>
)}
            <h2 className="text-xl font-light mb-6 text-[#FFFFFF]">Form</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Name and Email */}
              <div className="flex flex-col md:flex-row md:gap-6">
                <div className="w-full md:w-1/2">
                  <label htmlFor="name" className="block text-[#9A9FA0] text-xs uppercase mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full bg-transparent border-b border-gray-600 py-2 focus:outline-none focus:border-yellow-400 transition-colors"
                    required
                  />
                </div>

                <div className="w-full md:w-1/2 mt-4 md:mt-0">
                  <label htmlFor="email" className="block text-[#9A9FA0] text-xs uppercase mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full bg-transparent border-b border-gray-600 py-2 focus:outline-none focus:border-yellow-400 transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-[#9A9FA0] text-xs uppercase">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full bg-transparent border-b border-gray-600 py-2 focus:outline-none focus:border-yellow-400 transition-colors resize-none"
                  required
                ></textarea>
              </div>

              {/* Consent */}
              <div className="flex items-center gap-2 mt-6">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    defaultChecked
                    className="peer appearance-none h-6 w-6 rounded-md border border-[#F4F4F4] checked:bg-[#F4F4F4]"
                  />
                  <svg
                    className="absolute left-1/2 top-1/2 h-4 w-4 text-[#041424] transform -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </label>
                <p className="text-xs text-[#FFFFFF]">
                  I consent to Create processing my data for contact purposes.
                </p>
              </div>

              {/* Submit Button */}
              <div className="mt-6">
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
    </main>
  );
}
