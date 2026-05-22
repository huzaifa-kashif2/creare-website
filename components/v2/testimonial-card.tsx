import React from "react";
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
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div
      style={{
        background: "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%)",
        boxShadow: "0px 0.5px 0px 0px #FFFFFF80 inset, 0px -2px 40px 0px #BB9BFF26, 0px -2px 10px 0px #E9DFFF4D",
      }}
      className="w-full max-w-[360px] bg-[#041424] backdrop-blur-sm border border-[#243241] rounded-[10px] p-6 flex flex-col justify-between transition-colors duration-300 hover:border-[#354659]"
    >
      <div>
        {/* Quote Graphic Asset */}
        <div className="mb-4 relative w-6 h-6">
          <Image 
            src="/Quote.svg" 
            alt="Quote open accent graphic" 
            fill
            className="object-contain"
          />
        </div>

        {/* Testimonial Quote Text Copy */}
        <p className="text-[#C8CACC] text-sm leading-relaxed textFont mb-6 break-words whitespace-normal">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      {/* Author Profile Information Block */}
      <div className="flex items-center justify-between gap-4 mt-auto">
        <div className="min-w-0">
          <h4 className="text-white textFont font-semibold truncate">
            {testimonial.name}
          </h4>
          <p className="text-[#9A9FA0] textFont text-xs truncate mt-0.5">
            {testimonial.title}
          </p>
        </div>

        {/* Circular Avatar Framing */}
        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#243241] shrink-0 bg-slate-900">
          <Image
            src={testimonial.avatar || "/placeholder.svg"}
            alt={`${testimonial.name} profile portrait`}
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}