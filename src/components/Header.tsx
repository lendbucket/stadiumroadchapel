"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-limestone-50/95 backdrop-blur-sm border-b border-limestone-200">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link
            href="/"
            className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-gold-300 rounded-lg"
            aria-label={`${SITE_NAME} home`}
          >
            <Image
              src="/images/logo-dark.png"
              alt={`${SITE_NAME} logo`}
              width={140}
              height={48}
              className="h-10 sm:h-12 w-auto"
              priority
            />
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-body font-medium text-oak-600 hover:text-oak transition-colors rounded-lg hover:bg-limestone-100"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/donate" className="btn-primary ml-3 text-sm py-2">
              Give
            </Link>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <Link href="/donate" className="btn-primary text-sm py-2 px-4">
              Give
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 text-oak-600 hover:text-oak rounded-lg hover:bg-limestone-100 focus:outline-none focus:ring-2 focus:ring-gold-300"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-40 bg-limestone-50">
          <nav className="flex flex-col items-center justify-center h-full gap-6 px-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-2xl font-display font-medium text-oak hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              onClick={() => setMenuOpen(false)}
              className="btn-primary text-lg px-8 py-3 mt-4"
            >
              Give to the Chapel
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
