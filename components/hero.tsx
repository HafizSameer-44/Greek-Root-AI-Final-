"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, FileText, CheckCircle2, Sparkles } from "lucide-react"

const docs = [
  { name: "Prior_Auth_Request.pdf", meta: "Payer Review" },
  { name: "Patient_Intake_Form.pdf", meta: "Front Desk" },
  { name: "Insurance_Claim_204.pdf", meta: "Billing Queue" },
]

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-white pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-[72px] lg:pb-12">
      {/* Subtle ambient depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_55%_at_72%_50%,rgba(16,185,129,0.10),transparent_72%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.03)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black_20%,transparent_100%)]"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: Strictly Tagline + Description + 2 Buttons */}
        <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="max-w-xl text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-neutral-950 sm:text-5xl lg:text-[58px]"
          >
            End hospital paperwork.{" "}
            <span className="text-emerald-700">Focus on patients.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-neutral-600 sm:mt-5 sm:text-lg"
          >
            Greek Root AI builds custom automation for hospitals and clinics—turning
            manual intake, prior authorizations, and billing forms into clean,
            automated workflows.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: "easeOut" }}
            className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center lg:justify-start"
          >
            <Link
              href="/request-review"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-neutral-950 px-6 py-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-neutral-800 sm:w-auto sm:px-7"
            >
              <span>Request a Review</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/how-it-works"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-neutral-300 bg-white px-6 py-3.5 text-sm font-medium text-neutral-900 transition-colors duration-200 hover:border-neutral-950 sm:w-auto sm:px-7"
            >
              <span>How It Works</span>
            </Link>
          </motion.div>
        </div>

        {/* Right: Lag-Free Paperwork → Automated Clearance Visual */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
          className="mx-auto flex w-full max-w-md items-center justify-center lg:col-span-6 lg:max-w-lg"
        >
          <div className="relative w-full overflow-hidden rounded-[4px] border border-neutral-200/90 bg-white p-4 shadow-[0_24px_60px_rgba(15,23,42,0.08)] sm:p-7">
            {/* Header */}
            <div className="relative z-10 flex items-center justify-between gap-2 border-b border-neutral-200/80 pb-3.5 sm:pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                <span className="text-xs font-semibold tracking-tight text-neutral-900">
                  Greek Root AI
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-[2px] bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-800 sm:text-[11px]">
                <Sparkles className="h-3 w-3" />
                Auto-Clearing
              </span>
            </div>

            {/* Live Document Rows (staggered professional entrance) */}
            <div className="relative z-10 mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
              {docs.map((doc, i) => (
                <motion.div
                  key={doc.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.22 + i * 0.08,
                    ease: "easeOut",
                  }}
                  className="relative flex items-center justify-between gap-2.5 rounded-[2px] border border-neutral-200 bg-neutral-50/70 px-3 py-3 sm:gap-3 sm:px-4 sm:py-3.5"
                >
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-neutral-200 bg-white text-neutral-600 sm:h-9 sm:w-9">
                      <FileText className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 text-left">
                      <p className="truncate text-xs font-medium text-neutral-900 sm:text-sm">
                        {doc.name}
                      </p>
                      <p className="truncate text-[10px] text-neutral-500 sm:text-[11px]">
                        {doc.meta}
                      </p>
                    </div>
                  </div>

                  {/* Subtle GPU-friendly opacity pulse */}
                  <motion.div
                    animate={{ opacity: [0.68, 1, 0.68] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      delay: i * 0.7,
                      ease: "easeInOut",
                    }}
                    className="inline-flex shrink-0 items-center gap-1 rounded-[2px] border border-emerald-200 bg-emerald-50 px-2 py-1 text-[10px] font-medium text-emerald-800 will-change-[opacity] sm:gap-1.5 sm:px-2.5 sm:text-[11px]"
                  >
                    <CheckCircle2 className="h-3 w-3 text-emerald-700 sm:h-3.5 sm:w-3.5" />
                    Cleared
                  </motion.div>
                </motion.div>
              ))}
            </div>

            {/* Progress Bar Indicator */}
            <div className="relative z-10 mt-4 border-t border-neutral-200/80 pt-3.5 sm:mt-5 sm:pt-4">
              <div className="flex items-center justify-between text-[10px] text-neutral-500 sm:text-[11px]">
                <span>Manual paperwork removed</span>
                <span className="font-medium text-neutral-900">EHR Synced</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                <motion.div
                  animate={{ x: ["-60%", "140%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full w-1/2 rounded-full bg-emerald-600 will-change-transform"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
