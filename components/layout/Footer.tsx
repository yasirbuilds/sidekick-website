import Link from "next/link";
import { Logo } from "../global/logo";
import { Input } from "../ui/input";

export const Footer = () => (
  <footer className="bg-brand-secondary pt-16 pb-8">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Logo />
          <p className="text-[#ECF5FF] fk-reg">
            Built for traders, teams, and future degens. Turn data into alpha
            with AI-powered insights.
          </p>
        </div>
        <div>
          <Link href="mailto:hq@sidekick.com" className="w-[200px]">
            <p className="border-b border-[#ECF5FF] w-[200px] text-[#ECF5FF]">
              hq@sidekick.com
            </p>
          </Link>

          <h4 className="md:text-xl text-white mt-10">Platform</h4>
          <ul className="mt-4 space-y-2.5 text-[#D8D8D8]">
            <li>
              <Link href="#" className="hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white">
                Features
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white">
                Roadmap
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <Link href="tel:1233456789" className="w-[200px]">
            <p className="border-b border-[#ECF5FF] w-[200px] text-[#ECF5FF]">
              Phone: 123 345 6789
            </p>
          </Link>
          <h4 className="text-white md:text-xl mt-10">Resources</h4>
          <ul className="mt-4 space-y-2.5 text-[#D8D8D8]">
            <li>
              <Link href="#" className="hover:text-white">
                Docs
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white">
                API
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white">
                Security
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-white">
                Support
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <Link href="mailto:info@sidekickai.com" className="w-[200px]">
            <p className="border-b border-[#ECF5FF] w-[200px] text-[#ECF5FF]">
              info@sidekickai.com
            </p>
          </Link>

          <h4 className="text-white md:text-xl mt-10">Stay Updated</h4>
          <p className="mt-4 text-[#D8D8D8]">
            Get the latest crypto insights and platform updates.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <Input
              type="email"
              placeholder="Email Address"
              className="border-[1px] border-[#B5D7FF] rounded-full text-[#B5D7FF] text-center"
            />
            <button className="rounded-full py-2 border border-[#B5D7FF] bg-gradient-to-r from-[#21F5FE] via-[#37A1F9] to-[#7045F3]">
              Subscribe Now
            </button>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-white/10 pt-8 text-center text-[#D8D8D8]">
        <p>
          &copy; {new Date().getFullYear()} Sidekick. All rights reserved. Built
          for the future of crypto trading.
        </p>
      </div>
    </div>
  </footer>
);
