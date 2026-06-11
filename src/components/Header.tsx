"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-limestone-50/95 backdrop-blur-sm border-b border-limestone-200">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link
            href="/"
            className="flex items-center gap-3 flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-gold-300 rounded-lg"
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

          <div className="hidden lg:flex items-center gap-0.5" ref={dropdownRef}>
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div key={link.href} className="relative">
                  <button
                    onClick={() =>
                      setDropdownOpen(dropdownOpen === link.href ? null : link.href)
                    }
                    className="px-3 py-2 text-sm font-body font-medium text-oak-600 hover:text-oak transition-colors rounded-lg hover:bg-limestone-100 inline-flex items-center gap-1"
                    aria-expanded={dropdownOpen === link.href}
                  >
                    {link.label}
                    <svg
                      className={`w-3.5 h-3.5 transition-transform ${
                        dropdownOpen === link.href ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {dropdownOpen === link.href && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-limestone-200 py-1 z-50">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setDropdownOpen(null)}
                          className="block px-4 py-2.5 text-sm font-body text-oak-600 hover:text-oak hover:bg-limestone-50 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-sm font-body font-medium text-oak-600 hover:text-oak transition-colors rounded-lg hover:bg-limestone-100"
                >
                  {link.label}
                </Link>
              )
            )}
            <Link href="/donate" className="btn-primary ml-3 text-sm py-2">
              Give
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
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
        <div className="lg:hidden fixed inset-0 top-16 z-40 bg-limestone-50 overflow-y-auto">
          <nav className="flex flex-col items-center justify-center min-h-full gap-5 px-4 py-8">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div key={link.href} className="flex flex-col items-center gap-3">
                  <span className="text-xl font-display font-medium text-oak-400 uppercase tracking-wider text-xs">
                    {link.label}
                  </span>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-xl font-display font-medium text-oak hover:text-gold transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-xl font-display font-medium text-oak hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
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
