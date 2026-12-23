"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";

const termsSections = [
  {
    number: "01",
    title: "Scope of Services",
    body: "Greek Root AI provides custom workflow automation, intake structuring, eligibility verification support, prior authorization packet preparation, and revenue cycle tooling for clinics, hospitals, and specialty practices. Specific deliverables, SLAs, and acceptance criteria are governed by a written statement of work or master agreement.",
  },
  {
    number: "02",
    title: "No Medical or Legal Advice",
    body: "Content, guides, and automated outputs provided by Greek Root AI do not constitute medical diagnosis, clinical treatment advice, coding certification, or legal counsel. Licensed clinicians, coders, and compliance officers remain responsible for final decisions.",
  },
  {
    number: "03",
    title: "Customer Responsibilities & Acceptable Use",
    body: "Customers must ensure they have lawful authority to connect EHR systems, payer portals, or datasets, and must not use our services for unlawful scraping, unauthorized access, or automated submission without required internal approvals.",
  },
  {
    number: "04",
    title: "Intellectual Property & Changes",
    body: "Each party retains ownership of its pre-existing intellectual property and underlying records. We may update these terms periodically; continued use after publication reflects acceptance of the revised terms.",
  },
];

export default function TermsOfServicePage() {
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
              <FileText className="h-3.5 w-3.5 text-emerald-700" />
              Legal · Terms of Service
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
              Terms of <span className="text-emerald-700">Service.</span>
            </h1>
            <p className="mt-5 text-sm text-neutral-500">
              Effective Date: December 2026 · Greek Root AI
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
          {termsSections.map((section) => (
            <article
              key={section.number}
              className="rounded-[2px] border border-neutral-200 bg-white p-6 sm:p-8"
            >
              <p className="font-mono text-xs font-semibold text-emerald-700">
                {section.number}
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-neutral-950">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-neutral-600 sm:text-base">
                {section.body}
              </p>
            </article>
          ))}

          <div className="flex flex-col items-start justify-between gap-4 rounded-[2px] border border-neutral-200 bg-neutral-50/70 p-6 sm:flex-row sm:items-center">
            <p className="text-sm text-neutral-700">
              Questions on agreements or BAAs? Contact{" "}
              <span className="font-semibold text-neutral-950">
                contact@greekroot.org
              </span>
              .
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
