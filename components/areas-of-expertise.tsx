"use client"

import { useState } from "react"


// Define the industry data type
interface IndustryData {
  id: string
  title: string
  image: any
  description: string
  services: string[]
}

export default function AreasOfExpertise() {
  // Define all industry data
  const industries: IndustryData[] = [
    {
      id: "healthcare",
      title: "Healthcare",
      image: "/health.svg",
      description:
        "We restructured operations for a regional hospital network, cutting patient wait times by 40% and boosting throughput by 25%.",
      services: ["Business Planning", "Operational Transformation"],
    },
    {
      id: "tech",
      title: "Technology & Startups",
      image: "/technology.svg",
      description:
        "We helped a tech startup optimize their product development cycle, reducing time-to-market by 35% and increasing customer satisfaction scores by 28%.",
      services: ["Digital Transformation", "Product Strategy"],
    },
    {
      id: "fashion",
      title: "Fashion & Retails",
      image: "/fashion.svg",
      description:
        "We developed a new supply chain strategy for a fashion retailer, cutting inventory costs by 22% while improving product availability and reducing stockouts.",
      services: ["Supply Chain Optimization", "Retail Analytics"],
    },
    {
      id: "agritech",
      title: "Agri-tech & Tourism",
      image: "/agritech.svg",
      description:
        "We created a sustainable growth strategy for an agri-tech company, resulting in 45% revenue growth and successful expansion into three new markets.",
      services: ["Sustainability Planning", "Market Expansion"],
    },
  ]

  // State to track the active industry
  const [activeIndustry, setActiveIndustry] = useState("healthcare")

  // Get the currently active industry data
  const currentIndustry = industries.find((industry) => industry.id === activeIndustry) || industries[0]

  return (
    <div className="bg-[#041424] text-white py-16 sidePadding">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center mb-2">
            <div className="w-1 h-1 bg-white rounded-full mr-2"></div>
            <p className="text-xs uppercase tracking-wider text-gray-400">OUR INDUSTRIES</p>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Areas of Expertise</h2>
          <p className="text-gray-400 max-w-3xl">
            Whether for small or large-scale projects, we are committed to delivering cutting-edge results, contributing
            to a more sustainable and innovative energy future.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
  {industries.map((industry) => (
    <button
      key={industry.id}
      onClick={() => setActiveIndustry(industry.id)}
      className={`py-4 px-6 text-center rounded-sm transition-colors border border-gray-700
        ${activeIndustry === industry.id
          ? "bg-[#FFC516] text-[#243241] font-medium"
          : "text-white hover:bg-gray-800"}
      `}
      style={{
        background:
          activeIndustry === industry.id
            ? "#FFC516"
            : "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%)",
        boxShadow:
          "0px -2px 10px 0px #E9DFFF4D, 0px -2px 40px 0px #BB9BFF26",
      }}
    >
      {industry.title}
    </button>
  ))}
</div>


      </div>
    </div>
  )
}
