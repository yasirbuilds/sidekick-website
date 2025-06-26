'use client';

import { useState } from "react";
import { Logo } from "../global/logo";
import { Button } from "../ui/button";
import Link from "next/link";

export const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 text-white bg-brand-background/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2 py-1 px-8 bg-[#000B38]/50 border border-[#B5D7FF] rounded-full fk-reg">
            <Link href="#trading-path-section">
              <Button variant="ghost" className="rounded-full hover:bg-white/10">
                Trading Paths
              </Button>
            </Link>
            <Link href="#feature-list-section">
              <Button variant="ghost" className="rounded-full hover:bg-white/10">
                Features
              </Button>
            </Link>
            <Link href="#beginner-section">
              <Button variant="ghost" className="rounded-full hover:bg-white/10">
                For Beginners
              </Button>
            </Link>
            <Link href="#company-section">
              <Button variant="ghost" className="rounded-full hover:bg-white/10">
                For Companies
              </Button>
            </Link>
            <Link href="#ai-engine-section">
              <Button variant="ghost" className="rounded-full hover:bg-white/10">
                AI Engine
              </Button>
            </Link>
          </nav>

          {/* Desktop Button */}
          <button className="hidden md:block rounded-full px-12 py-3 border border-[#B5D7FF] bg-gradient-to-r from-[#21F5FE] via-[#37A1F9] to-[#7045F3] fk-reg">
            Try Free Demo
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md hover:bg-white/10 transition-colors"
            aria-label="Toggle mobile menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Menu Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-[#000B38] border-l border-[#B5D7FF] z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Close Button */}
          <div className="flex justify-end p-4">
            <button
              onClick={closeMobileMenu}
              className="p-2 rounded-md hover:bg-white/10 transition-colors text-white"
              aria-label="Close mobile menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex flex-col gap-4 px-6 py-4">
            <Link href="#trading-path-section" onClick={closeMobileMenu}>
              <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10 fk-reg">
                Trading Paths
              </Button>
            </Link>
            <Link href="#feature-list-section" onClick={closeMobileMenu}>
              <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10 fk-reg">
                Features
              </Button>
            </Link>
            <Link href="#beginner-section" onClick={closeMobileMenu}>
              <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10 fk-reg">
                For Beginners
              </Button>
            </Link>
            <Link href="#company-section" onClick={closeMobileMenu}>
              <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10 fk-reg">
                For Companies
              </Button>
            </Link>
            <Link href="#ai-engine-section" onClick={closeMobileMenu}>
              <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10 fk-reg">
                AI Engine
              </Button>
            </Link>
          </nav>

          {/* Mobile CTA Button */}
          <div className="mt-auto p-6">
            <button 
              onClick={closeMobileMenu}
              className="w-full rounded-full px-6 py-3 border border-[#B5D7FF] bg-gradient-to-r from-[#21F5FE] via-[#37A1F9] to-[#7045F3] text-white fk-reg"
            >
              Try Free Demo
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
