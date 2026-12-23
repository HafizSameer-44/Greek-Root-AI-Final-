"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Mail } from "lucide-react";

const sections = [
  {
    number: "01",
    title: "Information We Collect",
    body: "When you request a review or contact Greek Root AI, we collect business contact details such as your name, work email, organization name, healthcare segment, EHR environment, and workflow notes. We do not ask for public website visitors to submit live patient medical records or protected health information (PHI) through general marketing forms.",
  },
  {
    number: "02",
    title: "How We Use Submitted Data",
    body: "Submitted details are routed to contact@greekroot.org to scope automation workflows, respond to inquiries, coordinate technical pilots, and maintain security and abuse-prevention logs.",
  },
  {
    number: "03",
    title: "Subprocessors & Delivery",
    body: "We rely on infrastructure and form/email delivery providers solely to transmit and store operational messages. We do not sell, rent, or trade contact lists or client workflow descriptions to third-party data brokers.",
  },
  {
    number: "04",
    title: "Retention, Access & Deletion",
    body: "Inquiry records are retained only as long as necessary for scoping, active engagements, or legal compliance. You may request access, correction, or deletion of your inquiry details by emailing contact@greekroot.org.",
  },
];

export default function PrivacyPolicyPage() {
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
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
              Legal · Privacy Policy
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl">
              Privacy <span className="text-emerald-700">Policy.</span>
            </h1>
            <p className="mt-5 text-sm text-neutral-500">
              Effective Date: December 2026 · Greek Root AI
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6">
          {sections.map((section) => (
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
            <div className="flex items-center gap-2.5 text-sm text-neutral-700">
              <Mail className="h-4 w-4 text-emerald-700" />
              <span>Privacy inquiries: contact@greekroot.org</span>
            </div>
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
