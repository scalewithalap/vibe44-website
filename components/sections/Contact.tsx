"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle,
  Clock,
  Mail,
  Loader2,
  Send,
  AlertCircle,
} from "lucide-react";
import { Github } from "../ui/GithubIcon";
import { Linkedin } from "@/components/ui/LinkedinIcon";
import Link from "next/link";

import { BorderGlow } from "@/components/ui/BorderGlow";
import { ShinyText } from "@/components/ui/ShinyText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Contact() {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [shake, setShake] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
    agreed: false,
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
    agreed: "",
  });

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    mobile: false,
    subject: false,
    message: false,
    agreed: false,
  });

  const validateField = (name: string, value: string | boolean) => {
    let error = "";
    if (name === "name") {
      if (typeof value === "string" && !value.trim())
        error = "Name is required!";
      else if (typeof value === "string" && value.trim().length < 2)
        error = "Must be at least 2 characters!";
    } else if (name === "email") {
      if (typeof value === "string" && !value.trim())
        error = "Email is required!";
      else if (
        typeof value === "string" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      )
        error = "Please enter a valid email!";
    } else if (name === "mobile") {
      if (typeof value === "string" && !value.trim())
        error = "Mobile is required!";
      else if (
        typeof value === "string" &&
        !/^\+?[0-9\s\-()]{7,15}$/.test(value)
      )
        error = "Please enter a valid number!";
    } else if (name === "subject") {
      if (typeof value === "string" && !value.trim())
        error = "Subject is required!";
    } else if (name === "message") {
      if (typeof value === "string" && !value.trim())
        error = "Message is required!";
      else if (typeof value === "string" && value.trim().length < 10)
        error = "Message must be at least 10 characters!";
    } else if (name === "agreed") {
      if (value !== true)
        error = "You must agree to the Terms of Service & Privacy Policy!";
    }
    return error;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;
    const val =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    setFormData((prev) => ({ ...prev, [name]: val }));

    if (touched[name as keyof typeof touched]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, val) }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;
    const val =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, val) }));
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate all fields before submission
    const newErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      mobile: validateField("mobile", formData.mobile),
      subject: validateField("subject", formData.subject),
      message: validateField("message", formData.message),
      agreed: validateField("agreed", formData.agreed),
    };

    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      mobile: true,
      subject: true,
      message: true,
      agreed: true,
    });

    if (Object.values(newErrors).some((err) => err !== "")) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to submit");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        mobile: "",
        subject: "",
        message: "",
        agreed: false,
      });
      setTouched({
        name: false,
        email: false,
        mobile: false,
        subject: false,
        message: false,
        agreed: false,
      });

      // Reset after a few seconds
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section className="relative pt-8 sm:pt-12 md:pt-16 pb-6 sm:pb-9 md:pb-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-8 items-start md:items-center">
        {/* Left Column */}
        <div className="flex flex-col justify-center px-1 md:px-0">
          <div className="text-center md:text-left mb-2">
            <h3 className="text-xs md:text-sm font-heading text-muted mb-2 tracking-widest uppercase flex items-center md:justify-start justify-center gap-2">
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-orange-600 dark:bg-orange-400 animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.5)]" />
              GET IN TOUCH
            </h3>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-heading mb-2 leading-[1.05] font-semibold">
              <ShinyText text="Have Questions?" className="text-foreground" />{" "}
              <span className="text-gradient">Let's Talk.</span>
            </h2>
            <p className="text-muted text-sm leading-snug md:text-lg font-body w-full px-0 sm:px-16 md:px-0">
              Whether you need custom pricing, have technical questions, or want
              to see a demo, we're here to help.
            </p>
          </div>

          <div className="flex justify-center md:justify-start items-center gap-2 text-muted font-heading text-sm sm:text-base mb-4 md:mb-6">
            <Clock className="w-4 h-4 text-accent animate-pulse" />
            <span>
              Average response time:{" "}
              <span className="text-foreground font-semibold">
                &lt; 2 hours
              </span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 md:mb-6">
            <a
              href="mailto:alap@vibe44.com"
              className="group flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-foreground/5 hover:bg-foreground/10 hover:border-accent/50 transition-all cursor-pointer"
            >
              <div className="w-12 h-12 shrink-0 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading font-medium text-foreground cursor-pointer">
                  Email Me
                </h4>
                <p className="text-sm font-body text-muted cursor-pointer break-all">
                  alap@vibe44.com
                </p>
              </div>
            </a>

            <a
              href="https://discord.gg/gG5ahdbtG"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-foreground/5 hover:bg-foreground/10 hover:border-accent/50 transition-all cursor-pointer"
            >
              <div className="w-12 h-12 shrink-0 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                <span
                  className="w-6 h-6 bg-current cursor-pointer"
                  style={{
                    maskImage: "url(https://cdn.simpleicons.org/discord)",
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    maskSize: "contain",
                    WebkitMaskImage: "url(https://cdn.simpleicons.org/discord)",
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    WebkitMaskSize: "contain",
                  }}
                />
              </div>
              <div>
                <h4 className="font-heading font-medium text-foreground cursor-pointer">
                  Join Community
                </h4>
                <p className="text-sm font-body text-muted cursor-pointer">
                  Free Discord Server
                </p>
              </div>
            </a>
          </div>

          <div className="mb-8">
            <h4 className="text-sm font-heading font-medium text-foreground mb-4 text-center md:text-left">
              Connect on Socials
            </h4>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <Link
                href="https://x.com/scalewithalap"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="w-10 h-10 rounded-full bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-foreground hover:border-accent/50 hover:bg-accent/10 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span
                  className="w-4 h-4 bg-current cursor-pointer"
                  style={{
                    maskImage: "url(https://cdn.simpleicons.org/x)",
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    maskSize: "contain",
                    WebkitMaskImage: "url(https://cdn.simpleicons.org/x)",
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    WebkitMaskSize: "contain",
                  }}
                />
              </Link>
              <Link
                href="https://www.linkedin.com/in/scalewithalap"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-foreground hover:border-accent/50 hover:bg-accent/10 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Linkedin
                  className="w-4 h-4 cursor-pointer"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="https://github.com/scalewithalap/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-foreground transition-colors p-2 bg-white/5 border border-white/10 rounded-full"
                aria-label="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link
                href="https://www.instagram.com/scalewithalap"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-foreground hover:border-accent/50 hover:bg-accent/10 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span
                  className="w-4 h-4 bg-current cursor-pointer"
                  style={{
                    maskImage: "url(https://cdn.simpleicons.org/instagram)",
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    maskSize: "contain",
                    WebkitMaskImage:
                      "url(https://cdn.simpleicons.org/instagram)",
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    WebkitMaskSize: "contain",
                  }}
                />
              </Link>
              <Link
                href="https://www.youtube.com/@scalewithalap"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-foreground hover:border-accent/50 hover:bg-accent/10 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span
                  className="w-4 h-4 bg-current cursor-pointer"
                  style={{
                    maskImage: "url(https://cdn.simpleicons.org/youtube)",
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    maskSize: "contain",
                    WebkitMaskImage: "url(https://cdn.simpleicons.org/youtube)",
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    WebkitMaskSize: "contain",
                  }}
                />
              </Link>
              <Link
                href="https://www.threads.com/@scalewithalap"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Threads"
                className="w-10 h-10 rounded-full bg-foreground/3 border border-border/50 flex items-center justify-center text-muted hover:text-foreground hover:border-accent/50 hover:bg-accent/10 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span
                  className="w-4 h-4 bg-current cursor-pointer"
                  style={{
                    maskImage: "url(https://cdn.simpleicons.org/threads)",
                    maskRepeat: "no-repeat",
                    maskPosition: "center",
                    maskSize: "contain",
                    WebkitMaskImage: "url(https://cdn.simpleicons.org/threads)",
                    WebkitMaskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    WebkitMaskSize: "contain",
                  }}
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mx-auto w-full"
        >
          <BorderGlow
            backgroundColor="var(--background)"
            glowColor="220 100% 60%"
          >
            <SpotlightCard spotlightColor="rgba(255, 255, 255, 0.05)">
              <form
                onSubmit={handleSubmit}
                className="space-y-4 p-4 md:p-8 rounded-2xl relative overflow-hidden"
                noValidate
                aria-label="Contact Form"
              >
                <AnimatePresence>
                  {status === "success" && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      role="status"
                      aria-live="polite"
                      className="absolute h-full inset-0 z-20 bg-background/95 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl border border-green-500/20"
                    >
                      <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4 text-green-400">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-heading font-medium text-foreground mb-2">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-muted text-center max-w-xs font-body">
                        I'll get back to you as soon as possible.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center h-6">
                      <label
                        htmlFor="name"
                        className="text-sm font-heading font-medium text-muted"
                      >
                        Full Name
                      </label>
                      <AnimatePresence>
                        {errors.name && (
                          <motion.span
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            id="name-error"
                            className="text-xs font-body text-red-400 bg-red-400/10 px-2 py-0.5 rounded"
                          >
                            {errors.name}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                    <motion.input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      animate={
                        shake && errors.name
                          ? { x: [-10, 10, -10, 10, 0] }
                          : { x: 0 }
                      }
                      transition={{ duration: 0.4 }}
                      className={`w-full bg-foreground/5 border rounded-lg px-4 py-2.5 text-foreground focus:outline-none focus:scale-[1.02] transition-all duration-300 placeholder:text-muted/50 focus:ring-1 ${errors.name ? "border-red-500/50 focus:border-red-500 focus:ring-red-500" : "border-border/50 focus:border-accent focus:ring-accent"}`}
                      placeholder="Alap Putatunda"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center h-6">
                      <label
                        htmlFor="email"
                        className="text-sm font-heading font-medium text-muted"
                      >
                        Official Email
                      </label>
                      <AnimatePresence>
                        {errors.email && (
                          <motion.span
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            id="email-error"
                            className="text-xs font-body text-red-400 bg-red-400/10 px-2 py-0.5 rounded"
                          >
                            {errors.email}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                    <motion.input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                      animate={
                        shake && errors.email
                          ? { x: [-10, 10, -10, 10, 0] }
                          : { x: 0 }
                      }
                      transition={{ duration: 0.4 }}
                      className={`w-full bg-foreground/5 border rounded-lg px-4 py-2.5 text-foreground focus:outline-none focus:scale-[1.02] transition-all duration-300 placeholder:text-muted/50 focus:ring-1 ${errors.email ? "border-red-500/50 focus:border-red-500 focus:ring-red-500" : "border-border/50 focus:border-accent focus:ring-accent"}`}
                      placeholder="alap@vibe44.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center h-6">
                      <label
                        htmlFor="mobile"
                        className="text-sm font-heading font-medium text-muted"
                      >
                        Mobile Number
                      </label>
                      <AnimatePresence>
                        {errors.mobile && (
                          <motion.span
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            id="mobile-error"
                            className="text-xs font-body text-red-400 bg-red-400/10 px-2 py-0.5 rounded"
                          >
                            {errors.mobile}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                    <motion.input
                      type="tel"
                      id="mobile"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      aria-invalid={!!errors.mobile}
                      aria-describedby={
                        errors.mobile ? "mobile-error" : undefined
                      }
                      animate={
                        shake && errors.mobile
                          ? { x: [-10, 10, -10, 10, 0] }
                          : { x: 0 }
                      }
                      transition={{ duration: 0.4 }}
                      className={`w-full bg-foreground/5 border rounded-lg px-4 py-2.5 text-foreground focus:outline-none focus:scale-[1.02] transition-all duration-300 placeholder:text-muted/50 focus:ring-1 ${errors.mobile ? "border-red-500/50 focus:border-red-500 focus:ring-red-500" : "border-border/50 focus:border-accent focus:ring-accent"}`}
                      placeholder="+12135550123"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center h-6">
                      <label
                        htmlFor="subject"
                        className="text-sm font-heading font-medium text-muted"
                      >
                        Subject
                      </label>
                      <AnimatePresence>
                        {errors.subject && (
                          <motion.span
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            id="subject-error"
                            className="text-xs font-body text-red-400 bg-red-400/10 px-2 py-0.5 rounded"
                          >
                            {errors.subject}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                    <motion.input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      aria-invalid={!!errors.subject}
                      aria-describedby={
                        errors.subject ? "subject-error" : undefined
                      }
                      animate={
                        shake && errors.subject
                          ? { x: [-10, 10, -10, 10, 0] }
                          : { x: 0 }
                      }
                      transition={{ duration: 0.4 }}
                      className={`w-full bg-foreground/5 border rounded-lg px-4 py-2.5 text-foreground focus:outline-none focus:scale-[1.02] transition-all duration-300 placeholder:text-muted/50 focus:ring-1 ${errors.subject ? "border-red-500/50 focus:border-red-500 focus:ring-red-500" : "border-border/50 focus:border-accent focus:ring-accent"}`}
                      placeholder="One-liner Question or Inquiry"
                    />
                  </div>
                </div>
                <div className="space-y-2 relative z-10">
                  <div className="flex justify-between items-center h-6">
                    <label
                      htmlFor="message"
                      className="text-sm font-heading font-medium text-muted"
                    >
                      Your Message
                    </label>
                    <AnimatePresence>
                      {errors.message && (
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          id="message-error"
                          className="text-xs font-body text-red-400 bg-red-400/10 px-2 py-0.5 rounded"
                        >
                          {errors.message}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <motion.textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    rows={5}
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    animate={
                      shake && errors.message
                        ? { x: [-10, 10, -10, 10, 0] }
                        : { x: 0 }
                    }
                    transition={{ duration: 0.4 }}
                    className={`w-full bg-foreground/5 border rounded-lg px-4 py-2.5 text-foreground focus:outline-none focus:scale-[1.02] transition-all duration-300 resize-none placeholder:text-muted/50 focus:ring-1 ${errors.message ? "border-red-500/50 focus:border-red-500 focus:ring-red-500" : "border-border/50 focus:border-accent focus:ring-accent"}`}
                    placeholder="How can I help you? Write your questions here..."
                  />
                </div>
                <div className="relative z-10 flex flex-col gap-1">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center h-6">
                      <input
                        type="checkbox"
                        id="agreed"
                        name="agreed"
                        checked={formData.agreed}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-4 h-4 rounded border-border/50 bg-foreground/5 text-accent focus:ring-accent cursor-pointer"
                        required
                      />
                    </div>
                    <label
                      htmlFor="agreed"
                      className="text-md font-body text-muted leading-relaxed cursor-pointer"
                    >
                      I have read & agree to the{" "}
                      <Link
                        href="/terms-of-service"
                        target="_blank"
                        className="text-foreground hover:text-accent transition-colors underline decoration-border/50 underline-offset-4"
                      >
                        Terms of Service
                      </Link>{" "}
                      &{" "}
                      <Link
                        href="/privacy-policy"
                        target="_blank"
                        className="text-foreground hover:text-accent transition-colors underline decoration-border/50 underline-offset-4"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </label>
                  </div>
                  <AnimatePresence>
                    {errors.agreed && (
                      <motion.span
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-xs font-body text-red-400 pl-7"
                      >
                        {errors.agreed}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
                <div className="flex justify-end relative z-10">
                  <button
                    type="submit"
                    disabled={status !== "idle" && status !== "error"}
                    aria-disabled={status !== "idle" && status !== "error"}
                    className="w-full hover:scale-105 px-6 bg-accent text-background font-heading font-semibold py-3 rounded-xl leading-none hover:bg-foreground/90 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2 shadow-lg shadow-foreground/10 hover:shadow-foreground/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <span
                      aria-live="assertive"
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      {status === "idle" && (
                        <>
                          Send Message
                          <Send className="w-4 h-4" />
                        </>
                      )}
                      {status === "submitting" && (
                        <>
                          Sending...
                          <Loader2 className="w-4 h-4 animate-spin" />
                        </>
                      )}
                      {status === "success" && (
                        <>
                          Message Sent!
                          <CheckCircle className="w-4 h-4" />
                        </>
                      )}
                      {status === "error" && (
                        <>
                          Failed — Try Again
                          <AlertCircle className="w-4 h-4" />
                        </>
                      )}
                    </span>
                  </button>
                </div>
              </form>
            </SpotlightCard>
          </BorderGlow>
        </motion.div>
      </div>
    </section>
  );
}
