"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  FileCheck2,
  ClipboardList,
  FileText,
  RefreshCw,
  Workflow,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Eligibility Verification",
    description:
      "Verify insurance coverage, member details, and patient benefits through streamlined workflows.",
  },
  {
    number: "02",
    icon: FileCheck2,
    title: "Prior Authorization",
    description:
      "Organize authorization requirements, supporting documents, and request tracking.",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Denial Appeals",
    description:
      "Organize denied claims, supporting documentation, and appeal preparation.",
  },
  {
    number: "04",
    icon: FileText,
    title: "Patient Intake & Documentation",
    description:
      "Simplify patient registration, digital forms, and administrative documentation.",
  },
  {
    number: "05",
    icon: RefreshCw,
    title: "Billing & Claims Automation",
    description:
      "Streamline billing workflows, claims documentation, and administrative tasks.",
  },
  {
    number: "06",
    icon: Workflow,
    title: "Custom Healthcare Automation",
    description:
      "Build tailored AI-powered workflows around your healthcare organization's needs.",
  },
];

export default function ServicesPage() {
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-4xl"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700 sm:text-sm">
              What We Offer
            </span>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Our <span className="text-emerald-700">Services.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              Intelligent AI solutions designed to simplify healthcare
              operations, automate repetitive tasks, and support
              administrative teams.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Healthcare Solutions
              </p>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                What We Do
              </h2>
            </div>

            <span className="hidden text-sm text-neutral-400 sm:block">
              06 Services
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.08,
                }}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden border border-neutral-200 bg-white p-7 transition-all duration-300 hover:border-emerald-300 hover:shadow-[0_15px_40px_rgba(0,0,0,0.06)] sm:p-8"
              >
                <div className="absolute left-0 top-0 h-[2px] w-0 bg-emerald-600 transition-all duration-300 group-hover:w-full" />

                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border border-neutral-200 bg-neutral-50 transition-colors group-hover:border-emerald-200 group-hover:bg-emerald-50">
                    <service.icon className="h-5 w-5 text-neutral-800 transition-colors group-hover:text-emerald-700" />
                  </div>

                  <span className="text-xs font-semibold tracking-widest text-neutral-300">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-8 text-lg font-semibold tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-7 text-neutral-500">
                  {service.description}
                </p>

                <div className="mt-7 border-t border-neutral-100 pt-5">
                  <Link
                    href="/request-review"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-800 transition-colors hover:text-emerald-700"
                  >
                    Request a Review
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden border border-neutral-800 bg-gradient-to-br from-neutral-950 via-neutral-900 to-emerald-950 px-7 py-14 sm:px-14 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_80%_at_85%_50%,rgba(16,185,129,0.20),transparent_70%)]"
          />

          <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                Let's Work Together
              </span>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to transform your healthcare operations?
              </h2>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                Let's discuss how AI automation can support your team.
              </p>
            </div>

            <Link
              href="/request-review"
              className="group inline-flex shrink-0 items-center justify-center gap-3 bg-white px-7 py-4 text-sm font-semibold text-neutral-950 transition hover:bg-emerald-50"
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
