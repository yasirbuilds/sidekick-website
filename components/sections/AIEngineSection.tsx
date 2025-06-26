import Image from "next/image";

const features = [
  {
    title: "GPT-4 Token Analyzer",
    description:
      "Advanced natural language processing for comprehensive token analysis",
  },
  {
    title: "Sentiment Recognition",
    description:
      "Real-time emotion analysis across social media and news sources",
  },
  {
    title: "Multi-Link Aggregation",
    description: "Data from CoinGecko, 1inch, DexScreener, and CryptoPanic",
  },
  {
    title: "Real-Time Alerts",
    description: "Instant notifications for market movements and opportunities",
  },
];

export const AIEngineSection = () => {
  return (
    <section className="pb-28 md:pt-48 pt-16" id="ai-engine-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-16">
        <div className="flex flex-col-reverse md:flex-row items-center md:gap-16">
          <div className="relative md:w-[60%] md:h-[700px] h-[500px] hidden md:block">
            <Image
              src="/Images/AI.png"
              alt="AI Cube"
              width={800}
              height={600}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="md:w-[40%]">
            <h2 className="text-5xl md:text-7xl bg-gradient-to-r from-[#21F5FE] via-[#37A1F9] to-[#7045F3] bg-clip-text text-transparent">
              Advanced AI Engine
            </h2>
             <div className="relative md:w-[60%] md:h-[700px] h-[500px] md:hidden">
            <Image
              src="/Images/AI.png"
              alt="AI Cube"
              width={800}
              height={600}
              className="w-full h-full object-contain"
            />
          </div>
            <div className="md:mt-8 space-y-10">
              {features.map((feature) => (
                <div key={feature.title}>
                  <h4 className="text-xl text-white">
                    {feature.title}
                  </h4>
                  <p className="text-[#D8D8D8] text-sm mt-1">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
