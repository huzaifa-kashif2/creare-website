import React from "react";
import Image from "next/image";

type ServiceItemProps = {
  number: string;
  title: string;
  description: string;
};

function ServiceItem({ number, title, description }: ServiceItemProps) {
  return (
    <div className="flex items-start gap-5">
      <span className="text-2xl mt-1 font-bold text-white outlined-text-white outlined-text-hover-white shrink-0 selection:bg-transparent select-none">
        {number}
      </span>
      <div>
        <h4 className="font-medium text-xl text-white leading-snug">{title}</h4>
        <p className="mt-2 text-sm leading-relaxed text-[#9A9FA0]">{description}</p>
      </div>
    </div>
  );
}

interface ServicesSectionProps {
  label?: string; // e.g., "OUR SERVICES"
  title: string;
  description: string;
  items: ServiceItemProps[];
  bgColor?: string; // default #041424
}

export default function ServicesSection({
  label = "OUR SERVICES",
  title,
  description,
  items,
  bgColor = "#041424",
}: ServicesSectionProps) {
  // Split the items into two balanced content blocks
  const mid = Math.ceil(items.length / 2);
  const leftItems = items.slice(0, mid);
  const rightItems = items.slice(mid);

  return (
    <section className="py-20 sidePadding transition-colors duration-300" style={{ backgroundColor: bgColor }}>
      {/* Structural Label Element Block */}
      <div className="flex items-center space-x-2 mb-6">
        <span className="text-sm tracking-wider text-[#9A9FA0] uppercase">{label}</span>
        <Image
          src="/line.svg"
          alt="Section line indicator"
          width={100}
          height={10}
          className="object-contain"
        />
      </div>

      {/* Grid Content Distribution Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 items-start">
        {/* Primary Info Header Left block column */}
        <div className="space-y-4">
          <h2 className="text-pretty text-2xl font-semibold leading-tight text-white md:text-3xl">
            {title}
          </h2>
          <p className="text-sm leading-relaxed text-[#9A9FA0] max-w-sm">
            {description}
          </p>
        </div>

        {/* Center Content Data Matrix Grid Column */}
        <div className="flex flex-col gap-10">
          {leftItems.map((item) => (
            <ServiceItem key={item.number} {...item} />
          ))}
        </div>

        {/* Right Content Data Matrix Grid Column */}
        <div className="flex flex-col gap-10">
          {rightItems.map((item) => (
            <ServiceItem key={item.number} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}