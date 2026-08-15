"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import {
  XCircle,
  ArrowLeft,
  RefreshCcw,
  CreditCard,
  HelpCircle,
  ShieldAlert,
} from "lucide-react";

/**
 * Payment Failed Page — Post-Purchase Failure
 *
 * Displayed if a Creem checkout fails or is canceled.
 * Shows actionable recovery steps to help the customer retry.
 *
 * Note: No product metadata is available because the webhook only fires
 * on successful payments. The content is generic but helpful.
 */
export function PaymentFailedContent() {
  const shouldReduceMotion = useReducedMotion();
  const duration = shouldReduceMotion ? 0 : 0.6;

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background atmospheric gradients */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-red-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-orange-900/15 blur-[120px]" />
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-rose-900/10 blur-[100px]" />
      </div>

      <div className="max-w-lg w-full text-center">
        {/* Error Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration, type: "spring", stiffness: 200, damping: 15 }}
          className="mx-auto mb-8 w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center"
        >
          <XCircle className="w-10 h-10 text-red-400" />
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.15 }}
          className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-4"
        >
          Payment Failed
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.25 }}
          className="text-muted text-lg leading-relaxed mb-10"
        >
          Something went wrong with your payment. Your card has{" "}
          <span className="text-foreground font-medium">not</span> been charged.
        </motion.p>

        {/* Recovery Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.35 }}
          className="space-y-4 mb-10"
        >
          <div className="flex items-start gap-4 p-4 rounded-xl border border-border/50 bg-foreground/2 text-left">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0">
              <CreditCard className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <p className="text-foreground font-medium text-sm mb-1">
                Check your payment details
              </p>
              <p className="text-muted text-sm leading-relaxed">
                Verify your card number, expiration date, and CVV are entered
                correctly. Ensure your card has sufficient funds.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl border border-border/50 bg-foreground/2 text-left">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-foreground font-medium text-sm mb-1">
                Try a different payment method
              </p>
              <p className="text-muted text-sm leading-relaxed">
                Your bank may have blocked the transaction. Try a different card
                or contact your bank to authorize the payment.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl border border-border/50 bg-foreground/2 text-left">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-foreground font-medium text-sm mb-1">
                Need help?
              </p>
              <p className="text-muted text-sm leading-relaxed">
                If the problem persists, reach out to us at{" "}
                <a
                  href="mailto:support@vibe44.com"
                  className="text-accent hover:underline"
                >
                  support@vibe44.com
                </a>{" "}
                and we'll sort it out.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/#pricing"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-foreground text-background font-medium text-sm rounded-full hover:bg-foreground/90 transition-colors w-full sm:w-auto"
          >
            <RefreshCcw className="w-4 h-4" />
            Retry Checkout
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors mt-4 sm:mt-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to homepage
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
