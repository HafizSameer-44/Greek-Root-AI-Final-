"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardList,
  GitBranch,
  ShieldCheck,
  FileCheck2,
  Workflow,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Workflow & Bottleneck Audit",
    description:
      "Map manual intake packets, prior authorization queues, and billing handoffs across your front desk and revenue teams.",
  },
  {
    number: "02",
    icon: GitBranch,
    title: "Rule & Document Mapping",
    description:
      "Structure payer checklists, eligibility fields, and supporting attachments before anything enters the review queue.",
  },
  {
    number: "03",
    icon: FileCheck2,
    title: "Automated Routing & Sync",
    description:
      "Connect intake forms, status tracking, and EHR-ready summaries without forcing staff to rebuild daily habits.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Human-in-the-Loop Exceptions",
    description:
      "Route edge cases, missing documentation, and appeal items directly to specialists with clear ownership.",
  },
  {
    number: "05",
    icon: Workflow,
    title: "Denial & Follow-Up Tracking",
    description:
      "Keep pending authorizations, resubmissions, and claim notes visible in one auditable operational trail.",
  },
  {
    number: "06",
    icon: CheckCircle2,
    title: "Phased Clinic Rollout",
    description:
      "Validate accuracy on one department first, then expand across clinics, specialties, or hospital units.",
  },
];

export default function HowItWorksPage() {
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
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700 sm:text-sm">
              Execution Process
            </span>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              How It <span className="text-emerald-700">Works.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              A structured, low-friction rollout designed to replace repetitive
              healthcare paperwork while keeping clinical teams in control.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Implementation Model
              </p>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                From Intake to Cleared Handoffs
              </h2>
            </div>

            <span className="hidden text-sm text-neutral-400 sm:block">
              06 Stages
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.35,
                    delay: (index % 3) * 0.06,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-[2px] border border-neutral-200 bg-white p-7 transition-all duration-300 hover:border-emerald-300 hover:shadow-[0_15px_40px_rgba(0,0,0,0.06)] sm:p-8"
                >
                  <div className="absolute left-0 top-0 h-[2px] w-0 bg-emerald-600 transition-all duration-300 group-hover:w-full" />

                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[2px] border border-neutral-200 bg-neutral-50 transition-colors group-hover:border-emerald-200 group-hover:bg-emerald-50">
                      <Icon className="h-5 w-5 text-neutral-800 transition-colors group-hover:text-emerald-700" />
                    </div>

                    <span className="text-xs font-semibold tracking-widest text-neutral-300">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-lg font-semibold tracking-tight">
                    {step.title}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm leading-7 text-neutral-500">
                    {step.description}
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
                Workflow Assessment
              </span>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to map your clinic or hospital workflows?
              </h2>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                Share your current bottlenecks and we will outline a practical
                automation plan.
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
