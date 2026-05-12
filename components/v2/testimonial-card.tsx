// import { Quote } from "lucide-react"
import Image from "next/image";

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  title: string;
  avatar: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  key?: any;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div  style={{
        background: "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%)",
        boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 40px 0px #BB9BFF26, 0px -2px 10px 0px #E9DFFF4D",
      }} className="w-80 min-w-80 bg-[#041424] backdrop-blur-sm border  rounded-[10px] p-6 transition-colors duration-300">
      {/* Quote icon */}
      <div className="mb-4">
        {/* <Quote className="w-6 h-6 text-blue-400" /> */}
        <Image src="/Quote.svg" alt="Quote Icon" width={24} height={24} />
      </div>

      {/* Quote text */}
      <p className="text-[#C8CACC] text-sm leading-relaxed textFont mb-6 break-words whitespace-normal">
        {testimonial.quote}
      </p>

      {/* Author info */}
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-[#FFFFFF] textFont font-semibold ">
            {testimonial.name}
          </h4>
          <p className="text-[#FFFFFF] textFont text-xs">{testimonial.title}</p>
        </div>

        {/* Avatar */}
        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-slate-600">
          <Image
            src={testimonial.avatar || "/placeholder.svg"}
            alt={testimonial.name}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
