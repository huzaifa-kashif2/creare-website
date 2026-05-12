import { FaCircle } from "react-icons/fa"
import { GrLocation } from "react-icons/gr";
import { IoMdTime } from "react-icons/io";


interface JobListingProps {
  title: string
  description: string
  isOnSite: boolean
  isFullTime: boolean
}

export default function JobListing({ title, description, isOnSite, isFullTime }: JobListingProps) {
  return (
    <div className="border-b border-gray-800 pb-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
        <h3 className="text-xl font-medium text-[#FFC516]">{title}</h3>
        <button className="bg-[#FFC516] text-nowrap text-[#09141E] px-4 py-1 rounded text-sm font-medium mt-2 md:mt-0 w-24">
          Apply Now
        </button>
      </div>
      <p className="text-[#FFFFFF] mb-3">{description}</p>
      <div className="flex space-x-3">
        {isOnSite && (
          <div className="flex items-center space-x-1 bg-[#041424] rounded-[8px] px-4 py-2 border border-[#FFFFFF] text-xs">
             <GrLocation className="text-[#FFFFFF] w-4 h-4" />
                           <span className="text-sm tracking-wider text-[#FFFFFF]">On-Site</span>
          </div>
        )}
        {isFullTime && (
          <div className="flex items-center space-x-1 bg-[#041424] rounded-[8px] px-4 py-2 border border-[#FFFFFF] text-xs">
          <IoMdTime className="text-[#FFFFFF] w-4 h-4" />

                        <span className="text-sm tracking-wider  text-[#FFFFFF]">Full-Time</span>
          </div>
        )}
      </div>
    </div>
  )
}
