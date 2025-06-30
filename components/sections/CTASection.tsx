import Image from "next/image";

export const CTASection = () => (
  <section className="relative pt-32 pb-20 overflow-hidden">
    <div className="md:w-[130px] md:h-[130px] w-[50px] h-[50px] absolute top-0 left-0">
      <Image src="/Images/Cloud_2.png" alt="" width={130} height={130} />
    </div>
    <div className="md:w-[130px] md:h-[130px] w-[50px] h-[50px] absolute md:bottom-20 bottom-6 right-0">
      <Image src="/Images/Cloud_1.png" alt="" width={130} height={130} />
    </div>
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 md:text-center relative">
      <h2 className="text-4xl md:text-6xl text-white">Turn Data into Alpha</h2>
      <p className="mt-6 text-lg text-[#ECF5FF] max-w-2xl mx-auto fk-reg">
        Join thousands of traders already using Sidekick to gain unfair
        advantages in the crypto markets.
      </p>
      <div className="mt-10 flex md:justify-center gap-4">
        <button className="rounded-full md:px-12 px-4 py-3 border border-[#B5D7FF] bg-gradient-to-r from-[#21F5FE] via-[#37A1F9] to-[#7045F3]">
          Discover More
        </button>
        <button className="rounded-full md:px-12 px-4 py-3 border border-[#B5D7FF] text-[#B5D7FF]">
          Get Early Access
        </button>
      </div>
    </div>
  </section>
);
