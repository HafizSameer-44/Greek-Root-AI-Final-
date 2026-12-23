"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Database, Check } from "lucide-react";

const safeguards = [
  "Role-based access controls and least-privilege credentials for EHR and portal queues",
  "Encryption in transit and at rest across scoped staging and audit repositories",
  "Human-in-the-loop approval gates before prior authorizations, appeals, or EHR writes finalize",
  "Traceable logs capturing timestamps, actor IDs, source attachments, and exception reasons",
];

const dataRules = [
  {
    number: "01",
    title: "Minimum Necessary Processing",
    body: "Workflows ingest only the fields, referral excerpts, and payer checklists required for a specific intake, eligibility, authorization, or appeal task.",
  },
  {
    number: "02",
    title: "BAA & Environment Boundaries",
    body: "Production handling of regulated health data requires an executed Business Associate Agreement (where applicable) and environment-scoped configuration before live cutover.",
  },
  {
    number: "03",
    title: "No Unconsented Model Training",
    body: "Client clinical packets, authorization drafts, and exception logs are isolated to the customer's deployment boundary and are not used as general public training data.",
  },
];

export default function HealthcareDataPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-950">
      <section className="relative overflow-hidden border-b border-neutral-200">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_50%_40%,rgba(16,185,129,0.10),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-4xl px-4 pb-16 pt-28 text-center sm:px-6 sm:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 rounded-[2px] border border-emerald-200/80 bg-emerald-50/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
              <Database className="h-3.5 w-3.5 text-emerald-700" />
              Compliance · Healthcare Data Policy
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
              Healthcare <span className="text-emerald-700">Data Policy.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-neutral-600">
              How Greek Root AI structures boundaries, audit trails, and review
              gates around clinical, authorization, and revenue cycle records.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
          {dataRules.map((rule) => (
            <article
              key={rule.number}
              className="rounded-[2px] border border-neutral-200 bg-white p-6 sm:p-8"
            >
              <p className="font-mono text-xs font-semibold text-emerald-700">
                {rule.number}
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-neutral-950">
                {rule.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-neutral-600 sm:text-base">
                {rule.body}
              </p>
            </article>
          ))}

          <div className="rounded-[2px] border border-neutral-200 bg-neutral-50/70 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Baseline Controls
            </p>
            <ul className="mt-4 space-y-3">
              {safeguards.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-800"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-[2px] border border-neutral-800 bg-neutral-950 p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-semibold">
                Need a security or architecture review?
              </h2>
              <p className="mt-1 text-sm text-neutral-400">
                Reach contact@greekroot.org or submit your EHR scope.
              </p>
            </div>
            <Link
              href="/request-review"
              className="inline-flex shrink-0 items-center gap-2 rounded-[2px] bg-white px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-emerald-50"
            >
              <span>Request a Review</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
