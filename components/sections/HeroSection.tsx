import { GradientText } from "../global/gradiant-text";

export const HeroSection = () => (
  <section className="relative md:min-h-[120vh] min-h-[100vh] flex items-center">
    <div className="px-4 sm:px-6 lg:px-14 relative fk-reg">
      <h1 className="text-5xl md:text-8xl text-white">
        Sidekick <br />
        <GradientText className="text-5xl md:text-7xl">
          Your Crypto Co-Pilot
        </GradientText>
      </h1>
      <p className="mt-8 text-lg md:text-xl text-white md:w-5/12 md:leading-8">
        Built for traders, teams, and future degens. Turn data into alpha with
        AI-powered insights.
      </p>
      <div className="mt-10 flex gap-4">
        <button className="rounded-full md:px-12 px-4 py-3 border border-[#B5D7FF] bg-gradient-to-r from-[#21F5FE] via-[#37A1F9] to-[#7045F3]">
          Discover More
        </button>
        <button className="rounded-full md:px-12 px-4 py-3 border border-[#B5D7FF]">
          Get Early Access
        </button>
      </div>
    </div>
  </section>
);
