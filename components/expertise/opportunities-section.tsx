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
    <section className={`py-20 sidePadding`} style={{ backgroundColor: bgColor }}>
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Section */}
        <div className="mb-8 lg:w-1/2">
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm tracking-wider text-[#9A9FA0]">
              {sectionLabel}
            </span>
            <Image
              src="/line.svg"
              alt="divider line"
              width={100}
              height={10}
              className="object-contain"
            />
          </div>

          <h2 className="text-3xl md:text-4xl text-white font-medium">
            {sectionTitle}
          </h2>

          {description && (
            <p className="text-[#C8CACC] text-lg mb-12 max-w-3xl mt-4 leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Right Section */}
<div className="bg-slate-800/30 border border-[#112F57] lg:w-1/2 rounded-tr-[80px] overflow-hidden">
  {features.map((feature, index) => (
    <div
      key={index}
      className={`flex items-center gap-10  p-6 hover:bg-slate-800/50 transition-all duration-300 ${
        index !== features.length - 1 ? 'border-b border-[#112F57]' : ''
      }`}
    >
      <div className="flex items-center space-x-4 w-[40%] ">
      <Image
        src={feature.icon}
        alt={feature.title}
        width={44}
        height={44}
        className="object-contain"
      />
        <p className="text-white text-sm leading-relaxed">{feature.title}</p>
        </div>
      <p className="text-[#C8CACC] text-sm leading-relaxed w-[60%] ">{feature.description}</p>
    </div>
  ))}
</div>


      </div>
    </section>
  );
}
