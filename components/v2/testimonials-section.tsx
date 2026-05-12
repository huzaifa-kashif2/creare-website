import { FaCircle } from "react-icons/fa";
import { TestimonialCard } from "./testimonial-card";
import Image from "next/image";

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
  const firstRow = testimonials.slice(0, 4);
  const secondRow = testimonials.slice(4, 7);

  return (
    <section className="overflow-hidden relative">
      <div>
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm tracking-wider text-[#9A9FA0]">
              TESTIMONIALS
            </span>
             <Image src="/line.svg" alt="line" width={100} height={10} className="object-contain" />
          </div>
          <h2 className="text-3xl md:text-4xl text-[#FFFFFF] font-medium">
            Client Success Stories: Hear What They Say
          </h2>
        </div>

        {/* First row - moving left to right */}
        <div className="relative mb-8 overflow-hidden">
          {/* Left & right shadows */}
          <div className="pointer-events-none absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-[#041424] via-[#041424]/80 to-transparent z-10"></div>
          <div className="pointer-events-none absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-[#041424] via-[#041424]/80 to-transparent z-10"></div>

          <div className="flex gap-6 p-1 animate-scroll-left whitespace-nowrap">
            {[...firstRow, ...firstRow, ...firstRow].map(
              (testimonial, index) => (
                <TestimonialCard
                  key={`first-${testimonial.id}-${index}`}
                  testimonial={testimonial}
                />
              )
            )}
          </div>
        </div>

        {/* Second row - moving right to left */}
        <div className="relative w-[90%] m-auto overflow-hidden">
          {/* Left & right shadows */}
          <div className="pointer-events-none absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-[#041424] via-[#041424]/80  to-transparent z-10"></div>
          <div className="pointer-events-none absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-[#041424] via-[#041424]/80  to-transparent z-10"></div>

          <div className="flex gap-6 p-1 animate-scroll-right whitespace-nowrap">
            {[...secondRow, ...secondRow, ...secondRow, ...secondRow].map(
              (testimonial, index) => (
                <TestimonialCard
                  key={`second-${testimonial.id}-${index}`}
                  testimonial={testimonial}
                />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
