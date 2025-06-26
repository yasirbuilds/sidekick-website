import Image from "next/image";

const companyFeatures = [
  {
    title: "Enterprise Widgets",
    description: "Iframe, popup, and full-page integration options",
    icon: "/Images/C_1.svg",
  },
  {
    title: "White-Label Branding",
    description: "Customize appearance to match your brand",
    icon: "/Images/C_2.svg",
  },
  {
    title: "Commission Integration",
    description: "Monetize trading activity with revenue sharing",
    icon: "/Images/C_3.svg",
  },
  {
    title: "TypeScript SDK",
    description: "Developer-friendly APIs with full type safety",
    icon: "/Images/C_4.svg",
  },
];

export const CompanySection = ({}: {}) => (
  <section className="py-40" id="company-section">
    <div className="container mx-auto px-4 sm:px-6 lg:px-20">
      <h2 className="text-5xl md:text-6xl md:text-center md:w-5/12 mx-auto">
        For Companies & Integration Partners
      </h2>
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {companyFeatures.map((feature) => (
          <div key={feature.title} className="md:text-center">
            <div className="md:w-[75px] md:h-[75px] w-[65px] h-[65px] md:mx-auto flex md:items-center md:justify-center">
              <Image
                src={feature.icon}
                alt={feature.title}
                width={75}
                height={75}
              />
            </div>
            <h4 className="md:mt-8 mt-6 md:text-2xl text-xl text-white">{feature.title}</h4>
            <p className="mt-2 md:w-9/12 mx-auto text-sm text-[#D8D8D8]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
