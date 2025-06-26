import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProvider } from "./context/ScrollContext";

export const metadata: Metadata = {
  title: "Sidekick - AI-Powered Crypto Trading Platform",
  description:
    "Built for traders, teams, and future degens. Turn data into alpha with AI-powered insights. Advanced crypto trading platform with blockchain integration.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[url('/Images/BG_Img_.webp')] bg-center bg-no-repeat bg-cover">
        <ScrollProvider>
          <Header />
          {children}
          <Footer />
        </ScrollProvider>
      </body>
    </html>
  );
}
