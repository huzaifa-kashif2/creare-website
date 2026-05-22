import React from "react";
import Image from "next/image";

interface FeatureItem {
  icon: string;
  title: string;
  description?: string;
}

interface FeatureListSectionProps {
  sectionLabel?: string; // e.g., "OUR SERVICES"
  sectionTitle: string;  // e.g., "Opportunities For Improvement"
  description?: string;
  features: FeatureItem[];
  bgColor?: string;
}

export function FeatureListSection({
  sectionLabel = "OUR SERVICES",
  sectionTitle,
  description = "",
  features,
  bgColor = "#041424",
}: FeatureListSectionProps) {
  return (
    <section className="py-20 sidePadding" style={{ backgroundColor: bgColor }}>
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Left Informational Structural Context */}
        <div className="lg:flex-1 w-full">
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm tracking-wider text-[#9A9FA0] uppercase">
              {sectionLabel}
            </span>
            <Image
              src="/line.svg"
              alt="Section accent line"
              width={100}
              height={10}
              className="object-contain"
            />
          </div>

          <h2 className="text-3xl md:text-4xl text-white font-medium leading-tight">
            {sectionTitle}
          </h2>

          {description && (
            <p className="text-[#C8CACC] text-lg mt-4 leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
        </div>

        {/* Right Feature Matrices Grid Block */}
        <div className="bg-slate-800/30 border border-[#112F57] lg:flex-1 w-full rounded-tr-[80px] overflow-hidden">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex items-center gap-6 p-6 hover:bg-slate-800/50 transition-colors duration-300 ${
                index !== features.length - 1 ? "border-b border-[#112F57]" : ""
              }`}
            >
              {/* Feature Header Context */}
              <div className="flex items-center space-x-4 w-2/5 shrink-0">
                <div className="relative w-11 h-11 shrink-0">
                  <Image
                    src={feature.icon}
                    alt={feature.title}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-white text-sm font-medium leading-snug">
                  {feature.title}
                </h3>
              </div>

              {/* Feature Description Details */}
              {feature.description && (
                <p className="text-[#C8CACC] text-sm leading-relaxed w-3/5">
                  {feature.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}