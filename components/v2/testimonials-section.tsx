import React from "react";
import Image from "next/image";
import { TestimonialCard } from "./testimonial-card";

const testimonials = [
  {
    id: 1,
    quote:
      "The real-time insights from NeuraFlow's predictive analytics have completely transformed our decision-making process",
    name: "Katie Sims",
    title: "COO of NexaCore Industries",
    avatar: "/assets/testimonial.png",
  },
  {
    id: 2,
    quote:
      "The real-time insights from NeuraFlow's predictive analytics have completely transformed our decision-making process",
    name: "David Elson",
    title: "COO of NexaCore Industries",
    avatar: "/assets/testimonial.png",
  },
  {
    id: 3,
    quote:
      "The real-time insights from NeuraFlow's predictive analytics have completely transformed our decision-making process",
    name: "Bradley Lawlor",
    title: "COO of NexaCore Industries",
    avatar: "/assets/testimonial.png",
  },
  {
    id: 4,
    quote:
      "The real-time insights from NeuraFlow's predictive analytics have completely transformed our decision-making process",
    name: "Stephanie Sharkey",
    title: "COO of NexaCore Industries",
    avatar: "/assets/testimonial.png",
  },
  {
    id: 5,
    quote:
      "The real-time insights from NeuraFlow's predictive analytics have completely transformed our decision-making process",
    name: "Chris Glasser",
    title: "COO of NexaCore Industries",
    avatar: "/assets/testimonial.png",
  },
  {
    id: 6,
    quote:
      "The real-time insights from NeuraFlow's predictive analytics have completely transformed our decision-making process",
    name: "Kathy Pacheco",
    title: "COO of NexaCore Industries",
    avatar: "/assets/testimonial.png",
  },
];

export function TestimonialsSection() {
  // Balanced allocation for dual-scrolling tracks
  const firstRow = testimonials.slice(0, 3);
  const secondRow = testimonials.slice(3, 6);

  return (
    <section className="py-20 bg-[#041424] sidePadding overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm tracking-wider text-[#9A9FA0] uppercase">
              TESTIMONIALS
            </span>
            <Image 
              src="/line.svg" 
              alt="Decorative separator line" 
              width={100} 
              height={10} 
              className="object-contain" 
            />
          </div>
          <h2 className="text-3xl md:text-4xl text-[#FFFFFF] font-medium leading-tight">
            Client Success Stories: Hear What They Say
          </h2>
        </div>

        {/* Infinite Loop Marquee Area */}
        <div className="flex flex-col gap-8 relative">
          
          {/* Ambient Fade Overlays for Edge Masking */}
          <div className="pointer-events-none absolute top-0 left-0 h-full w-32 bg-gradient-to-r from-[#041424] via-[#041424]/70 to-transparent z-10" />
          <div className="pointer-events-none absolute top-0 right-0 h-full w-32 bg-gradient-to-l from-[#041424] via-[#041424]/70 to-transparent z-10" />

          {/* First Row - Moving Left to Right */}
          <div className="relative w-full overflow-hidden select-none">
            <div className="flex gap-6 p-1 w-max animate-scroll-left whitespace-nowrap">
              {[...firstRow, ...firstRow, ...firstRow, ...firstRow].map(
                (testimonial, index) => (
                  <div key={`first-${testimonial.id}-${index}`} className="w-[320px] md:w-[360px]">
                    <TestimonialCard testimonial={testimonial} />
                  </div>
                )
              )}
            </div>
          </div>

          {/* Second Row - Moving Right to Left */}
          <div className="relative w-full overflow-hidden select-none">
            <div className="flex gap-6 p-1 w-max animate-scroll-right whitespace-nowrap">
              {[...secondRow, ...secondRow, ...secondRow, ...secondRow].map(
                (testimonial, index) => (
                  <div key={`second-${testimonial.id}-${index}`} className="w-[320px] md:w-[360px]">
                    <TestimonialCard testimonial={testimonial} />
                  </div>
                )
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}