import React from "react";
import Image from "next/image";

interface InfoSectionProps {
  title: string;
  paragraphs: string[];
  reverse?: boolean; // Reverses layout grid sections on large displays
  bgColor?: string;   // Custom background fill color overrides
  subtitle: [string, string]; // Strict tuple containing two strings for the stacked header
}

export function HealthcareSection({
  title,
  paragraphs,
  reverse = false,
  bgColor = "#041424",
  subtitle,
}: InfoSectionProps) {
  return (
    <section
      className="py-20 sidePadding"
      style={{ backgroundColor: bgColor }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Text & Title Wrapper Section */}
        <div className={`flex flex-col space-y-6 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-sm tracking-wider text-[#9A9FA0] uppercase">
                {title}
              </span>
              <Image
                src="/line.svg"
                alt="Section accent divider"
                width={100}
                height={10}
                className="object-contain"
              />
            </div>

            <div className="flex flex-col space-y-2">
              <h2 className="text-[#FFC516] text-4xl md:text-5xl font-bold leading-tight">
                {subtitle[0]}
              </h2>
              <div className="flex items-stretch">
                <div className="bg-[#FFC51699] text-[#041424] text-3xl md:text-4xl font-bold px-4 py-1 max-w-max">
                  {subtitle[1]}
                </div>
                <div className="w-[6px] bg-[#FFC516]" />
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Context Paragraph Stream */}
        <div className={`flex flex-col space-y-6 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
          {paragraphs.map((text, index) => (
            <div
              className="border-2 border-[#243241] rounded-2xl p-6 transition-colors hover:border-[#2d3d4f]"
              key={index}
            >
              <p
                dangerouslySetInnerHTML={{ __html: text }}
                className="text-base leading-relaxed text-[#FFFFFF]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}