import Image from "next/image";

type ServiceItemProps = {
  number: string;
  title: string;
  description: string;
};

function ServiceItem({ number, title, description }: ServiceItemProps) {
  return (
    <div className="flex items-start gap-5">
      <span className="text-2xl mt-2 outlined-text-white outlined-text-hover-white font-bold mb-4">
        {number}
      </span>
      <div>
        <h4 className="font-medium text-xl text-[#FFFFFF]">{title}</h4>
        <p className="mt-1 leading-5 text-[#9A9FA0]">{description}</p>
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
  // Split the items into two columns (for balanced layout)
  const mid = Math.ceil(items.length / 2);
  const leftItems = items.slice(0, mid);
  const rightItems = items.slice(mid);

  return (
    <section className="w-full">
      <div className={`py-20 sidePadding`} style={{ backgroundColor: bgColor }}>
        {/* Section Header */}
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-sm tracking-wider text-[#9A9FA0]">{label}</span>
          <Image
            src="/line.svg"
            alt="line"
            width={100}
            height={10}
            className="object-contain"
          />
        </div>

        {/* Content */}
        <div className="grid gap-12 md:grid-cols-3 md:gap-16">
          {/* Left column: title and description */}
          <div>
            <h2 className="text-pretty text-2xl font-semibold leading-tight text-[#FFFFFF] md:text-3xl">
              {title}
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[#9A9FA0]">
              {description}
            </p>
          </div>

          {/* Middle and right columns */}
          <div className="flex flex-col gap-8">
            {leftItems.map((item, index) => (
              <ServiceItem key={index} {...item} />
            ))}
          </div>

          <div className="flex flex-col gap-8">
            {rightItems.map((item, index) => (
              <ServiceItem key={index} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
