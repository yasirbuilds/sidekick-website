import Image from "next/image";

const beginnerFeatures = [
  {
    title: "AI Crypto Tutor",
    description: "Personalized learning paths and real-time explanations",
    icon: "/Images/C_1.svg",
  },
  {
    title: "Risk Alerts & Tooltips",
    description: "Smart warnings to protect your investments",
    icon: "/Images/B_2.svg",
  },
  {
    title: "Token Research",
    description: "Simplified analysis tools for confident decisions",
    icon: "/Images/B_3.svg",
  },
  {
    title: "Trusted Exchange",
    description: "Curated list of secure and beginner-friendly platforms",
    icon: "/Images/B_4.svg",
  },
];

const BeginnerSection = () => {
  return (
    <section className="pb-20 pt-20 px-4 sm:px-6 lg:px-20 flex flex-col md:flex-row gap-16" id="beginner-section">
      <div className="md:w-[25%]">
        <h2 className="text-5xl md:text-7xl bg-gradient-to-r from-[#21F5FE] via-[#37A1F9] to-[#7045F3] bg-clip-text text-transparent">
          For Crypto Newbies & Beginners
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:w-[75%]">
        {beginnerFeatures.map((feature) => (
          <div key={feature.title} className="">
            <div className="w-[65px] h-[65px] flex items-center justify-center">
              <Image
                src={feature.icon}
                alt={feature.title}
                width={65}
                height={65}
                className=""
              />
            </div>
            <h4 className="md:mt-8 mt-6 md:text-xl text-xl text-white">{feature.title}</h4>
            <p className="mt-2 md:w-12/12 mx-auto text-sm text-[#D8D8D8]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BeginnerSection;
