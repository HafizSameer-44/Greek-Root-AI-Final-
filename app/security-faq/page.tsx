"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Lock,
  Database,
  FileCheck2,
  Plus,
  Minus,
  HelpCircle,
} from "lucide-react";

const securityFeatures = [
  {
    icon: ShieldCheck,
    title: "Healthcare Compliance Standards",
    description:
      "Built with strict encryption in transit (TLS 1.3) and at rest (AES-256). Business Associate Agreements (BAAs) executed for all hospital and clinic workflows.",
  },
  {
    icon: Lock,
    title: "EHR-Safe Read/Write Architecture",
    description:
      "Integrates securely with Epic, Cerner, Athenahealth, and eClinicalWorks using standard FHIR APIs and secure HL7 interface protocols without modifying core records.",
  },
  {
    icon: Database,
    title: "Zero Retention Option & Audit Trails",
    description:
      "Configurable data retention policies to automatically purge PHI once verification is complete, backed by immutable audit logs for compliance reviews.",
  },
];

const faqs = [
  {
    question: "How does Greek Root AI handle patient data privacy and PHI?",
    answer:
      "We treat patient privacy as our highest priority. All data in transit and at rest is fully encrypted using TLS 1.3 and AES-256 encryption. We sign Business Associate Agreements (BAAs) with healthcare providers, enforce strict role-based access control (RBAC), and support zero-retention data pipelines where PHI is processed and purged as soon as the workflow handoff is verified in your EHR.",
  },
  {
    question: "Which Electronic Health Record (EHR) systems do you integrate with?",
    answer:
      "Our automation connects directly with leading EHR platforms—including Epic, Cerner, Athenahealth, eClinicalWorks, and Allscripts—as well as specialized clinic management tools. We leverage HL7, FHIR, and secure REST APIs to read necessary intake or clinical data and sync finalized authorization statuses without disrupting your clinical workflows.",
  },
  {
    question: "How does the 'Human-in-the-Loop' review work for prior authorizations?",
    answer:
      "AI handles the repetitive extraction, rule-checking, and form-filling, but high-risk decisions, missing attachments, or payer denial flags are routed to your designated clinical staff or specialists. Your team maintains final oversight and sign-off on submission, guaranteeing clinical safety and 100% adherence to hospital protocols.",
  },
  {
    question: "Can your system handle complex payer-specific guidelines and rules?",
    answer:
      "Yes. Greek Root AI automatically maps and tracks changing prior authorization requirements across major national, regional, and commercial payers (including Medicare, Medicaid, and BCBS). We continuously update rule checklists based on actual approval outcomes to catch missing clinical documentation before submissions occur.",
  },
  {
    question: "How long does it take to implement Greek Root AI in our clinic or hospital?",
    answer:
      "Implementation typically ranges from 3 to 6 weeks depending on department size and workflow complexity. We start with a 1-week workflow and bottleneck audit, build and test integrations in a staged environment during weeks 2–4, and launch with supervised pilot workflows before scaling across clinical units.",
  },
  {
    question: "What happens if a claim or prior authorization is denied?",
    answer:
      "When a denial occurs, the system immediately flags the exception, extracts the payer's exact reason code, and matches it with the necessary missing clinical evidence from the patient record. It compiles the appeal packet for rapid review and submission, reducing typical denial follow-up turnaround times by up to 70%.",
  },
];

export default function SecurityFAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
              Trust & Transparency
            </span>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Security & <span className="text-emerald-700">FAQ.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              Enterprise-grade safeguards and clear answers regarding our clinical
              automation protocols, EHR safety, and workflow implementation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECURITY HIGHLIGHTS */}
      <section className="border-b border-neutral-100 py-20 sm:py-24 bg-neutral-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Data Safeguards
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Clinical Security Architecture
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {securityFeatures.map((feat, index) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.08,
                    ease: "easeOut",
                  }}
                  className="group relative flex flex-col justify-between rounded-[2px] border border-neutral-200 bg-white p-7 transition-all duration-300 hover:border-emerald-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.04)] sm:p-8"
                >
                  <div className="absolute left-0 top-0 h-[2px] w-0 bg-emerald-600 transition-all duration-300 group-hover:w-full" />

                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-neutral-200 bg-neutral-50 transition-colors group-hover:border-emerald-200 group-hover:bg-emerald-50">
                      <Icon className="h-5 w-5 text-neutral-800 transition-colors group-hover:text-emerald-700" />
                    </div>

                    <h3 className="mt-6 text-base font-semibold tracking-tight text-neutral-950">
                      {feat.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                      {feat.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ ACCORDION SECTION */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center sm:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Common Queries
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={index} className="py-4 sm:py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 py-2 text-left transition-colors duration-150 hover:text-emerald-800"
                  >
                    <span className="text-base font-medium tracking-tight text-neutral-950 sm:text-lg">
                      {faq.question}
                    </span>
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] border border-neutral-200 bg-neutral-50 text-neutral-600">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5 text-neutral-800" />
                      ) : (
                        <Plus className="h-3.5 w-3.5 text-neutral-800" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pb-4 pt-2 text-sm leading-relaxed text-neutral-600 sm:pb-5">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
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
                Security & Compliance
              </span>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Have specific security or integration requirements?
              </h2>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                Contact our operations team to review technical specifications,
                BAAs, and EHR connection protocols.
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
