"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardCheck,
  ShieldCheck,
  FileCheck2,
  AlertTriangle,
  Receipt,
  Check,
  GitBranch,
} from "lucide-react";

interface WorkflowStage {
  id: string;
  step: string;
  title: string;
  owner: string;
  sla: string;
  icon: typeof ClipboardCheck;
  summary: string;
  inputs: string[];
  handoffRule: string;
  outputArtifact: string;
}

const stages: WorkflowStage[] = [
  {
    id: "intake",
    step: "01",
    title: "Intake & Packet Normalization",
    owner: "Front Desk Queue",
    sla: "Pre-visit",
    icon: ClipboardCheck,
    summary:
      "Collects digital intake forms, demographics, and consent records, then flags missing fields before check-in.",
    inputs: ["Patient forms", "Referral fax/PDF", "Consent flags"],
    handoffRule: "Incomplete packets pause for front-desk follow-up.",
    outputArtifact: "Normalized EHR-ready intake summary",
  },
  {
    id: "eligibility",
    step: "02",
    title: "Eligibility & Payer Rule Check",
    owner: "Verification Queue",
    sla: "24h prior",
    icon: ShieldCheck,
    summary:
      "Validates active plan status, copay rules, and payer-specific authorization triggers against order codes.",
    inputs: ["Subscriber ID", "CPT / ICD-10 codes", "Payer checklist"],
    handoffRule: "Inactive coverage or auth triggers open an exception.",
    outputArtifact: "Coverage status & auth requirement tag",
  },
  {
    id: "prior-auth",
    step: "03",
    title: "Prior Authorization Assembly",
    owner: "Auth Coordinator",
    sla: "Human sign-off",
    icon: FileCheck2,
    summary:
      "Groups clinical notes, imaging summaries, and medical-necessity items into a single review packet.",
    inputs: ["Chart excerpts", "Imaging reports", "Prior therapy log"],
    handoffRule: "Coordinator approves packet before payer submission.",
    outputArtifact: "Submitted auth packet + tracking ID",
  },
  {
    id: "exceptions",
    step: "04",
    title: "Exception & Denial Routing",
    owner: "Clinical / RCM Lead",
    sla: "Same-day triage",
    icon: AlertTriangle,
    summary:
      "Separates coding mismatches from missing clinical evidence and prepares structured appeal drafts.",
    inputs: ["Denial reason code", "Remittance advice", "Operative note"],
    handoffRule: "High-risk appeals require specialist sign-off.",
    outputArtifact: "Appeal packet + audit trail entry",
  },
  {
    id: "billing-sync",
    step: "05",
    title: "Claim Readiness & Audit Sync",
    owner: "Billing Ops",
    sla: "Closeout",
    icon: Receipt,
    summary:
      "Confirms authorization references and exception resolutions are attached prior to claim dispatch.",
    inputs: ["Approved auth ID", "Modifier checks", "Review log"],
    handoffRule: "Unresolved holds block automated billing export.",
    outputArtifact: "Clean claim handoff record",
  },
];

export default function WorkflowPage() {
  const [selectedId, setSelectedId] = useState<string>(stages[0].id);

  const activeStage =
    stages.find((stage) => stage.id === selectedId) ?? stages[0];
  const ActiveIcon = activeStage.icon;

  return (
    <main className="min-h-screen bg-white text-neutral-950">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_50%_40%,rgba(16,185,129,0.10),transparent_70%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-28 text-center sm:px-6 sm:pb-20 sm:pt-32 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mx-auto max-w-4xl"
          >
            <span className="inline-flex items-center gap-2 rounded-[2px] border border-emerald-200/80 bg-emerald-50/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              Resources · Workflows
            </span>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Operational <span className="text-emerald-700">Workflows.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              Inspect how intake, eligibility screening, prior authorizations,
              exceptions, and claim handoffs move through controlled queues.
            </p>
          </motion.div>
        </div>
      </section>

      {/* INTERACTIVE PIPELINE */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Pipeline Stepper */}
          <div className="mb-8 flex items-center justify-between border-b border-neutral-200 pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              <GitBranch className="h-4 w-4" />
              <span>End-to-End Handoff Map</span>
            </div>
            <span className="font-mono text-xs text-neutral-400">
              0{stages.length} Stages
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {stages.map((stage) => {
              const Icon = stage.icon;
              const isActive = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedId(stage.id)}
                  className={
                    isActive
                      ? "rounded-[2px] border border-emerald-600 bg-emerald-50/60 p-4 text-left transition-colors"
                      : "rounded-[2px] border border-neutral-200 bg-white p-4 text-left transition-colors hover:border-neutral-400"
                  }
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-emerald-700">
                      {stage.step}
                    </span>
                    <Icon
                      className={
                        isActive
                          ? "h-4 w-4 text-emerald-700"
                          : "h-4 w-4 text-neutral-500"
                      }
                    />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-neutral-950">
                    {stage.title}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">{stage.owner}</p>
                </button>
              );
            })}
          </div>

          {/* Selected Stage Detail */}
          <div className="mt-6 grid gap-6 rounded-[2px] border border-neutral-200 bg-white p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-emerald-200 bg-emerald-50 text-emerald-700">
                  <ActiveIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-emerald-700">
                    Stage {activeStage.step} · {activeStage.owner}
                  </p>
                  <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
                    {activeStage.title}
                  </h2>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-neutral-600 sm:text-base">
                {activeStage.summary}
              </p>

              <div className="mt-6 rounded-[2px] border border-neutral-200 bg-neutral-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
                  Gate &amp; Escalation Rule
                </p>
                <p className="mt-1.5 text-sm font-medium text-neutral-900">
                  {activeStage.handoffRule}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[2px] border border-neutral-200 bg-neutral-50/60 p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-neutral-200 pb-3 text-xs">
                  <span className="font-semibold uppercase tracking-[0.14em] text-emerald-700">
                    Required Inputs
                  </span>
                  <span className="font-mono text-neutral-500">
                    {activeStage.sla}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {activeStage.inputs.map((input) => (
                    <li
                      key={input}
                      className="flex items-center gap-2.5 text-sm text-neutral-800"
                    >
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border border-emerald-200 bg-emerald-50 text-emerald-700">
                        <Check className="h-3 w-3 stroke-[2.5]" />
                      </span>
                      <span>{input}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border-t border-neutral-200 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-500">
                    Output Artifact
                  </p>
                  <p className="mt-1 text-sm font-semibold text-neutral-950">
                    {activeStage.outputArtifact}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/request-review"
                  className="inline-flex w-full items-center justify-between rounded-[2px] bg-neutral-950 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                >
                  <span>Scope This Stage</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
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
                Workflow Blueprint
              </span>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to map these stages to your EHR?
              </h2>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                Share your current intake, authorization, or denial volume for a
                scoped review.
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
