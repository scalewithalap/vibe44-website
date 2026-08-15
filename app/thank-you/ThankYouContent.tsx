"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import {
  CheckCircle,
  ArrowLeft,
  Mail,
  Calendar,
  Sparkles,
  User,
  MessageSquare,
} from "lucide-react";
import { Github } from "@/components/ui/GithubIcon";
import type { ProductType } from "@/lib/checkout-store";

interface ThankYouContentProps {
  productName?: string;
  productType?: ProductType;
  customerEmail?: string;
}

/**
 * Thank You Page — Post-Purchase Success
 *
 * Displays product-specific content based on what the customer purchased:
 * - Consultation Plan → Check email for booking link
 * - Source Code Plans → Check email/GitHub for repository invite
 */
export function ThankYouContent({
  productName,
  productType,
  customerEmail,
}: ThankYouContentProps) {
  const shouldReduceMotion = useReducedMotion();
  const duration = shouldReduceMotion ? 0 : 0.6;

  const isConsultation = productType === "consultation";
  const hasOnboardingCall = productType === "source-code-onboarding";

  // Mask email for display: a****@gmail.com
  const maskedEmail = customerEmail
    ? customerEmail.replace(/^(.*)(@.*)$/, (_, local, domain) => {
        if (local.length <= 6) {
          return `${local.slice(0, 1)}••••••••${local.slice(-1)}${domain}`;
        }
        return `${local.slice(0, 4)}••••••••${local.slice(-2)}${domain}`;
      })
    : null;

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 relative overflow-hidden">
      {/* Background atmospheric gradients */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-green-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-violet-900/15 blur-[120px]" />
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-cyan-900/10 blur-[100px]" />
      </div>

      <div className="max-w-3xl w-full text-center">
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration, type: "spring", stiffness: 200, damping: 15 }}
          className="mx-auto mb-6 w-25 h-25 rounded-full bg-green-500/5 border border-green-500/20 flex items-center justify-center"
        >
          <CheckCircle className="w-12.5 h-12.5 text-green-400" />
        </motion.div>

        {/* Product Name Badge */}
        {productName && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span className="text-sm font-medium text-accent">
              {productName}
            </span>
          </motion.div>
        )}

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.15 }}
          className="text-3xl sm:text-4xl font-heading font-bold text-foreground mb-2"
        >
          Payment Successful!
        </motion.h1>

        {/* Subtitle — customized by product type */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.25 }}
          className="text-muted text-lg leading-relaxed mb-4"
        >
          {isConsultation
            ? "Thank you for purchasing the Vibe44 consultation plan. Your booking link is on its way."
            : hasOnboardingCall
              ? `Thank you for purchasing ${productName ?? "Vibe44"}. Your GitHub repository invite and onboarding call booking link are on their way.`
              : `Thank you for purchasing ${productName ?? "Vibe44"}. Your GitHub repository invite is on its way.`}
        </motion.p>

        {/* Customer Email Confirmation */}
        {maskedEmail && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, delay: 0.3 }}
            className="flex items-center justify-center gap-2 mb-6 text-md text-muted"
          >
            <User className="w-4 h-4" />
            <span>
              A confirmation email has been sent to{" "}
              <span className="text-gradient font-medium">{maskedEmail}</span>
            </span>
          </motion.div>
        )}

        {/* Steps — customized by product type */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.35 }}
          className="space-y-4 mb-10"
        >
          {/* Step 1: Always check email */}
          <div className="flex items-start gap-4 p-4 rounded-xl border border-border/50 bg-foreground/2 text-left">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-accent font-medium text-sm mb-1">
                1. Check your email
              </p>
              <p className="text-muted text-sm leading-relaxed">
                {isConsultation
                  ? "You'll receive an email with your exclusive, single-use booking link to schedule your 45-minute consultation."
                  : "You'll receive a confirmation email from Creem with your purchase receipt."}
              </p>
            </div>
          </div>

          {/* Step 2: Product-specific action */}
          {isConsultation ? (
            <div className="flex items-start gap-4 p-4 rounded-xl border border-border/50 bg-foreground/2 text-left">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-accent font-medium text-sm mb-1">
                  2. Book your preferred time
                </p>
                <p className="text-muted text-sm leading-relaxed">
                  Use the booking link in your email to choose a time that works
                  for you. Both you and your consultant will receive calendar
                  invites automatically.
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-start gap-4 p-4 rounded-xl border border-border/50 bg-foreground/2 text-left">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0">
                  <Github className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-accent font-medium text-sm mb-1">
                    2. Accept the GitHub invite
                  </p>
                  <p className="text-muted text-sm leading-relaxed">
                    A repository invitation will be sent to the GitHub username
                    you provided during checkout. Accept it to access the full
                    source code.
                  </p>
                </div>
              </div>

              {/* Onboarding call step — only for Growth & Agency */}
              {hasOnboardingCall && (
                <div className="flex items-start gap-4 p-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-left">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/15 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-accent font-medium text-sm mb-1">
                      3. Book your onboarding call
                    </p>
                    <p className="text-muted text-sm leading-relaxed">
                      Check your email for a link to book your complimentary
                      30-minute onboarding call. We'll walk through your project
                      setup and architecture together.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4 p-4 rounded-xl border border-border/50 bg-indigo-500/10 text-left">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5 text-indigo-400" />
                </div>
                <div className="flex-1">
                  <p className="text-accent font-medium text-sm mb-1">
                    {hasOnboardingCall ? "4" : "3"}. Join the Discord Server
                  </p>
                  <p className="text-muted text-sm leading-relaxed mb-3">
                    Connect with other founders, get priority support, and share
                    your progress in our private Discord.
                  </p>
                  <Link
                    href="https://discord.gg/BK2JRtck"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500 text-white text-xs font-semibold hover:bg-indigo-600 transition-colors"
                  >
                    Join Now 🚀
                  </Link>
                </div>
              </div>
            </>
          )}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.45 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to homepage
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
