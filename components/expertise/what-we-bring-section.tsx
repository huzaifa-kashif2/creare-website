import React from "react";
import Image from "next/image";

interface Service {
  title: string;
  src: string;
}

interface ServicesGridSectionProps {
  title: string;
  subtitle: string;
  services: Service[];
  gridCols?: 3 | 4; // Default is 3
}

// Safer static token lookup dictionary for Tailwind compilation stability
const gridLayoutMap = {
  3: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 md:grid-cols-4",
};

export function ServicesGridSection({
  title,
  subtitle,
  services,
  gridCols = 3,
}: ServicesGridSectionProps) {
  return (
    <section className="py-20 bg-[#041424] sidePadding">
      <div>
        {/* Core Header Layout Block */}
        <div className="mb-12">
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm tracking-wider text-[#9A9FA0] uppercase">
              OUR SERVICES
            </span>
            <Image
              src="/line.svg"
              alt="Decorative separator"
              width={100}
              height={10}
              className="object-contain"
            />
          </div>
          <h2 className="text-3xl md:text-4xl text-[#FFFFFF] font-medium leading-tight">
            {title}
          </h2>
          <p className="text-[#C8CACC] text-lg mt-4 max-w-4xl leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Compile-Safe Grid Wrapper */}
        <div className={`grid gap-8 ${gridLayoutMap[gridCols]}`}>
          {services.map((service, index) => (
            <div
              key={index}
              style={{
                boxShadow: `
                  0px 0.5px 0px 0px #FFFFFF80 inset,
                  0px -2px 40px 0px #BB9BFF26,
                  0px -2px 10px 0px #E9DFFF4D
                `,
              }}
              className="bg-[#041424] border border-[#243241] p-6 rounded-[10px] flex flex-col justify-center transition-colors duration-300 hover:border-[#354659]"
            >
              <div className="mb-6 relative w-12 h-12">
                <Image
                  src={service.src}
                  alt={`${service.title} icon`}
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-[#FFFFFF] text-lg font-medium leading-tight">
                {service.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}