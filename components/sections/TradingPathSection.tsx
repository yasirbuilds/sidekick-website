import { GradientText } from "../global/gradiant-text";

const paths = [
  {
    title: "Crypto Degens & Day Traders",
    features: [
      "Meme Token Scanner",
      "Contract Address Lookup",
      "Rug Pull AI Alerts",
    ],
    image: "/Images/Tp_1.png",
  },
  {
    title: "Crypto Newbies & Beginners",
    features: [
      "AI Crypto Tutor",
      "Risk Alerts & Tooltips",
      "Beginner Token Research",
    ],
    image: "/Images/Tp_2.png",
  },
  {
    title: "Companies & Integration Partners",
    features: [
      "Enterprise Widgets",
      "White-Label Branding",
      "Commission Integration",
    ],
    image: "/Images/Tp_3.png",
  },
];

const TradingPathSection = () => {
  return (
    <section className="pl-4 pr-4 sm:pl-6 lg:pl-40 lg:pr-28 fk-reg mt-[200px] md:mb-[50px] mb-[100px]" id="trading-path-section">
      <h2 className="text-5xl md:text-7xl bg-gradient-to-r from-[#21F5FE] via-[#37A1F9] to-[#7045F3] bg-clip-text text-transparent">
        Choose
        <br />
        <GradientText>Your Trading Path</GradientText>
      </h2>
      <div className="flex flex-col md:flex-row md:gap-10 gap-6 mt-20 lg:pl-28">
        {paths.map((path, index) => (
          <div
            key={index}
            className={`border-[1px] border-[#1FA5FD] pl-6 pb-6 md:h-[500px] h-[500px] flex flex-col justify-end ${
              index === 1 ? "md:mt-20" : ""
            } ${index === 2 ? "md:mt-40" : ""}`}
            style={{
              backgroundImage: `url(${path.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <h3 className="text-3xl text-white md:w-10/12">{path.title}</h3>
            <ul className="mt-5 space-y-2 text-white">
              {path.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TradingPathSection;
