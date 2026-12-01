"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@workspace/ui/lib/utils";
import BrandLogo from "@/components/BrandLogo";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full",
        "h-16",
        "transition-all duration-300",
        isScrolled
          ? "bg-[var(--color-background)]/95 backdrop-blur-md border-b border-[var(--color-border)]"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
        {/* 3-Column Fixed Nav Structure */}
        <div className="flex h-full items-center justify-between">
          {/* Column 1: Left - ANB Brand Logo + Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-3 lg:gap-4 flex-shrink-0"
            aria-label="A.N. Brothers Home"
          >
            <BrandLogo size="md" showTagline={false} variant="navbar" />
          </Link>

          {/* Column 2: Center - Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 lg:gap-8 flex-1 justify-center">
            <Link
              href="/services"
              className="text-sm font-medium text-[var(--color-primary-ink-muted)] uppercase tracking-[0.05em] transition-colors hover:text-[var(--color-primary-ink)] whitespace-nowrap"
            >
              Services
            </Link>
            <Link
              href="/fleet"
              className="text-sm font-medium text-[var(--color-primary-ink-muted)] uppercase tracking-[0.05em] transition-colors hover:text-[var(--color-primary-ink)] whitespace-nowrap"
            >
              Fleet & Machinery
            </Link>
            <Link
              href="/clients"
              className="text-sm font-medium text-[var(--color-primary-ink-muted)] uppercase tracking-[0.05em] transition-colors hover:text-[var(--color-primary-ink)] whitespace-nowrap"
            >
              Clients & Proof
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-[var(--color-primary-ink-muted)] uppercase tracking-[0.05em] transition-colors hover:text-[var(--color-primary-ink)] whitespace-nowrap"
            >
              About
            </Link>
          </nav>

          {/* Column 3: Right - Contact link + Primary CTA */}
          <div className="flex items-center gap-4 lg:gap-6 flex-shrink-0">
            <Link
              href="/contact"
              className="hidden lg:flex h-10 px-5 rounded-full bg-[var(--color-surface-muted)] text-sm font-medium text-[var(--color-primary-ink)] uppercase tracking-[0.06em] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-surface)] whitespace-nowrap"
            >
              Contact
            </Link>
            <Link
              href="/contact"
              className="whitespace-nowrap rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors flex items-center justify-center"
            >
              Request Site Quote
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-[var(--color-primary-ink)]"
              aria-label="Toggle menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {mobileMenuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "lg:static lg:shadow-none lg:border-none lg:bg-transparent lg:backdrop-blur-none",
            "lg:hidden",
            "absolute inset-x-0 top-full border-b border-[var(--color-border)] bg-[var(--color-background)]/95 backdrop-blur-md shadow-lg",
            "transition-all duration-300",
            mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[-100%] pointer-events-none"
          )}
        >
          <nav className="flex flex-col p-6 gap-4">
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-[var(--color-primary-ink)]"
            >
              Services
            </Link>
            <Link
              href="/fleet"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-[var(--color-primary-ink)]"
            >
              Fleet & Machinery
            </Link>
            <Link
              href="/clients"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-[var(--color-primary-ink)]"
            >
              Clients & Proof
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-[var(--color-primary-ink)]"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 h-10 px-5 rounded-full bg-[var(--color-surface-muted)] text-sm font-medium text-[var(--color-primary-ink)] uppercase tracking-[0.06em] flex items-center justify-center"
            >
              Contact
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="h-10 px-5 rounded-full bg-[var(--color-primary)] text-sm font-semibold text-[var(--color-background)] uppercase tracking-[0.06em] flex items-center justify-center"
            >
              Request Site Quote
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}