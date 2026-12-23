
"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  ClipboardList,
  Clock3,
  Workflow,
  CheckCircle2,
  Building2,
  FileText,
  RefreshCw,
  Stethoscope,
  Users,
} from "lucide-react"

import { Hero } from "@/components/hero"

const services = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Eligibility Verification",
    description:
      "Simplify insurance eligibility checks and organize coverage information through structured automated workflows.",
    tags: ["Coverage Checks", "Insurance Data"],
  },
  {
    number: "02",
    icon: FileCheck2,
    title: "Prior Authorization",
    description:
      "Streamline authorization paperwork, organize required documentation, and simplify submission workflows.",
    tags: ["Authorization", "Documentation"],
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Denial Appeals",
    description:
      "Organize denial information, supporting documents, and appeal preparation workflows.",
    tags: ["Denial Management", "Appeal Support"],
  },
  {
    number: "04",
    icon: FileText,
    title: "Patient Intake & Documentation",
    description:
      "Simplify repetitive administrative tasks by organizing patient intake and document workflows.",
    tags: ["Patient Intake", "Digital Forms"],
  },
  {
    number: "05",
    icon: RefreshCw,
    title: "Billing & Claims Workflows",
    description:
      "Make billing administration more organized through structured document and claims workflows.",
    tags: ["Claims", "Billing Operations"],
  },
  {
    number: "06",
    icon: Workflow,
    title: "Custom Healthcare Automation",
    description:
      "Build AI-powered automation around the specific administrative processes your healthcare organization needs.",
    tags: ["Custom Workflows", "AI Automation"],
  },
]

const challenges = [
  {
    icon: FileText,
    title: "Manual Documentation",
    description:
      "Repetitive forms and document handling consume valuable administrative time.",
  },
  {
    icon: Clock3,
    title: "Time-Consuming Tasks",
    description:
      "Repeated administrative processes can slow down everyday operations.",
  },
  {
    icon: ShieldCheck,
    title: "Insurance Verification",
    description:
      "Insurance checks often require repetitive information gathering.",
  },
  {
    icon: Workflow,
    title: "Disconnected Workflows",
    description:
      "Information moving between different processes can create unnecessary complexity.",
  },
]

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn how your healthcare administrative workflows operate and identify repetitive tasks.",
    label: "Understand your needs",
  },
  {
    number: "02",
    title: "Automate",
    description:
      "We design custom AI-powered workflows around your organization's operational requirements.",
    label: "Build your solution",
  },
  {
    number: "03",
    title: "Improve",
    description:
      "Your team can work with more organized processes while maintaining human oversight.",
    label: "Support your workflow",
  },
]

const benefits = [
  "Healthcare-focused automation",
  "Reduced repetitive administration",
  "Organized documentation processes",
  "Human review and oversight",
  "Solutions designed around your operations",
]

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-950">

      {/* HERO SECTION */}
      <Hero />

      {/* HEALTHCARE CHALLENGES */}
      <section className="border-y border-neutral-200 bg-neutral-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                The Challenge
              </span>

              <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Healthcare teams deserve better than endless paperwork.
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-neutral-600 sm:text-base">
                Hospitals and clinics manage countless administrative
                processes every day. From insurance verification to
                authorization requests, repetitive paperwork takes
                valuable time away from important work.
              </p>
            </motion.div>

            <div className="grid gap-3 sm:grid-cols-2">
              {challenges.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.08,
                  }}
                  className="group border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_12px_30px_rgba(15,23,42,0.05)]"
                >
                  <item.icon className="h-5 w-5 text-emerald-700 transition-transform duration-300 group-hover:scale-110" />

                  <h3 className="mt-5 text-sm font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-neutral-500">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="scroll-mt-24 py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">

            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Our Services
              </span>

              <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Intelligent automation for healthcare operations.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-600 sm:text-base">
                Practical AI-powered solutions designed to simplify
                administrative workflows across healthcare organizations.
              </p>
            </div>

            <Link
              href="/services"
              className="group inline-flex w-fit items-center gap-2 text-sm font-medium text-neutral-900 transition-colors hover:text-emerald-700"
            >
              Explore all services
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service, i) => (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative flex min-h-[290px] flex-col overflow-hidden border border-neutral-200 bg-white p-7 transition-all duration-300 hover:border-emerald-300 hover:shadow-[0_18px_45px_rgba(15,23,42,0.07)]"
              >
                <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-emerald-600 transition-transform duration-300 group-hover:scale-x-100" />

                <div className="flex items-center justify-between">

                  <div className="flex h-12 w-12 items-center justify-center border border-neutral-200 bg-neutral-50 transition-all duration-300 group-hover:border-emerald-200 group-hover:bg-emerald-50">
                    <service.icon className="h-5 w-5 text-neutral-700 transition-all duration-300 group-hover:scale-110 group-hover:text-emerald-700" />
                  </div>

                  <span className="text-xs font-medium tracking-wider text-neutral-300 transition-colors group-hover:text-emerald-700">
                    {service.number}
                  </span>

                </div>

                <h3 className="mt-8 text-lg font-semibold tracking-tight text-neutral-950">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-neutral-500">
                  {service.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-[10px] font-medium text-neutral-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pointer-events-none absolute bottom-0 right-0 h-24 w-24 translate-x-8 translate-y-8 rounded-full bg-emerald-50 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="scroll-mt-24 border-y border-neutral-200 bg-neutral-50/70 py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mx-auto max-w-2xl text-center">

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              How We Work
            </span>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              A smarter approach to healthcare automation.
            </h2>

            <p className="mt-5 text-sm leading-7 text-neutral-600 sm:text-base">
              Every healthcare organization works differently.
              We build around your processes, your challenges,
              and your operational needs.
            </p>

          </div>

          <div className="relative mt-16 grid gap-5 md:grid-cols-3">

            <div className="absolute left-[16%] right-[16%] top-7 hidden h-px bg-neutral-200 md:block">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full origin-left bg-emerald-500"
              />
            </div>

            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.15,
                }}
                className="relative border border-neutral-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_15px_35px_rgba(15,23,42,0.05)]"
              >

                <div className="relative z-10 flex h-14 w-14 items-center justify-center border border-emerald-200 bg-emerald-50 text-sm font-semibold text-emerald-800">
                  {step.number}
                </div>

                <h3 className="mt-9 text-xl font-semibold tracking-tight">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-neutral-500">
                  {step.description}
                </p>

                <div className="mt-7 flex items-center gap-2 text-xs font-medium text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  {step.label}
                </div>

              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* WHY GREEK ROOT AI */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >

              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Why Greek Root AI
              </span>

              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Technology should support healthcare teams, not complicate their work.
              </h2>

              <p className="mt-5 text-sm leading-7 text-neutral-600 sm:text-base">
                We focus on practical AI solutions that fit healthcare
                administrative workflows. Our goal is to make repetitive
                processes easier to manage while keeping people involved
                in important decisions.
              </p>

            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border border-neutral-200 bg-neutral-50/70 p-7 sm:p-9"
            >

              <div className="flex items-center gap-3 border-b border-neutral-200 pb-5">

                <div className="flex h-11 w-11 items-center justify-center border border-emerald-100 bg-emerald-50">
                  <Building2 className="h-5 w-5 text-emerald-700" />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    Healthcare-focused
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    Designed around operational needs
                  </p>
                </div>

              </div>

              {benefits.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border-b border-neutral-200 py-4 last:border-0"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                  <span className="text-sm text-neutral-700">
                    {item}
                  </span>
                </div>
              ))}

            </motion.div>

          </div>
        </div>
      </section>

      {/* FINAL CONTACT CTA */}
      <section className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">

        <div className="relative mx-auto max-w-7xl overflow-hidden border border-neutral-800 bg-neutral-950 px-7 py-16 sm:px-14 sm:py-20">

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_85%_50%,rgba(16,185,129,0.18),transparent_70%)]"
          />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative z-10 max-w-2xl"
          >

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
              Let's Work Together
            </span>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Let's make healthcare operations simpler.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-neutral-400 sm:text-base">
              Have repetitive administrative processes slowing
              your healthcare team down? Let's explore how AI
              automation can help.
            </p>

            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 bg-white px-7 py-3.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-emerald-50"
            >
              Contact Greek Root AI
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

          </motion.div>

        </div>
      </section>

      {/* HOMEPAGE ENDS HERE — EXISTING FOOTER IS SEPARATE */}

    </main>
  )
}