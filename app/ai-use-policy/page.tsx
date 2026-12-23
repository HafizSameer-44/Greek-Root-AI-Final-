"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Check } from "lucide-react";

const aiRules = [
  {
    number: "01",
    title: "Drafting & Extraction, Not Autonomous Sign-Off",
    body: "AI components assist with summarizing intake packets, mapping payer checklists, and drafting appeal narratives. Final authorization submissions, clinical escalations, and claim dispatches stay behind human-in-the-loop approval.",
  },
  {
    number: "02",
    title: "Confidence & Exception Routing",
    body: "When source documents are illegible, contradictory, or missing payer attachments, the workflow halts automation and routes the item to a coordinator exception queue rather than guessing.",
  },
  {
    number: "03",
    title: "Grounding & No Fabricated Claims",
    body: "Outputs must cite only verified packet fields and attached records. Across our documentation and operations, we avoid fabricated testimonials, inflated ROI claims, or unverified citations.",
  },
  {
    number: "04",
    title: "Prompt & Model Governance",
    body: "System instructions, tool permissions, and output schemas are versioned per workflow so clinic and RCM teams can audit how a packet was assembled.",
  },
];

const footerChecklist = [
  "Footer link points to /ai-instructions (AI Use)",
  "Paired with /privacy-policy, /terms-of-service, and /healthcare-data-policy",
  "Aligned with human-in-the-loop review on all /request-review scopes",
];

export default function AiInstructionsPage() {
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
              <Bot className="h-3.5 w-3.5 text-emerald-700" />
              Governance · AI Use &amp; Instructions
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
              AI <span className="text-emerald-700">Use Policy.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-neutral-600">
              The operating instructions and guardrails governing how Greek Root
              AI uses models, extraction pipelines, and human review in
              healthcare workflows.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
          {aiRules.map((rule) => (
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

          <div className="rounded-[2px] border border-neutral-200 bg-neutral-50/70 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Site Alignment
            </p>
            <ul className="mt-3 space-y-2.5">
              {footerChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-neutral-800"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-[2px] border border-neutral-200 bg-white p-6 sm:flex-row sm:items-center">
            <p className="text-sm text-neutral-700">
              Want to inspect how guardrails apply to your queue?
            </p>
            <Link
              href="/request-review"
              className="inline-flex items-center gap-2 rounded-[2px] bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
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
