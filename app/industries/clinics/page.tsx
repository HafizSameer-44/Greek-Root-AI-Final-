"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardCheck,
  CalendarCheck,
  FileCheck2,
  Receipt,
  PhoneCall,
  ShieldCheck,
  Check,
} from "lucide-react";

const clinicWorkflows = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "Digital Patient Intake & Pre-Visit Forms",
    description:
      "Replace clipboard packets and manual re-typing with structured intake that maps demographics, allergies, and consent records cleanly for front-desk review.",
  },
  {
    number: "02",
    icon: FileCheck2,
    title: "Prior Authorization Packets",
    description:
      "Assemble payer checklists, clinical notes, and supporting attachments before submission so referrals and imaging orders do not stall.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Eligibility & Coverage Verification",
    description:
      "Flag inactive policies, copay rules, and deductible gaps ahead of the appointment instead of catching surprises at checkout.",
  },
  {
    number: "04",
    icon: CalendarCheck,
    title: "Recall, No-Show & Slot Routing",
    description:
      "Keep providers utilized by routing confirmations, reschedule requests, and follow-up reminders into clear staff queues.",
  },
  {
    number: "05",
    icon: PhoneCall,
    title: "Referral & Document Handoffs",
    description:
      "Track incoming faxes, lab summaries, and specialist replies in one place so nothing sits buried in a shared inbox.",
  },
  {
    number: "06",
    icon: Receipt,
    title: "Clean Claims & Denial Follow-Up",
    description:
      "Catch missing modifiers or documentation gaps before billing dispatch and organize appeal packets when payers push back.",
  },
];

const clinicOutcomes = [
  "Fewer front-desk bottlenecks during peak morning check-ins",
  "Clearer handoffs between medical assistants, billing, and providers",
  "Human-in-the-loop sign-off on exceptions, authorizations, and appeals",
  "Works alongside your existing EHR and scheduling tools without a rip-and-replace",
];

export default function ClinicsPage() {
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
              Industries · Clinics
            </span>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Clinic Operations,{" "}
              <span className="text-emerald-700">Without the Backlog.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              Purpose-built automation for primary care, urgent care, and
              multi-provider outpatient clinics—cutting manual intake, prior
              authorization chasing, and billing rework.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/request-review"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-neutral-950 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 sm:w-auto"
              >
                <span>Request a Clinic Review</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/services"
                className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-neutral-300 bg-white px-7 py-3.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-950 sm:w-auto"
              >
                <span>Explore All Services</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CORE WORKFLOWS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-end justify-between gap-4 border-b border-neutral-200 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Outpatient Workflows
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Where Clinics Lose Hours Every Week
              </h2>
            </div>

            <span className="hidden text-sm text-neutral-400 sm:block">
              06 Workflows
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {clinicWorkflows.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.06 + (index % 3) * 0.06,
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

                    <h3 className="mt-7 text-lg font-semibold tracking-tight text-neutral-950">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-neutral-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-neutral-100 pt-5">
                    <Link
                      href="/request-review"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-800 transition-colors hover:text-emerald-700"
                    >
                      Scope This Workflow
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FIT & OPERATIONAL ALIGNMENT */}
      <section className="border-y border-neutral-200 bg-neutral-50/70 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Built for Lean Teams
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
              Designed for how clinic staff actually work.
            </h2>
            <p className="mt-4 text-sm leading-7 text-neutral-600">
              Most clinics don&apos;t need another bloated portal. They need
              fewer unworked queues, cleaner handoffs before the patient arrives,
              and traceable exceptions.
            </p>
          </div>

          <div className="rounded-[2px] border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <ul className="space-y-4">
              {clinicOutcomes.map((point) => (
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
                Clinic Workflow Audit
              </span>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to cut front-desk and auth bottlenecks?
              </h2>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                Share your clinic&apos;s current intake, authorization, or
                billing friction points and we&apos;ll map a practical rollout.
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
