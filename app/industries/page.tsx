"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  Stethoscope,
  Check,
} from "lucide-react";

const industries = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Clinics",
    href: "/industries/clinics",
    subtitle: "Primary care, urgent care & outpatient teams",
    description:
      "Streamline front-desk patient intake, eligibility checks, prior authorizations, and billing handoffs without adding extra portals.",
    highlights: [
      "Digital pre-visit intake & consent mapping",
      "Automated payer eligibility & copay flags",
      "Prior-auth packet preparation & tracking",
    ],
  },
  {
    number: "02",
    icon: Building2,
    title: "Hospitals",
    href: "/industries/hospitals",
    subtitle: "Multi-department & inpatient facilities",
    description:
      "Standardize high-volume authorizations, referral routing, denial follow-ups, and discharge handoffs across departments with full audit trails.",
    highlights: [
      "High-volume surgical & inpatient auth queues",
      "Multi-department referral & admission routing",
      "Audit-ready exception & denial appeal trails",
    ],
  },
  {
    number: "03",
    icon: Stethoscope,
    title: "Specialty Practices",
    href: "/industries/specialty-practices",
    subtitle: "Orthopedics, cardiology, oncology & surgery",
    description:
      "Handle complex medical-necessity documentation, diagnostic result routing, and procedure approvals before schedules get delayed.",
    highlights: [
      "Complex procedure prior-auth checklists",
      "Incoming fax & referral packet triage",
      "Denial recovery tied to clinical notes",
    ],
  },
];

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-950">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_50%_40%,rgba(16,185,129,0.10),transparent_70%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-28 text-center sm:px-6 sm:pb-24 sm:pt-32 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mx-auto max-w-4xl"
          >
            <span className="inline-flex items-center gap-2 rounded-[2px] border border-emerald-200/80 bg-emerald-50/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              Healthcare Segments
            </span>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Industries <span className="text-emerald-700">We Serve.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              Purpose-built workflow automation tailored to how clinics,
              hospitals, and specialty practices handle intake, authorizations,
              and revenue cycle paperwork.
            </p>
          </motion.div>
        </div>
      </section>

      {/* INDUSTRIES GRID */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-end justify-between gap-4 border-b border-neutral-200 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Choose Your Setting
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Built for Real Clinical Operations
              </h2>
            </div>

            <span className="hidden text-sm text-neutral-400 sm:block">
              03 Segments
            </span>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {industries.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.06 + index * 0.07,
                    ease: "easeOut",
                  }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[2px] border border-neutral-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_14px_34px_rgba(0,0,0,0.05)] sm:p-8"
                >
                  <div className="absolute left-0 top-0 h-[2px] w-0 bg-emerald-600 transition-all duration-300 group-hover:w-full" />

                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-[2px] border border-neutral-200 bg-neutral-50 transition-colors group-hover:border-emerald-200 group-hover:bg-emerald-50">
                        <Icon className="h-5 w-5 text-neutral-800 transition-colors group-hover:text-emerald-700" />
                      </div>

                      <span className="font-mono text-xs font-semibold tracking-widest text-neutral-300">
                        {item.number}
                      </span>
                    </div>

                    <p className="mt-6 text-xs font-medium uppercase tracking-wider text-emerald-700">
                      {item.subtitle}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-neutral-950">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-neutral-600">
                      {item.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-neutral-100 pt-5">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-neutral-700"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border border-emerald-200 bg-emerald-50 text-emerald-700">
                            <Check className="h-3 w-3 stroke-[2.5]" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-neutral-100 pt-5">
                    <Link
                      href={item.href}
                      className="inline-flex w-full items-center justify-between rounded-[2px] border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
                    >
                      <span>Explore {item.title}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2px] border border-neutral-800 bg-gradient-to-br from-neutral-950 via-neutral-900 to-emerald-950 px-7 py-14 sm:px-14 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_80%_at_85%_50%,rgba(16,185,129,0.20),transparent_70%)]"
          />

          <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                Not Sure Where to Start?
              </span>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Let&apos;s map the highest-friction workflow in your facility.
              </h2>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                Share your clinic, hospital, or specialty setup and we&apos;ll
                recommend the right starting rollout.
              </p>
            </div>

            <Link
              href="/request-review"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-[2px] bg-white px-7 py-4 text-sm font-semibold text-neutral-950 transition hover:bg-emerald-50"
            >
              Request a Review
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
