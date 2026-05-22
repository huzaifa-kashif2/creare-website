import React from "react";
import Image from "next/image";

interface AchievementItem {
  number: string;
  description: string;
}

interface OurClientHaveProps {
  title: string;
  items: AchievementItem[];
  gridCols?: 3 | 4; // Default is 3
}

// Compile-safe lookup map for static Tailwind analysis
const gridLayoutMap = {
  3: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 md:grid-cols-4",
};

export function OurClientHave({
  title,
  items,
  gridCols = 3,
}: OurClientHaveProps) {
  return (
    <section className="py-20 bg-[#041424] sidePadding">
      <div>
        {/* Core Block Header */}
        <div className="mb-12">
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm tracking-wider text-[#9A9FA0] uppercase">
              ACHIEVEMENTS
            </span>
            <Image
              src="/line.svg"
              alt="Section divider line"
              width={100}
              height={10}
              className="object-contain"
            />
          </div>
          <h2 className="text-3xl md:text-4xl text-[#FFFFFF] font-medium leading-tight">
            {title}
          </h2>
        </div>

        {/* Compile-Safe Fluid Grid Wrapper */}
        <div className={`grid gap-8 ${gridLayoutMap[gridCols]}`}>
          {items.map((service, index) => (
            <div
              key={index}
              style={{
                boxShadow: `
                  0px 0.5px 0px 0px #FFFFFF80 inset,
                  0px -2px 40px 0px #BB9BFF26,
                  0px -2px 10px 0px #E9DFFF4D
                `,
              }}
              className="bg-[#041424] border border-[#243241] p-10 rounded-[10px] flex flex-col justify-center items-center text-center transition-colors duration-300 hover:border-[#354659]"
            >
              <h3 className="text-[#FFFFFF] font-bold text-3xl mb-4 leading-tight">
                {service.number}
              </h3>
              <p className="text-[#FFFFFF] text-lg font-medium leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}