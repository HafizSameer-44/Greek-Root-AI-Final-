"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Mail,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

const workflowOptions = [
  "Prior Authorization",
  "Patient Intake",
  "Eligibility Verification",
  "Denial Appeals",
  "Billing & Claims Sync",
  "Custom Routing",
];

const segmentOptions = ["Clinics", "Hospitals", "Specialty Practices"];

export default function RequestReviewPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [segment, setSegment] = useState("Clinics");
  const [ehrSystem, setEhrSystem] = useState("");
  const [workflows, setWorkflows] = useState<string[]>([
    "Prior Authorization",
  ]);
  const [notes, setNotes] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const toggleWorkflow = (item: string) => {
    setWorkflows((prev) =>
      prev.includes(item) ? prev.filter((w) => w !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/request-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          organization,
          segment,
          ehrSystem,
          workflows,
          notes,
          companyWebsite,
        }),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "Submission failed. Please try again.");
        return;
      }

      setStatus("success");
      setFullName("");
      setEmail("");
      setOrganization("");
      setEhrSystem("");
      setNotes("");
    } catch {
      setStatus("error");
      setErrorMessage("Network error while sending your request.");
    }
  };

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
              Direct Intake · contact@greekroot.org
            </span>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Request a <span className="text-emerald-700">Review.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-600 sm:text-lg">
              Share your current intake, prior authorization, or revenue cycle
              bottlenecks. Every submission routes directly to{" "}
              <span className="font-medium text-neutral-950">
                contact@greekroot.org
              </span>
              .
            </p>
          </motion.div>
        </div>
      </section>

      {/* FORM & SIDEBAR */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-[2px] border border-neutral-200 bg-white p-6 sm:p-10 lg:col-span-8">
            {status === "success" ? (
              <div className="rounded-[2px] border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-emerald-800">
                  <span className="flex h-6 w-6 items-center justify-center rounded-[2px] bg-emerald-700 text-white">
                    <Check className="h-4 w-4 stroke-[2.5]" />
                  </span>
                  <h2 className="text-xl font-semibold">
                    Review Request Sent
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-7 text-neutral-700">
                  Your workflow details have been routed to{" "}
                  <span className="font-semibold text-neutral-950">
                    contact@greekroot.org
                  </span>
                  . We will follow up with next steps and scoping questions.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="rounded-[2px] bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                  >
                    Submit Another Request
                  </button>
                  <Link
                    href="/resources/workflows"
                    className="rounded-[2px] border border-neutral-300 bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-950"
                  >
                    View Workflow Map
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="companyWebsite">Website</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-700"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Dr. Sarah Patel"
                      className="mt-2 w-full rounded-[2px] border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 outline-none transition-colors focus:border-emerald-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-700"
                    >
                      Work Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@clinic.org"
                      className="mt-2 w-full rounded-[2px] border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 outline-none transition-colors focus:border-emerald-700"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="organization"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-700"
                    >
                      Clinic / Hospital / Practice *
                    </label>
                    <input
                      id="organization"
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Northside Specialty Group"
                      className="mt-2 w-full rounded-[2px] border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 outline-none transition-colors focus:border-emerald-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ehrSystem"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-700"
                    >
                      EHR / Practice System
                    </label>
                    <input
                      id="ehrSystem"
                      type="text"
                      value={ehrSystem}
                      onChange={(e) => setEhrSystem(e.target.value)}
                      placeholder="Epic, Athenahealth, eClinicalWorks..."
                      className="mt-2 w-full rounded-[2px] border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 outline-none transition-colors focus:border-emerald-700"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-700">
                    Organization Segment
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {segmentOptions.map((option) => {
                      const active = segment === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSegment(option)}
                          className={
                            active
                              ? "rounded-[2px] border border-neutral-950 bg-neutral-950 px-4 py-2 text-xs font-semibold text-white"
                              : "rounded-[2px] border border-neutral-300 bg-white px-4 py-2 text-xs font-medium text-neutral-700 hover:border-neutral-950"
                          }
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-700">
                    Priority Workflows
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {workflowOptions.map((item) => {
                      const selected = workflows.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleWorkflow(item)}
                          className={
                            selected
                              ? "inline-flex items-center gap-1.5 rounded-[2px] border border-emerald-700 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900"
                              : "inline-flex items-center gap-1.5 rounded-[2px] border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-xs font-medium text-neutral-700 hover:border-neutral-400"
                          }
                        >
                          {selected && <Check className="h-3.5 w-3.5" />}
                          <span>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-neutral-700"
                  >
                    Current Bottlenecks &amp; Scope *
                  </label>
                  <textarea
                    id="notes"
                    rows={5}
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly describe your weekly prior-auth volume, payer delays, or intake handoffs..."
                    className="mt-2 w-full rounded-[2px] border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-950 outline-none transition-colors focus:border-emerald-700"
                  />
                </div>

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-[2px] border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="flex flex-col items-start justify-between gap-4 border-t border-neutral-100 pt-6 sm:flex-row sm:items-center">
                  <p className="text-xs text-neutral-500">
                    Sent directly to{" "}
                    <span className="font-medium text-neutral-800">
                      contact@greekroot.org
                    </span>{" "}
                    with reply-to set to your work email.
                  </p>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-neutral-950 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-60 sm:w-auto"
                  >
                    <span>
                      {status === "submitting" ? "Sending..." : "Submit Request"}
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-[2px] border border-neutral-200 bg-neutral-50/70 p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
                <Mail className="h-4 w-4" />
                <span>Direct Inbox</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-neutral-600">
                Prefer sending documents or questions directly from your mail
                client?
              </p>
              <a
                href="mailto:contact@greekroot.org"
                className="mt-4 inline-flex items-center gap-2 rounded-[2px] border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:border-neutral-950"
              >
                <span>contact@greekroot.org</span>
              </a>
            </div>

            <div className="rounded-[2px] border border-neutral-200 bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-800">
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
                <span>What Happens Next</span>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-neutral-600">
                <li>1. We review your queues and EHR context.</li>
                <li>2. We flag where human-in-the-loop gates belong.</li>
                <li>3. We outline a phased pilot without rip-and-replace.</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
