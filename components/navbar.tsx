"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const industries = [
  { href: "/industries/clinics", label: "Clinics", note: "Intake, scheduling & billing ops" },
  { href: "/industries/hospitals", label: "Hospitals", note: "Prior auth & multi-dept routing" },
  { href: "/industries/specialty-practices", label: "Specialty Practices", note: "Custom RCM & paperwork relief" },
]

const resources = [
  { href: "/about", label: "About", note: "Our mission & healthcare focus" },
  { href: "/resources/guides", label: "Implementation Guides", note: "Step-by-step workflow playbooks" },
  { href: "/resources/workflows", label: "Case Workflows", note: "Real clinic automation setups" },
]

export function Navbar() {
  const pathname = usePathname()

  const [open, setOpen] = useState(false)
  const [industriesOpen, setIndustriesOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false)
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setIndustriesOpen(false)
    setResourcesOpen(false)
  }, [pathname])

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)

  const industriesActive = pathname === "/industries" || pathname.startsWith("/industries/")
  const resourcesActive =
    pathname === "/resources" ||
    pathname.startsWith("/resources/") ||
    pathname === "/about"

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-200",
        scrolled
          ? "border-neutral-200/90 bg-white/95 shadow-[0_6px_24px_rgba(15,23,42,0.05)] backdrop-blur-md"
          : "border-neutral-200/70 bg-white/90 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Clean Logo */}
        <Link href="/" className="group flex shrink-0 items-center gap-2">
          <Image
            src="/icon.png"
            alt="Greek Root AI logo"
            width={36}
            height={36}
            className="h-7 w-7 rounded-none object-contain transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9"
            priority
          />
          <span className="whitespace-nowrap text-sm font-semibold tracking-tight text-neutral-950 sm:text-base">
            Greek Root <span className="text-emerald-700">AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <Link
            href="/services"
            aria-current={isActive("/services") ? "page" : undefined}
            className={cn(
              "rounded-[2px] px-3.5 py-2 text-sm font-medium transition-colors",
              isActive("/services")
                ? "bg-emerald-50 text-emerald-800"
                : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
            )}
          >
            Services
          </Link>

          {/* Industries hover dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIndustriesOpen(true)}
            onMouseLeave={() => setIndustriesOpen(false)}
          >
            <Link
              href="/industries"
              aria-expanded={industriesOpen}
              aria-current={industriesActive ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-1 rounded-[2px] px-3.5 py-2 text-sm font-medium transition-colors",
                industriesActive
                  ? "bg-emerald-50 text-emerald-800"
                  : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
              )}
            >
              <span>Industries</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  industriesOpen && "rotate-180"
                )}
              />
            </Link>

            <AnimatePresence>
              {industriesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute left-0 top-full pt-2"
                >
                  <div className="w-72 rounded-[4px] border border-neutral-200 bg-white p-1.5 shadow-[0_14px_36px_rgba(15,23,42,0.10)]">
                    {industries.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group flex flex-col rounded-[2px] px-3.5 py-2.5 transition-colors hover:bg-emerald-50/70"
                      >
                        <span className="flex items-center justify-between text-sm font-medium text-neutral-900 group-hover:text-emerald-800">
                          {item.label}
                          <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </span>
                        <span className="text-xs text-neutral-500">{item.note}</span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/how-it-works"
            aria-current={isActive("/how-it-works") ? "page" : undefined}
            className={cn(
              "rounded-[2px] px-3.5 py-2 text-sm font-medium transition-colors",
              isActive("/how-it-works")
                ? "bg-emerald-50 text-emerald-800"
                : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
            )}
          >
            How It Works
          </Link>

          {/* Resources hover dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <Link
              href="/resources"
              aria-expanded={resourcesOpen}
              aria-current={resourcesActive ? "page" : undefined}
              className={cn(
                "inline-flex items-center gap-1 rounded-[2px] px-3.5 py-2 text-sm font-medium transition-colors",
                resourcesActive
                  ? "bg-emerald-50 text-emerald-800"
                  : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
              )}
            >
              <span>Resources</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  resourcesOpen && "rotate-180"
                )}
              />
            </Link>

            <AnimatePresence>
              {resourcesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute left-0 top-full pt-2"
                >
                  <div className="w-72 rounded-[4px] border border-neutral-200 bg-white p-1.5 shadow-[0_14px_36px_rgba(15,23,42,0.10)]">
                    {resources.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group flex flex-col rounded-[2px] px-3.5 py-2.5 transition-colors hover:bg-emerald-50/70"
                      >
                        <span className="flex items-center justify-between text-sm font-medium text-neutral-900 group-hover:text-emerald-800">
                          {item.label}
                          <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </span>
                        <span className="text-xs text-neutral-500">{item.note}</span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/security-faq"
            aria-current={isActive("/security-faq") ? "page" : undefined}
            className={cn(
              "rounded-[2px] px-3.5 py-2 text-sm font-medium transition-colors",
              isActive("/security-faq")
                ? "bg-emerald-50 text-emerald-800"
                : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
            )}
          >
            Security & FAQ
          </Link>
        </nav>

        {/* Desktop Square CTA */}
        <div className="hidden items-center lg:flex">
          <Link
            href="/request-review"
            className="group inline-flex items-center justify-center gap-2 rounded-[2px] bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-neutral-800"
          >
            <span>Request a Review</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-neutral-200 bg-white text-neutral-900 transition-colors hover:bg-neutral-100 sm:h-10 sm:w-10 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="max-h-[calc(100svh-64px)] overflow-y-auto overscroll-contain border-t border-neutral-200 bg-white shadow-lg lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              <Link
                href="/services"
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-[2px] px-3.5 py-2.5 text-sm font-medium transition-colors",
                  isActive("/services")
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-neutral-800 hover:bg-neutral-100"
                )}
              >
                Services
              </Link>

              {/* Mobile Industries Accordion */}
              <div className="rounded-[2px] border border-neutral-100 bg-neutral-50/70 p-1">
                <button
                  type="button"
                  onClick={() => setMobileIndustriesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between px-3 py-2 text-sm font-medium text-neutral-800"
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-200",
                      mobileIndustriesOpen && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileIndustriesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-0.5 px-2 pb-2 pt-1">
                        {industries.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="rounded-[2px] px-3 py-2 text-sm text-neutral-600 hover:bg-white hover:text-neutral-950"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/how-it-works"
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-[2px] px-3.5 py-2.5 text-sm font-medium transition-colors",
                  isActive("/how-it-works")
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-neutral-800 hover:bg-neutral-100"
                )}
              >
                How It Works
              </Link>

              {/* Mobile Resources Accordion */}
              <div className="rounded-[2px] border border-neutral-100 bg-neutral-50/70 p-1">
                <button
                  type="button"
                  onClick={() => setMobileResourcesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between px-3 py-2 text-sm font-medium text-neutral-800"
                >
                  <span>Resources</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform duration-200",
                      mobileResourcesOpen && "rotate-180"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileResourcesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.18 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-0.5 px-2 pb-2 pt-1">
                        {resources.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="rounded-[2px] px-3 py-2 text-sm text-neutral-600 hover:bg-white hover:text-neutral-950"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/security-faq"
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-[2px] px-3.5 py-2.5 text-sm font-medium transition-colors",
                  isActive("/security-faq")
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-neutral-800 hover:bg-neutral-100"
                )}
              >
                Security & FAQ
              </Link>

              <Link
                href="/request-review"
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-neutral-950 px-5 py-3 text-sm font-medium text-white hover:bg-neutral-800"
              >
                <span>Request a Review</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
