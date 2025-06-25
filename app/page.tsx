import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { BrainCircuit, CheckCircle, FileCode, LayoutGrid, Palette, Percent, Search, ShieldAlert } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const SidekickLogo = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center gap-2", className)}>
    <div className="w-8 h-8 bg-gradient-to-br from-brand-accent-blue to-brand-accent-purple flex items-center justify-center rounded-lg">
      <span className="font-bold text-white text-lg">S</span>
    </div>
    <span className="text-2xl font-bold text-white">Sidekick</span>
  </div>
)

const GradientText = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span
    className={cn(
      "bg-gradient-to-r from-brand-accent-blue to-brand-accent-purple bg-clip-text text-transparent",
      className,
    )}
  >
    {children}
  </span>
)

const Header = () => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-brand-background/50 backdrop-blur-sm">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
      <SidekickLogo />
      <nav className="hidden md:flex items-center gap-2 p-1 bg-white/5 border border-white/10 rounded-full">
        <Button variant="ghost" className="rounded-full text-white/80 hover:text-white hover:bg-white/10">
          Features
        </Button>
        <Button variant="ghost" className="rounded-full text-white/80 hover:text-white hover:bg-white/10">
          AI Engine
        </Button>
        <Button variant="ghost" className="rounded-full text-white/80 hover:text-white hover:bg-white/10">
          Security
        </Button>
        <Button variant="ghost" className="rounded-full text-white/80 hover:text-white hover:bg-white/10">
          Docs
        </Button>
      </nav>
      <Button className="bg-gradient-to-r from-brand-accent-blue to-brand-accent-purple text-white font-semibold rounded-full px-6 hover:opacity-90 transition-opacity">
        Try Free Demo
      </Button>
    </div>
  </header>
)

const HeroSection = () => (
  <section className="relative pt-40 pb-20 bg-hero-pattern bg-cover bg-center">
    <div className="absolute inset-0 bg-brand-background/80"></div>
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
      <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
        Sidekick <br />
        <GradientText>Your Crypto Co-Pilot</GradientText>
      </h1>
      <p className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
        Built for traders, teams, and future degens. Turn data into alpha with AI-powered insights.
      </p>
      <div className="mt-10 flex justify-center gap-4">
        <Button
          size="lg"
          className="bg-gradient-to-r from-brand-accent-blue to-brand-accent-purple text-white font-semibold rounded-full px-8 py-6 text-lg hover:opacity-90 transition-opacity"
        >
          Discover More
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="bg-transparent border-2 border-white/20 text-white font-semibold rounded-full px-8 py-6 text-lg hover:bg-white/10 transition-colors"
        >
          Get Early Access
        </Button>
      </div>
    </div>
  </section>
)

const TradingPathSection = () => {
  const paths = [
    {
      title: "Crypto Degens & Day Traders",
      features: ["Meme Token Scanner", "Contract Address Lookup", "Rug Pull AI Alerts"],
      image: "/images/trader-1.png",
    },
    {
      title: "Crypto Newbies & Beginners",
      features: ["AI Crypto Tutor", "Risk Alerts & Tooltips", "Beginner Token Research"],
      image: "/images/trader-2.png",
    },
    {
      title: "Companies & Integration Partners",
      features: ["Enterprise Widgets", "White-Label Branding", "Commission Integration"],
      image: "/images/trader-3.png",
    },
  ]

  return (
    <section className="py-20 bg-wavy-lines bg-no-repeat bg-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Choose <GradientText>Your Trading Path</GradientText>
        </h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {paths.map((path) => (
            <div
              key={path.title}
              className="bg-brand-secondary/50 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden group"
            >
              <div className="relative h-56">
                <Image
                  src={path.image || "/placeholder.svg"}
                  alt={path.title}
                  layout="fill"
                  objectFit="cover"
                  className="group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40"></div>
              </div>
              <div className="p-6 text-left">
                <h3 className="text-2xl font-bold text-white">{path.title}</h3>
                <ul className="mt-4 space-y-2 text-white/60">
                  {path.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-brand-accent-blue" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const FeatureListSection = () => {
  const degenFeatures = [
    { title: "Meme Token Scanner", description: "AI-powered detection of trending meme tokens before they explode" },
    { title: "Contract Address Lookup", description: "Instant contract verification and security analysis" },
    { title: "Rug Pull AI Alerts", description: "Real-time protection against malicious contracts" },
  ]
  const degenFeaturesRight = [
    { title: "Social Sentiment Heatmap", description: "Track community vibes across Twitter, Reddit, and Discord" },
    { title: "Trenchit Reports", description: "AI-generated deep dive analysis on emerging projects" },
    { title: "Exchange Arbitrage Engine", description: "Spot price differences across DEXs and CEXs instantly" },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-4xl md:text-5xl font-bold text-white">
          For <GradientText>Crypto Degens & Day Traders</GradientText>
        </h2>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 items-center gap-12">
          <div className="space-y-10 text-right">
            {degenFeatures.map((feature) => (
              <div key={feature.title}>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="text-white/60 mt-1">{feature.description}</p>
              </div>
            ))}
          </div>
          <div className="relative w-64 h-64 mx-auto">
            <Image src="/images/ethereum-crystal.png" alt="Ethereum Crystal" layout="fill" objectFit="contain" />
          </div>
          <div className="space-y-10 text-left">
            {degenFeaturesRight.map((feature) => (
              <div key={feature.title}>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="text-white/60 mt-1">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const IconFeatureSection = ({
  title,
  features,
  gradientText,
}: { title: string; features: any[]; gradientText: string }) => (
  <section className="py-20 bg-wavy-lines bg-no-repeat bg-center">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-center text-4xl md:text-5xl font-bold text-white">
        {title} <GradientText>{gradientText}</GradientText>
      </h2>
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {features.map((feature) => (
          <div key={feature.title} className="text-center">
            <div className="w-20 h-20 mx-auto bg-brand-secondary border border-white/10 rounded-2xl flex items-center justify-center">
              <feature.icon className="w-10 h-10 text-brand-accent-blue" />
            </div>
            <h3 className="mt-4 text-xl font-semibold text-white">{feature.title}</h3>
            <p className="mt-1 text-white/60">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const AIEngineSection = () => {
  const features = [
    {
      title: "GPT-4 Token Analyzer",
      description: "Advanced natural language processing for comprehensive token analysis",
    },
    { title: "Sentiment Recognition", description: "Real-time emotion analysis across social media and news sources" },
    { title: "Multi-Link Aggregation", description: "Data from CoinGecko, 1inch, DexScreener, and CryptoPanic" },
    { title: "Real-Time Alerts", description: "Instant notifications for market movements and opportunities" },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-16">
          <div className="relative w-full max-w-md h-96 mx-auto">
            <Image src="/images/ai-cube.png" alt="AI Cube" layout="fill" objectFit="contain" />
            <div className="absolute inset-12 flex items-center justify-center">
              <SidekickLogo />
            </div>
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Advanced <GradientText>AI Engine</GradientText>
            </h2>
            <div className="mt-8 space-y-6">
              {features.map((feature) => (
                <div key={feature.title}>
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="text-white/60 mt-1">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const CTASection = () => (
  <section className="relative py-20 overflow-hidden">
    <Image
      src="/images/cloud-1.png"
      alt=""
      width={300}
      height={300}
      className="absolute -bottom-20 -left-20 opacity-50"
    />
    <Image
      src="/images/cloud-2.png"
      alt=""
      width={300}
      height={300}
      className="absolute -top-20 -right-20 opacity-50"
    />
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
      <h2 className="text-4xl md:text-5xl font-bold text-white">
        Turn Data <GradientText>into Alpha</GradientText>
      </h2>
      <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
        Join thousands of traders already using Sidekick to gain unfair advantages in the crypto markets.
      </p>
      <div className="mt-10 flex justify-center gap-4">
        <Button
          size="lg"
          className="bg-gradient-to-r from-brand-accent-blue to-brand-accent-purple text-white font-semibold rounded-full px-8 py-6 text-lg hover:opacity-90 transition-opacity"
        >
          Discover More
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="bg-transparent border-2 border-white/20 text-white font-semibold rounded-full px-8 py-6 text-lg hover:bg-white/10 transition-colors"
        >
          Get Early Access
        </Button>
      </div>
    </div>
  </section>
)

const SupportedBlockchains = () => {
  const logos = [
    { src: "/logos/bitcoin.png", alt: "Bitcoin" },
    { src: "/logos/ethereum.png", alt: "Ethereum" },
    { src: "/logos/uniswap.png", alt: "Uniswap" },
    { src: "/logos/binance.png", alt: "Binance" },
    { src: "/logos/solana.png", alt: "Solana" },
    { src: "/logos/avalanche.png", alt: "Avalanche" },
    { src: "/logos/maker.png", alt: "Maker" },
  ]
  const extendedLogos = [...logos, ...logos] // Duplicate for seamless scroll

  return (
    <div className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-center text-sm font-bold uppercase tracking-widest text-white/50">Supported Blockchains</h3>
        <div className="relative mt-8 w-full overflow-hidden">
          <div className="flex animate-infinite-scroll">
            {extendedLogos.map((logo, index) => (
              <div key={index} className="flex-shrink-0 w-48 flex justify-center items-center">
                <Image
                  src={logo.src || "/placeholder.svg"}
                  alt={logo.alt}
                  width={100}
                  height={40}
                  className="opacity-40"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const Footer = () => (
  <footer className="bg-brand-secondary border-t border-white/10 pt-16 pb-8">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-4">
          <SidekickLogo />
          <p className="text-white/60">
            Built for traders, teams, and future degens. Turn data into alpha with AI-powered insights.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white">Platform</h4>
          <ul className="mt-4 space-y-2">
            <li>
              <Link href="#" className="text-white/60 hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="#" className="text-white/60 hover:text-white">
                Features
              </Link>
            </li>
            <li>
              <Link href="#" className="text-white/60 hover:text-white">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="#" className="text-white/60 hover:text-white">
                Roadmap
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white">Resources</h4>
          <ul className="mt-4 space-y-2">
            <li>
              <Link href="#" className="text-white/60 hover:text-white">
                Docs
              </Link>
            </li>
            <li>
              <Link href="#" className="text-white/60 hover:text-white">
                API
              </Link>
            </li>
            <li>
              <Link href="#" className="text-white/60 hover:text-white">
                Security
              </Link>
            </li>
            <li>
              <Link href="#" className="text-white/60 hover:text-white">
                Support
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white">Stay Updated</h4>
          <p className="mt-4 text-white/60">Get the latest crypto insights and platform updates.</p>
          <div className="mt-4 flex gap-2">
            <Input type="email" placeholder="Email Address" className="bg-white/5 border-white/20 rounded-full" />
            <Button className="bg-gradient-to-r from-brand-accent-blue to-brand-accent-purple text-white font-semibold rounded-full px-4 hover:opacity-90 transition-opacity">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-white/10 pt-8 text-center text-white/50">
        <p>&copy; {new Date().getFullYear()} Sidekick. All rights reserved. Built for the future of crypto trading.</p>
      </div>
    </div>
  </footer>
)

export default function Home() {
  const newbieFeatures = [
    {
      title: "AI Crypto Tutor",
      description: "Personalized learning paths and real-time explanations",
      icon: BrainCircuit,
    },
    { title: "Risk Alerts & Tooltips", description: "Smart warnings to protect your investments", icon: ShieldAlert },
    { title: "Token Research", description: "Simplified analysis tools for confident decisions", icon: Search },
    {
      title: "Trusted Exchange",
      description: "Curated list of secure and beginner-friendly platforms",
      icon: CheckCircle,
    },
  ]

  const partnerFeatures = [
    { title: "Enterprise Widgets", description: "Iframe, popup, and full-page integration options", icon: LayoutGrid },
    { title: "White-Label Branding", description: "Customize appearance to match your brand", icon: Palette },
    { title: "Commission Integration", description: "Monetize trading activity with revenue sharing", icon: Percent },
    { title: "TypeScript SDK", description: "Developer-friendly APIs with full type safety", icon: FileCode },
  ]

  return (
    <div className="bg-brand-background text-white">
      <Header />
      <main>
        <HeroSection />
        <TradingPathSection />
        <FeatureListSection />
        <IconFeatureSection title="For" gradientText="Crypto Newbies & Beginners" features={newbieFeatures} />
        <IconFeatureSection title="For" gradientText="Companies & Integration Partners" features={partnerFeatures} />
        <AIEngineSection />
        <CTASection />
        <SupportedBlockchains />
      </main>
      <Footer />
    </div>
  )
}
