import Image from "next/image";
import Marquee from "react-fast-marquee";

const logos = [
  { src: "/Images/Crypto_1.svg", alt: "Bitcoin" },
  { src: "/Images/Crypto_2.svg", alt: "Ethereum" },
  { src: "/Images/Crypto_3.svg", alt: "Uniswap" },
  { src: "/Images/Crypto_4.svg", alt: "Binance" },
  { src: "/Images/Crypto_5.svg", alt: "Solana" },
  { src: "/Images/Crypto_6.svg", alt: "Avalanche" },
  { src: "/Images/Crypto_7.svg", alt: "Maker" },
];

export const BlockchainSection = () => {
  return (
    <div className="pt-12 pb-24">
      <h3 className="text-center text-2xl text-white">Supported Blockchains</h3>
      <div className="mt-8">
        <Marquee speed={50} gradient={false} pauseOnHover={true}>
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-48 flex justify-center items-center mx-4"
            >
              <Image src={logo.src} alt={logo.alt} width={100} height={40} />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
};
