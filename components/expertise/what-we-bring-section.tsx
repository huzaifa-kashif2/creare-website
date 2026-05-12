import Image from "next/image";

interface Service {
  title: string;
  src: string;
}

interface ServicesGridSectionProps {
  title: string;
  subtitle: string;
  services: Service[];
  gridCols?: 3 | 4; // Default 3
}

export function ServicesGridSection({
  title,
  subtitle,
  services,
  gridCols = 3,
}: ServicesGridSectionProps) {
  return (
    <section className="py-20 bg-[#041424] sidePadding">
      <div>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm tracking-wider text-[#9A9FA0]">
              OUR SERVICES
            </span>
            <Image
              src="/line.svg"
              alt="line"
              width={100}
              height={10}
              className="object-contain"
            />
          </div>
          <h2 className="text-3xl md:text-4xl text-[#FFFFFF] font-medium">
            {title}
          </h2>
          <div className="text-[#C8CACC] text-lg mb-12 max-w-4xl mt-4">
            {subtitle}
          </div>
        </div>

        {/* Dynamic Grid */}
        <div
          className={`grid gap-8 ${
            gridCols === 4
              ? "md:grid-cols-4 sm:grid-cols-2"
              : "md:grid-cols-3 sm:grid-cols-2"
          }`}
        >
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
              className="bg-[#041424] border p-6 rounded-[10px] flex justify-center flex-col transition-colors"
            >
              <div className="mb-6">
                <Image
                  src={service.src}
                  alt={service.title}
                  width={48}
                  height={48}
                  className="w-12 h-12"
                />
              </div>
              <h3 className="text-[#FFFFFF] text-lg font-medium mb-4 leading-tight">
                {service.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
