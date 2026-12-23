"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Stethoscope,
  FileCheck2,
  ClipboardList,
  ShieldCheck,
  RefreshCw,
  CalendarCheck,
  Check,
} from "lucide-react";

const specialtyWorkflows = [
  {
    number: "01",
    icon: FileCheck2,
    title: "Complex Procedure Prior Authorizations",
    description:
      "Compile imaging reports, conservative-therapy history, and payer-specific medical necessity checklists for orthopedics, cardiology, oncology, and surgery.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Referral Packet Triage & Intake",
    description:
      "Extract diagnoses, referring provider notes, and insurance details from incoming faxed or digital referrals so schedulers can book qualified visits faster.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Specialty Benefit & Coverage Checks",
    description:
      "Verify buy-and-bill rules, outpatient surgical facility coverage, and prior-auth thresholds before high-cost diagnostics or infusions are scheduled.",
  },
  {
    number: "04",
    icon: Stethoscope,
    title: "Diagnostic & Lab Result Routing",
    description:
      "Match incoming pathology, imaging, and lab summaries to open patient orders and route abnormal or incomplete items straight to clinical review.",
  },
  {
    number: "05",
    icon: CalendarCheck,
    title: "Follow-Up & Treatment Plan Tracking",
    description:
      "Keep multi-visit care plans, post-op check-ins, and recurring infusion schedules moving without manual spreadsheet chasing.",
  },
  {
    number: "06",
    icon: RefreshCw,
    title: "Denial Appeals & Documentation Recovery",
    description:
      "Tie payer denial codes back to missing operative notes or medical-necessity records and assemble structured appeal packets for billing staff.",
  },
];

const specialtyOutcomes = [
  "Tailored to high-margin, high-documentation specialties with strict payer rules",
  "Fewer delayed procedures caused by missing imaging or clinical attachments",
  "Human-in-the-loop sign-off before authorizations or appeal packets are sent",
  "Integrates alongside existing specialty EHRs without changing how physicians chart",
];

export default function SpecialtyPracticesPage() {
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
              Industries · Specialty Practices
            </span>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Specialty Care,{" "}
              <span className="text-emerald-700">Without Auth Delays.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              Custom RCM and paperwork automation for orthopedics, cardiology,
              oncology, imaging centers, and surgical practices dealing with
              complex payer requirements.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/request-review"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-neutral-950 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 sm:w-auto"
              >
                <span>Request a Practice Review</span>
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
                Specialty Workflows
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Built for High-Documentation Procedures
              </h2>
            </div>

            <span className="hidden text-sm text-neutral-400 sm:block">
              06 Workflows
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {specialtyWorkflows.map((item, index) => {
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
              Precision & Control
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
              Protect procedure schedules and reimbursement.
            </h2>
            <p className="mt-4 text-sm leading-7 text-neutral-600">
              One missing clinical note can push a surgical date back by weeks.
              Our workflows assemble every payer requirement early while keeping
              your coordinators in control.
            </p>
          </div>

          <div className="rounded-[2px] border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-7">
            <ul className="space-y-4">
              {specialtyOutcomes.map((point) => (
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
                Specialty Practice Audit
              </span>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to speed up referrals and procedure approvals?
              </h2>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                Share your specialty&apos;s top payer or referral bottlenecks
                and we&apos;ll map a practical automation rollout.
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
