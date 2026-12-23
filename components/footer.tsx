
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-white border-t border-gray-200">
      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr_1.2fr]">

          {/* Company Info */}

          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/icon.png"
                alt="Greek Root AI logo"
                width={46}
                height={46}
                className="rounded-none object-contain"
              />

              <div>
                <h3 className="text-xl font-bold text-black">
                  Greek Root AI
                </h3>

                <p className="text-xs uppercase tracking-[0.3em] text-green-600">
                  AI Company
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-6 text-gray-600">
              Building intelligent AI solutions for healthcare
              organizations, hospitals, and modern businesses
              through practical automation and streamlined workflows.
            </p>

            <p className="mt-5 text-sm text-gray-700">
              Contact:{" "}
              <a
                href="mailto:contact@greekroot.org"
                className="text-green-700 transition hover:text-green-600"
              >
                contact@greekroot.org
              </a>
            </p>
          </div>

          {/* Company */}

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-800">
              Company
            </h4>

            <div className="mt-6 space-y-3">
              {[
                { label: "Home", href: "/#top" },
                { label: "The Challenge", href: "/#healthcare-challenges" },
                { label: "Services", href: "/#services" },
                { label: "How It Works", href: "/#how-it-works" },
                { label: "Why Greek Root AI", href: "/#why-greek-root-ai" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex items-center justify-between text-sm text-gray-600 transition hover:text-green-600"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>

          {/* Resources */}

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-800">
              Resources
            </h4>

            <div className="mt-6 space-y-3">
              {[
                { label: "About", href: "/about" },
                {
                  label: "Implementation Guides",
                  href: "/resources/guides",
                },
                {
                  label: "Case Workflows",
                  href: "/resources/workflows",
                },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex items-center justify-between text-sm text-gray-600 transition hover:text-green-600"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>

          {/* Industries */}

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-800">
              Industries
            </h4>

            <div className="mt-6 space-y-3">
              {[
                {
                  label: "Clinics",
                  href: "/industries/clinics",
                },
                {
                  label: "Hospitals",
                  href: "/industries/hospitals",
                },
                {
                  label: "Specialty Practices",
                  href: "/industries/specialty-practices",
                },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex items-center justify-between text-sm text-gray-600 transition hover:text-green-600"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>

          {/* Legal & Healthcare */}

          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-800">
              Legal & Healthcare
            </h4>

            <div className="mt-6 space-y-3">
              {[
                {
                  label: "Terms of Service",
                  href: "/terms-of-service",
                },
                {
                  label: "Privacy Policy",
                  href: "/privacy-policy",
                },
                {
                  label: "AI Use Policy",
                  href: "/ai-use-policy",
                },
                {
                  label: "Healthcare Data & Privacy",
                  href: "/healthcare-data-privacy",
                },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex items-center justify-between text-sm text-gray-600 transition hover:text-green-600"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Footer */}

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-gray-200 pt-8 text-sm text-gray-500 md:flex-row">

          <p>
            © {new Date().getFullYear()} Greek Root AI.
            All Rights Reserved.
          </p>

          <Link
            href="/#top"
            className="group flex items-center gap-2 text-gray-600 transition hover:text-green-600"
          >
            Back to Top
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-1" />
          </Link>

        </div>

      </div>
    </footer>
  );
}
