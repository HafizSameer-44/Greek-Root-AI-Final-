"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Workflow,
  Users,
  Check,
  Mail,
} from "lucide-react";

const operatingPrinciples = [
  {
    number: "01",
    icon: Workflow,
    title: "Built Around Existing Workflows",
    description:
      "We do not force clinics or hospitals into a rip-and-replace overhaul. We automate intake packets, prior-auth checklists, and routing around how teams already operate.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Human-in-the-Loop Accountability",
    description:
      "AI prepares the structured data and flags exceptions, while clinical, billing, and authorization specialists keep sign-off and clear audit trails.",
  },
  {
    number: "03",
    icon: Users,
    title: "Direct Engineering Partnership",
    description:
      "Founded in 2026, Greek Root AI works directly with healthcare operators to scope real bottlenecks, ship in stages, and keep ownership transparent.",
  },
];

const commitments = [
  "No fabricated case studies, inflated metrics, or fake provider endorsements",
  "Clear escalation queues for payer exceptions, missing records, and appeals",
  "Phased rollouts starting with one high-friction queue before broader adoption",
  "Direct technical coordination via contact@greekroot.org",
];

export default function AboutPage() {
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
              About Greek Root AI
            </span>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Practical Automation for{" "}
              <span className="text-emerald-700">Clinical Back Offices.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              Founded in 2026, Greek Root AI builds custom workflow automation
              for clinics, hospitals, and specialty practices—reducing manual
              intake, prior authorization delays, and revenue cycle rework.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/request-review"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-neutral-950 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 sm:w-auto"
              >
                <span>Request a Review</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/how-it-works"
                className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-neutral-300 bg-white px-7 py-3.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-950 sm:w-auto"
              >
                <span>How It Works</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-end justify-between gap-4 border-b border-neutral-200 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Operating Philosophy
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                How We Approach Healthcare Automation
              </h2>
            </div>

            <span className="hidden text-sm text-neutral-400 sm:block">
              Est. 2026
            </span>
          </div>

          <div className="grid divide-y divide-neutral-200 border border-neutral-200 bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {operatingPrinciples.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.06 + index * 0.06,
                    ease: "easeOut",
                  }}
                  className="group relative flex flex-col justify-between p-7 transition-colors duration-200 hover:bg-neutral-50/70 sm:p-8"
                >
                  <div className="absolute left-0 top-0 h-[2px] w-0 bg-emerald-600 transition-all duration-300 group-hover:w-full" />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold tracking-wider text-emerald-700">
                        {item.number}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-neutral-200 bg-neutral-50 text-neutral-800 transition-colors group-hover:border-emerald-200 group-hover:bg-emerald-50 group-hover:text-emerald-700">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-semibold tracking-tight text-neutral-950">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-neutral-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-neutral-100 pt-5">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-800 transition-colors hover:text-emerald-700"
                    >
                      View Services
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMITMENTS & DIRECT CONTACT */}
      <section className="border-y border-neutral-200 bg-neutral-50/70 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Operational Standards
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
              Clear ownership, zero inflated claims.
            </h2>
            <p className="mt-4 text-sm leading-7 text-neutral-600">
              Every engagement starts with your real queues, payer rules, and
              staff handoffs—not generic templates or unverified metrics.
            </p>
            <a
              href="mailto:contact@greekroot.org"
              className="mt-6 inline-flex items-center gap-2 rounded-[2px] border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-950"
            >
              <Mail className="h-4 w-4 text-emerald-700" />
              <span>contact@greekroot.org</span>
            </a>
          </div>

          <div className="rounded-[2px] border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <ul className="space-y-4">
              {commitments.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-neutral-800"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2px] border border-neutral-800 bg-gradient-to-br from-neutral-950 via-neutral-900 to-emerald-950 px-7 py-14 sm:px-14 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_80%_at_85%_50%,rgba(16,185,129,0.20),transparent_70%)]"
          />

          <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
                Direct Scope Review
              </span>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to review your clinic or hospital workflows?
              </h2>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                Share where intake, authorizations, or appeals slow your team
                down and we will outline a practical rollout.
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
