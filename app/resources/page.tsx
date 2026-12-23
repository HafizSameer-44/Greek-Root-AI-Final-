"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GitBranch,
  Building2,
  ShieldCheck,
  Check,
  Mail,
} from "lucide-react";

const resourceCards = [
  {
    number: "01",
    icon: BookOpen,
    tag: "Playbooks",
    title: "Implementation Guides",
    href: "/resources/guides",
    description:
      "Step-by-step rollouts for prior authorization packets, pre-visit intake, denial appeals, and EHR-safe handoffs.",
    bullets: [
      "Category filters for Prior Auth, Intake & EHR, and RCM",
      "Checklists and deliverable templates per stage",
      "30-day pilot rollout runbooks",
    ],
  },
  {
    number: "02",
    icon: GitBranch,
    tag: "Interactive Map",
    title: "Workflows",
    href: "/resources/workflows",
    description:
      "Inspect end-to-end queues, ownership, escalation gates, and required artifacts from intake to claim closeout.",
    bullets: [
      "5-stage operational handoff pipeline",
      "Human-in-the-loop sign-off boundaries",
      "Inputs, SLAs, and output artifacts per stage",
    ],
  },
  {
    number: "03",
    icon: Building2,
    tag: "Company",
    title: "About Greek Root AI",
    href: "/about",
    description:
      "How we scope healthcare automation around existing clinical teams without rip-and-replace disruption.",
    bullets: [
      "Founded in 2026 for clinical back offices",
      "Direct engineering partnership model",
      "Transparent operational standards",
    ],
  },
  {
    number: "04",
    icon: ShieldCheck,
    tag: "Compliance",
    title: "Security & FAQ",
    href: "/security-faq",
    description:
      "Data safeguards, EHR integration protocols, retention controls, and answers to common healthcare buyer questions.",
    bullets: [
      "Encryption, BAA readiness, and audit trails",
      "EHR-safe read/write architecture overview",
      "Expandable FAQ accordion",
    ],
  },
];

export default function ResourcesPage() {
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
              Documentation &amp; Reference
            </span>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Resources <span className="text-emerald-700">Hub.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              Practical playbooks, workflow maps, company background, and
              security references for clinics, hospitals, and specialty
              practices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* DIRECTORY GRID */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-end justify-between gap-4 border-b border-neutral-200 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Library
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Explore Operational Documentation
              </h2>
            </div>

            <span className="hidden text-sm text-neutral-400 sm:block">
              04 Sections
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {resourceCards.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.05 + (index % 2) * 0.07,
                    ease: "easeOut",
                  }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[2px] border border-neutral-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_14px_34px_rgba(0,0,0,0.05)] sm:p-8"
                >
                  <div className="absolute left-0 top-0 h-[2px] w-0 bg-emerald-600 transition-all duration-300 group-hover:w-full" />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-[2px] border border-neutral-200 bg-neutral-50 transition-colors group-hover:border-emerald-200 group-hover:bg-emerald-50">
                        <Icon className="h-5 w-5 text-neutral-800 transition-colors group-hover:text-emerald-700" />
                      </div>

                      <div className="flex items-center gap-2.5 text-xs">
                        <span className="rounded-[2px] border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-0.5 font-medium text-emerald-800">
                          {item.tag}
                        </span>
                        <span className="font-mono font-semibold text-neutral-400">
                          {item.number}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-7 text-2xl font-semibold tracking-tight text-neutral-950">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-neutral-600">
                      {item.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-neutral-100 pt-5">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-neutral-700 sm:text-sm"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border border-emerald-200 bg-emerald-50 text-emerald-700">
                            <Check className="h-3 w-3 stroke-[2.5]" />
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-neutral-100 pt-5">
                    <Link
                      href={item.href}
                      className="inline-flex w-full items-center justify-between rounded-[2px] border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
                    >
                      <span>Open {item.title}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Direct Contact Strip */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[2px] border border-neutral-200 bg-neutral-50/70 px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 text-sm text-neutral-700">
              <Mail className="h-4 w-4 shrink-0 text-emerald-700" />
              <span>
                Need documentation or BAA details directly? Reach{" "}
                <a
                  href="mailto:contact@greekroot.org"
                  className="font-semibold text-neutral-950 underline decoration-emerald-600/60 underline-offset-4 hover:text-emerald-700"
                >
                  contact@greekroot.org
                </a>
              </span>
            </div>
            <Link
              href="/industries"
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              Browse Industries →
            </Link>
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
                Workflow Assessment
              </span>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to scope automation for your facility?
              </h2>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                Request a review and we will map your highest-friction intake,
                authorization, or billing queue.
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
