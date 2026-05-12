import Image from "next/image";

interface InfoSectionProps {
  title: string;
  paragraphs: string[];
  reverse?: boolean; // Optional: reverses layout for variation
  bgColor?: string; // Optional: allows different background colors
  subtitle?: any; // Optional: subtitle text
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
      className={`py-20 sidePadding`}
      style={{ backgroundColor: bgColor }}
    >
      {/* Use flex on md, grid on lg */}
      <div className={`md:flex lg:grid lg:grid-cols-2  gap-6`}>
        {/* Text Section */}
        <div className={reverse ? "md:order-2 lg:order-1" : ""}>
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm tracking-wider text-[#9A9FA0]">
              {title}
            </span>
            <Image
              src="/line.svg"
              alt="line"
              width={100}
              height={10}
              className="object-contain"
            />
          </div>

          <div>
            <div className="text-[#FFC516] text-4xl md:text-5xl mb-2">
              {subtitle[0]}{" "}
            </div>
            <div className="flex">
              <div className="bg-[#FFC51699] text-[#041424] text-4xl md:text-5xl w-[fit-content] ">
                {subtitle[1]}
              </div>
              <div className="w-[10px] bg-[#FFC516] " />
            </div>
          </div>
        </div>

        {/* Paragraph Section */}
        <div className={reverse ? "md:order-1 lg:order-2" : ""}>
          {paragraphs.map((text, index) => (
            <div
              className="border-2 border-[#243241] rounded-2xl p-6 mb-6"
              key={index}
            >
              <p
                dangerouslySetInnerHTML={{ __html: text }}
                className="text-base leading-relaxed text-[#FFFFFF]"
              ></p>
            </div>
          ))}
        </div>

        {/* Image Section */}
        <div
          className={`flex justify-center items-center ${
            reverse ? "lg:justify-start" : "lg:justify-end"
          }`}
        >
          <div className="relative"></div>
        </div>
      </div>
    </section>
  );
}
