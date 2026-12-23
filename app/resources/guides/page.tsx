"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileCheck2,
  ClipboardCheck,
  ShieldCheck,
  RefreshCw,
  GitBranch,
  Check,
} from "lucide-react";

type GuideCategory = "All" | "Prior Auth" | "Intake & EHR" | "Revenue Cycle";

interface ImplementationGuide {
  id: string;
  number: string;
  category: Exclude<GuideCategory, "All">;
  icon: typeof BookOpen;
  title: string;
  readTime: string;
  summary: string;
  checklist: string[];
  deliverable: string;
}

const guides: ImplementationGuide[] = [
  {
    id: "prior-auth-packets",
    number: "01",
    category: "Prior Auth",
    icon: FileCheck2,
    title: "Prior Authorization Packet Automation Playbook",
    readTime: "6 min guide",
    summary:
      "Standardize payer checklists, clinical notes, and imaging attachments before submission so authorization queues do not stall in email or fax threads.",
    checklist: [
      "Map top 10 CPT/procedure codes by payer rule set",
      "Validate medical-necessity fields before coordinator sign-off",
      "Log submission timestamps, reference IDs, and follow-up dates",
    ],
    deliverable: "Template: Payer Readiness Checklist",
  },
  {
    id: "digital-intake-routing",
    number: "02",
    category: "Intake & EHR",
    icon: ClipboardCheck,
    title: "Pre-Visit Intake & Eligibility Verification Setup",
    readTime: "5 min guide",
    summary:
      "Move demographics, consent forms, and active-coverage checks ahead of check-in so front-desk teams spend less time re-keying charts.",
    checklist: [
      "Capture structured intake 24–48 hours prior to appointment",
      "Flag inactive plans, copay gaps, and referral expirations early",
      "Route incomplete packets to a single front-desk exception queue",
    ],
    deliverable: "Template: Check-In Exception Queue",
  },
  {
    id: "denial-appeal-packets",
    number: "03",
    category: "Revenue Cycle",
    icon: RefreshCw,
    title: "Denial Triage & Appeal Packet Workflow",
    readTime: "7 min guide",
    summary:
      "Group denied claims by denial code, pair missing clinical evidence with each reason, and prepare structured appeal drafts for billing review.",
    checklist: [
      "Separate coding mismatches from missing clinical documentation",
      "Attach operative notes or lab summaries automatically for review",
      "Track appeal deadlines and resubmission outcomes in one log",
    ],
    deliverable: "Template: Appeal Evidence Matrix",
  },
  {
    id: "ehr-safe-handoffs",
    number: "04",
    category: "Intake & EHR",
    icon: GitBranch,
    title: "EHR-Safe Read/Write & Handoff Architecture",
    readTime: "6 min guide",
    summary:
      "Connect intake summaries, authorization statuses, and exception notes alongside your existing EHR without forcing a disruptive rip-and-replace.",
    checklist: [
      "Restrict automated writes to scoped staging/note fields",
      "Preserve clinician sign-off before final record updates",
      "Verify role-based access and API error alerting",
    ],
    deliverable: "Template: Integration Scope Spec",
  },
  {
    id: "phased-clinic-rollout",
    number: "05",
    category: "Prior Auth",
    icon: BookOpen,
    title: "30-Day Phased Rollout for Clinics & Specialties",
    readTime: "5 min guide",
    summary:
      "Launch on one high-friction workflow first—such as imaging authorizations or referral triage—before expanding across departments.",
    checklist: [
      "Week 1: Baseline current turnaround times and error sources",
      "Weeks 2–3: Shadow-run automation beside coordinator queues",
      "Week 4: Expand rules and lock escalation owners",
    ],
    deliverable: "Template: Pilot Rollout Runbook",
  },
  {
    id: "audit-trails-governance",
    number: "06",
    category: "Revenue Cycle",
    icon: ShieldCheck,
    title: "Audit Trails, Retention & Human-in-the-Loop Controls",
    readTime: "6 min guide",
    summary:
      "Maintain traceable decision logs, clear reviewer ownership, and disciplined data-handling boundaries for compliance and leadership reviews.",
    checklist: [
      "Record AI-prepared drafts separately from human approvals",
      "Define escalation SLAs for urgent clinical/payer items",
      "Align document retention and purge rules with internal policy",
    ],
    deliverable: "Template: Compliance Review Sheet",
  },
];

const categories: GuideCategory[] = [
  "All",
  "Prior Auth",
  "Intake & EHR",
  "Revenue Cycle",
];

export default function ImplementationGuidesPage() {
  const [selectedCategory, setSelectedCategory] = useState<GuideCategory>("All");

  const visibleGuides =
    selectedCategory === "All"
      ? guides
      : guides.filter((guide) => guide.category === selectedCategory);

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
              Resources · Implementation Guides
            </span>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Implementation <span className="text-emerald-700">Guides.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              Step-by-step workflow playbooks for clinics, hospitals, and
              specialty practices—covering prior authorizations, intake
              verification, denial appeals, and controlled rollouts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* GUIDES DIRECTORY */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 border-b border-neutral-200 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Operational Playbooks
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Practical Rollout Checklists
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Guide categories">
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={
                      active
                        ? "rounded-[2px] border border-neutral-950 bg-neutral-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
                        : "rounded-[2px] border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-950 hover:text-neutral-950"
                    }
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleGuides.map((guide, index) => {
              const Icon = guide.icon;
              return (
                <motion.article
                  key={guide.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.05 + (index % 3) * 0.06,
                    ease: "easeOut",
                  }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[2px] border border-neutral-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_14px_34px_rgba(0,0,0,0.05)] sm:p-8"
                >
                  <div className="absolute left-0 top-0 h-[2px] w-0 bg-emerald-600 transition-all duration-300 group-hover:w-full" />

                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-neutral-200 bg-neutral-50 transition-colors group-hover:border-emerald-200 group-hover:bg-emerald-50">
                        <Icon className="h-5 w-5 text-neutral-800 transition-colors group-hover:text-emerald-700" />
                      </div>

                      <div className="flex items-center gap-2.5 text-xs">
                        <span className="rounded-[2px] border border-emerald-200/80 bg-emerald-50/70 px-2 py-0.5 font-medium text-emerald-800">
                          {guide.category}
                        </span>
                        <span className="font-mono font-semibold text-neutral-400">
                          {guide.number}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between text-xs text-neutral-500">
                      <span>{guide.deliverable}</span>
                      <span>{guide.readTime}</span>
                    </div>

                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-neutral-950">
                      {guide.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-neutral-600">
                      {guide.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-neutral-100 pt-5">
                      {guide.checklist.map((step) => (
                        <li
                          key={step}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-neutral-700"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border border-emerald-200 bg-emerald-50 text-emerald-700">
                            <Check className="h-3 w-3 stroke-[2.5]" />
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-neutral-100 pt-5">
                    <Link
                      href="/request-review"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 transition-colors hover:text-emerald-700"
                    >
                      Request Playbook Walkthrough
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
                Tailored Implementation
              </span>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Need these checklists adapted to your EHR and payers?
              </h2>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                Share your current intake, authorization, or billing volume and
                we will map a phased rollout plan.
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
