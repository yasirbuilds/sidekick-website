import Image from "next/image";

const degenFeatures = [
  {
    title: "Meme Token Scanner",
    description:
      "AI-powered detection of trending meme tokens before they explode",
  },
  {
    title: "Contract Address Lookup",
    description: "Instant contract verification and security analysis",
  },
  {
    title: "Rug Pull AI Alerts",
    description: "Real-time protection against malicious contracts",
  },
];

const degenFeaturesRight = [
  {
    title: "Social Sentiment Heatmap",
    description: "Track community vibes across Twitter, Reddit, and Discord",
  },
  {
    title: "Trenchit Reports",
    description: "AI-generated deep dive analysis on emerging projects",
  },
  {
    title: "Exchange Arbitrage Engine",
    description: "Spot price differences across DEXs and CEXs instantly",
  },
];

export const FeatureListSection = () => {
  return (
    <section className="py-40 text-white fk-reg" id="feature-list-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl md:text-6xl md:text-center md:w-5/12 mx-auto">
          For Crypto Degens & Day Traders
        </h2>
        <div className="mt-28 grid grid-cols-1 md:grid-cols-3 items-center gap-12">
          <div className="md:space-y-16 space-y-16 md:text-right">
            {degenFeatures.map((feature) => (
              <div key={feature.title} className="flex flex-col md:items-end">
                <h3 className="md:text-3xl text-2xl">{feature.title}</h3>
                <p className="text-[#ECF5FF] mt-1 md:w-8/12">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
          <div className="relative md:w-[450px] w-full md:h-[550px] h-[450px] mx-auto hidden md:block">
            <Image
              src="/Images/Eth_Img.png"
              alt="Ethereum Crystal"
              layout="fill"
              objectFit="contain"
            />
          </div>
          <div className="md:space-y-16 space-y-16 text-left">
            {degenFeaturesRight.map((feature) => (
              <div key={feature.title}>
                <h3 className="md:text-3xl text-2xl">{feature.title}</h3>
                <p className="text-[#ECF5FF] mt-1 md:w-8/12">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
          <div className="relative md:w-[450px] w-full md:h-[550px] h-[550px] mx-auto md:hidden">
            <Image
              src="/Images/Eth_Img.png"
              alt="Ethereum Crystal"
              layout="fill"
              objectFit="contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
