"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, AlertCircle } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "invalid" | "submitting" | "success"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);

    if (value && !validateEmail(value)) {
      setStatus("invalid");
      setErrorMessage("Please enter a valid email address.");
    } else {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email) {
      setStatus("invalid");
      setErrorMessage("Email address is required.");
      return;
    }

    if (!validateEmail(email)) {
      setStatus("invalid");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to subscribe");
      }

      setStatus("success");
      setEmail("");

      // Reset success message after 3 seconds
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    } catch (error) {
      console.error("[newsletter] Error:", error);
      setStatus("invalid");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <form
      className="flex flex-col gap-2 md:gap-3"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="relative">
        <input
          type="email"
          value={email}
          onChange={handleChange}
          placeholder="Enter your email"
          className={`w-full bg-foreground/3 border rounded-lg px-4 py-2.5 text-sm font-heading text-foreground focus:outline-none focus:ring-1 transition-all placeholder:text-muted/50 ${
            status === "invalid"
              ? "border-red-500/50 focus:border-red-500 focus:ring-red-500"
              : status === "success"
                ? "border-green-500/50 focus:border-green-500 focus:ring-green-500"
                : "border-border/50 focus:border-accent focus:ring-accent"
          }`}
          aria-label="Email address for newsletter"
          aria-invalid={status === "invalid"}
          aria-describedby={
            status === "invalid" ? "newsletter-error" : undefined
          }
          disabled={status === "submitting" || status === "success"}
        />
      </div>

      <AnimatePresence mode="wait">
        {status === "invalid" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-red-500 text-xs font-body flex items-center gap-1"
            id="newsletter-error"
            role="alert"
          >
            <AlertCircle className="w-3 h-3" />
            {errorMessage}
          </motion.div>
        )}

        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-green-500 text-xs font-body flex items-center gap-1"
            role="status"
            aria-live="polite"
          >
            <CheckCircle2 className="w-3 h-3" />
            Successfully subscribed!
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={
          status === "submitting" ||
          status === "success" ||
          status === "invalid" ||
          !email
        }
        className="w-full bg-accent text-background font-heading font-medium py-2.5 rounded-xl leading-none hover:bg-foreground/90 active:scale-[0.98] transition-all text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {status === "submitting" ? (
          <>
            <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
            Subscribing...
          </>
        ) : status === "success" ? (
          "✅ Subscribed"
        ) : (
          "Join the Pack 🔥"
        )}
      </button>
    </form>
  );
}
