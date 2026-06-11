import Link from "next/link";
import Image from "next/image";
import {
  SITE_NAME,
  ADDRESS,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  FOOTER_LINKS,
  INDEPENDENCE_LINE,
} from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-oak text-limestone-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label={`${SITE_NAME} home`}>
              <Image
                src="/images/logo-light.png"
                alt={`${SITE_NAME} logo`}
                width={140}
                height={48}
                className="h-10 w-auto mb-4"
              />
            </Link>
            <address className="not-italic text-sm text-limestone-300 leading-relaxed">
              {ADDRESS.street}
              <br />
              {ADDRESS.city}, {ADDRESS.state} {ADDRESS.zip}
            </address>
            <a
              href={`tel:+1${CONTACT_PHONE.replace(/-/g, "")}`}
              className="text-sm text-limestone-300 hover:text-gold-300 transition-colors mt-2 block"
            >
              {CONTACT_PHONE}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-sm text-limestone-300 hover:text-gold-300 transition-colors mt-1 block"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-limestone-100 uppercase tracking-wider mb-4">
              Chapel
            </h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.chapel.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-limestone-300 hover:text-gold-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-limestone-100 uppercase tracking-wider mb-4">
              Connect
            </h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.connect.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-limestone-300 hover:text-gold-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-limestone-100 uppercase tracking-wider mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-limestone-300 hover:text-gold-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-oak-600">
          <p className="text-xs text-limestone-400 leading-relaxed max-w-2xl">
            {INDEPENDENCE_LINE}
          </p>
          <p className="text-xs text-limestone-400 mt-4">
            &copy; {currentYear} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
