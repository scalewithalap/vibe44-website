"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  Loader2,
  ShieldCheck,
  User,
  Mail,
  Building2,
  Globe,
  Radio,
  Users,
  Compass,
} from "lucide-react";
import { ShinyText } from "@/components/ui/ShinyText";

const getPlaceholderForChannel = (channel: string): string => {
  switch (channel) {
    case "YouTube":
      return "https://youtube.com/@mychannel";
    case "X / Twitter":
      return "https://x.com/myusername";
    case "LinkedIn":
      return "https://linkedin.com/in/myprofile";
    case "Newsletter":
      return "https://mycontent.substack.com";
    case "Blog / SEO article":
      return "https://myblog.com/post-slug";
    case "Course":
      return "https://mycourse.com/nextjs";
    case "Community":
      return "https://discord.gg/invitecode";
    case "Consulting calls":
      return "https://cal.com/username";
    case "Agency clients":
      return "https://myagency.com/portfolio";
    case "Webinar / workshop":
      return "https://mywebinar.com/event";
    default:
      return "https://myprofile.com/channel";
  }
};

interface PartnerApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PartnerApplicationModal({
  isOpen,
  onClose,
}: PartnerApplicationModalProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  // Form fields state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    brandName: "",
    website: "",
    description: "",
    audience: [] as string[],
    promoteChannels: [] as string[],
    channelLinks: {} as Record<string, string>,
    audienceSize: "",
    promotePlan: "",
    vibe44Explanation: "",
    promotedBefore: "",
    promotionExamples: "",
    agreement: [false, false, false, false, false] as boolean[],
    anythingElse: "",
  });

  // Reset form when modal is closed/opened
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSubmitted(false);
      setLoading(false);
      setErrors({});
      setFormData({
        name: "",
        email: "",
        brandName: "",
        website: "",
        description: "",
        audience: [],
        promoteChannels: [],
        channelLinks: {} as Record<string, string>,
        audienceSize: "",
        promotePlan: "",
        vibe44Explanation: "",
        promotedBefore: "",
        promotionExamples: "",
        agreement: [false, false, false, false, false],
        anythingElse: "",
      });
    }
  }, [isOpen]);

  // Scroll to top of modal on step change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [step]);

  // Close on ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen && !loading) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, loading, onClose]);

  // Freeze background when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Single describe options
  const describeOptions = [
    "SaaS agency / development agency",
    "Fractional CTO / technical consultant",
    "Next.js / Supabase / AI educator",
    "YouTube creator",
    "X / Twitter or LinkedIn tech influencer",
    "Newsletter operator",
    "Founder community owner",
    "AI coding workflow / vibe coding creator",
    "Startup mentor / accelerator operator",
    "Other",
  ];

  // Audience options
  const audienceOptions = [
    "SaaS founders",
    "Indie hackers",
    "AI startup founders",
    "Next.js / React developers",
    "Supabase developers",
    "Full-stack developers",
    "Agencies / freelancers",
    "Non-technical founders hiring developers",
    "Other",
  ];

  // Channel options
  const channelOptions = [
    "YouTube",
    "X / Twitter",
    "LinkedIn",
    "Newsletter",
    "Blog / SEO article",
    "Course",
    "Community",
    "Consulting calls",
    "Agency clients",
    "Webinar / workshop",
    "Other",
  ];

  // Audience size options
  const sizeOptions = [
    "Under 1,000",
    "1,000–5,000",
    "5,001–25,000",
    "25,001–100,000",
    "100,000+",
  ];

  const handleCheckboxChange = (
    field: "audience" | "promoteChannels",
    value: string,
  ) => {
    setFormData((prev) => {
      const list = prev[field];
      if (list.includes(value)) {
        return { ...prev, [field]: list.filter((item) => item !== value) };
      } else {
        return { ...prev, [field]: [...list, value] };
      }
    });
  };

  const handleAgreementChange = (index: number) => {
    setFormData((prev) => {
      const nextAgreement = [...prev.agreement];
      nextAgreement[index] = !nextAgreement[index];
      return { ...prev, agreement: nextAgreement };
    });
  };

  const validateStep = () => {
    const stepErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.name.trim()) {
        stepErrors.name = "Your Name is required";
      } else if (formData.name.trim().length < 2) {
        stepErrors.name = "Please enter a valid name";
      }

      if (!formData.email.trim()) {
        stepErrors.email = "Email Address is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        stepErrors.email = "Please enter a valid email address";
      }

      if (!formData.brandName.trim()) {
        stepErrors.brandName = "Brand or Company Name is required";
      }

      if (!formData.website.trim()) {
        stepErrors.website = "Website or Social Profile URL is required";
      } else if (
        !/^https?:\/\/[^\s$.?#].[^\s]*$/i.test(formData.website.trim())
      ) {
        stepErrors.website =
          "Please enter a valid URL (starting with http:// or https://)";
      }
    } else if (step === 2) {
      if (!formData.description) {
        stepErrors.description =
          "Please choose what best describes your profile";
      }
      if (formData.audience.length === 0) {
        stepErrors.audience =
          "Please select at least one target audience segment";
      }
      if (formData.promoteChannels.length === 0) {
        stepErrors.promoteChannels =
          "Please select at least one promotion channel";
      }
      formData.promoteChannels.forEach((channel) => {
        const link = formData.channelLinks[channel] || "";
        if (!link.trim()) {
          stepErrors[`channelLinks_${channel}`] = `${channel} Link is required`;
        } else if (!/^https?:\/\/[^\s$.?#].[^\s]*$/i.test(link.trim())) {
          stepErrors[`channelLinks_${channel}`] =
            `Please enter a valid URL (starting with http:// or https://) for ${channel}`;
        }
      });
      if (!formData.audienceSize) {
        stepErrors.audienceSize =
          "Please select your approximate audience size";
      }
    } else if (step === 3) {
      if (!formData.promotePlan.trim()) {
        stepErrors.promotePlan = "Please detail how you plan to promote Vibe44";
      } else if (formData.promotePlan.trim().length < 10) {
        stepErrors.promotePlan =
          "Please expand on your promotion plan (minimum 10 characters)";
      }

      if (!formData.vibe44Explanation.trim()) {
        stepErrors.vibe44Explanation =
          "Please write how you would explain Vibe44 in one sentence";
      } else if (formData.vibe44Explanation.trim().length < 10) {
        stepErrors.vibe44Explanation =
          "Your sentence explanation should be slightly longer (minimum 10 characters)";
      }

      if (!formData.promotedBefore) {
        stepErrors.promotedBefore =
          "Please answer if you have promoted software before";
      }

      if (!formData.agreement.every(Boolean)) {
        stepErrors.agreement =
          "You must read and agree to all terms in the Partner Agreement";
      }
    }
    return stepErrors;
  };

  const handleNext = () => {
    const stepErrors = validateStep();
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const stepErrors = validateStep();
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const formattedLinks = Object.entries(formData.channelLinks)
        .map(([channel, link]) => `${channel}: ${link}`)
        .join("\n");

      const res = await fetch("/api/partners/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          channelLinks: formattedLinks,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setSubmitted(true);
      } else {
        setErrors({
          submit: data.error || "Something went wrong. Please try again.",
        });
      }
    } catch (err) {
      console.error("Form submission error:", err);
      setErrors({
        submit: "A network error occurred. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-9999 flex items-center justify-center p-2 sm:p-4 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-background/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-background/95 dark:bg-zinc-950/80 border border-border/80 dark:border-muted/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col z-10 backdrop-blur-2xl text-foreground"
        >
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-border/60 dark:border-muted/10 flex justify-between items-center relative z-10 bg-linear-to-r from-accent/5 via-foreground/5 dark:via-foreground/2 to-transparent">
            <div>
              <h2 className="text-xl sm:text-2xl font-heading font-extrabold flex items-center gap-2">
                <ShinyText
                  text="Vibe44 Partner Application"
                  className="text-foreground"
                />
              </h2>
              <p className="text-xs sm:text-sm text-muted font-body mt-1 leading-normal">
                Approved manually. Standard payouts. High-end conversions.
              </p>
            </div>
            <button
              onClick={onClose}
              disabled={loading}
              className="p-1.5 rounded-xl leading-none border border-border/50 text-muted hover:text-accent hover:border-accent/40 active:scale-95 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress bar */}
          {!submitted && (
            <div className="h-1.5 w-full bg-foreground/5 relative overflow-hidden z-10">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${(step / 3) * 100}%` }}
                className="absolute inset-y-0 left-0 bg-linear-to-r from-accent to-[#a855f7] dark:to-[#00e0ff]/80 transition-all duration-300"
              />
            </div>
          )}

          {/* Body Content - Scrollable */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 sm:p-8 font-body space-y-6 relative z-10 scrollbar-none"
          >
            {errors.submit && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 bg-rose-500/10 border border-rose-500/25 text-rose-500 rounded-xl text-sm leading-snug font-medium"
              >
                ⚠️ {errors.submit}
              </motion.div>
            )}

            <AnimatePresence mode="wait">
              {submitted ? (
                /* ── SUCCESS VIEW ── */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-4 text-center flex flex-col items-center gap-6"
                >
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shadow-lg shadow-emerald-500/10 animate-pulse">
                    <Check className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-gradient">
                    Application Submitted!
                  </h3>
                  <div className="text-muted leading-relaxed space-y-4">
                    <p className="text-md sm:text-lg">
                      Thank you for applying to the Vibe44 Partner Program. I'll
                      review your channels and details within 48 hours. You'll
                      receive an invitation link to join the program via an
                      email to{" "}
                      <span className="text-accent font-medium font-heading">
                        {formData.email}
                      </span>{" "}
                      as soon as your application is approved.
                    </p>
                  </div>
                  <div className="pt-4 w-full max-w-sm">
                    <button
                      onClick={onClose}
                      className="w-full py-3.5 bg-accent text-background font-heading font-bold rounded-xl leading-none active:scale-[0.98] transition-all hover:bg-accent/95 shadow-md shadow-accent/20 cursor-pointer"
                    >
                      Awesome, Thank You!
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* ── FORM STEPS ── */
                <form
                  id="partner-application-form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {step === 1 && (
                    /* ── STEP 1: Basic Info ── */
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-5"
                    >
                      <div className="p-4 bg-foreground/3 border border-border/40 rounded-2xl flex flex-col gap-1.5 text-xs sm:text-sm text-muted mb-6 leading-relaxed">
                        <span className="font-heading font-extrabold text-accent flex items-center gap-1.5 text-sm">
                          <ShieldCheck className="w-4 h-4 text-emerald-500" />
                          Manual Review & High Standards
                        </span>
                        We accept creators, agencies, technical educators, and
                        developers who have a genuine reach to software
                        builders. We do not accept generic coupon sites or
                        deceptive spammers.
                      </div>

                      {/* Name */}
                      <div className="space-y-2">
                        <label className="text-sm font-heading font-bold text-muted flex items-center gap-1.5">
                          <User className="w-4 h-4 text-accent" />
                          1. Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Steve Jobs"
                          className={`w-full px-4 py-3 rounded-xl border bg-background/50 focus:ring-1 focus:outline-none transition-all placeholder:text-muted/40 font-body text-md ${
                            errors.name
                              ? "border-rose-500/50 focus:border-rose-500 focus:ring-rose-500"
                              : "border-border/80 dark:border-muted/20 focus:border-accent focus:ring-accent"
                          }`}
                        />
                        {errors.name && (
                          <span className="text-xs text-rose-500 mt-1 block font-medium">
                            ⚠️ {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <label className="text-sm font-heading font-bold text-muted flex items-center gap-1.5">
                          <Mail className="w-4 h-4 text-accent" />
                          2. Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="steve@example.com"
                          className={`w-full px-4 py-3 rounded-xl border bg-background/50 focus:ring-1 focus:outline-none transition-all placeholder:text-muted/40 font-body text-md ${
                            errors.email
                              ? "border-rose-500/50 focus:border-rose-500 focus:ring-rose-500"
                              : "border-border/80 dark:border-muted/20 focus:border-accent focus:ring-accent"
                          }`}
                        />
                        {errors.email && (
                          <span className="text-xs text-rose-500 mt-1 block font-medium">
                            ⚠️ {errors.email}
                          </span>
                        )}
                      </div>

                      {/* Brand Name */}
                      <div className="space-y-2">
                        <label className="text-sm font-heading font-bold text-muted flex items-center gap-1.5">
                          <Building2 className="w-4 h-4 text-accent" />
                          3. Brand or Company Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.brandName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              brandName: e.target.value,
                            })
                          }
                          placeholder="Acme Inc."
                          className={`w-full px-4 py-3 rounded-xl border bg-background/50 focus:ring-1 focus:outline-none transition-all placeholder:text-muted/40 font-body text-md ${
                            errors.brandName
                              ? "border-rose-500/50 focus:border-rose-500 focus:ring-rose-500"
                              : "border-border/80 dark:border-muted/20 focus:border-accent focus:ring-accent"
                          }`}
                        />
                        {errors.brandName && (
                          <span className="text-xs text-rose-500 mt-1 block font-medium">
                            ⚠️ {errors.brandName}
                          </span>
                        )}
                      </div>

                      {/* Website */}
                      <div className="space-y-2">
                        <label className="text-sm font-heading font-bold text-muted flex items-center gap-1.5">
                          <Globe className="w-4 h-4 text-accent" />
                          4. Website or Social Media Profile *
                        </label>
                        <input
                          type="url"
                          required
                          value={formData.website}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              website: e.target.value,
                            })
                          }
                          placeholder="https://example.com"
                          className={`w-full px-4 py-3 rounded-xl border bg-background/50 focus:ring-1 focus:outline-none transition-all placeholder:text-muted/40 font-body text-md ${
                            errors.website
                              ? "border-rose-500/50 focus:border-rose-500 focus:ring-rose-500"
                              : "border-border/80 dark:border-muted/20 focus:border-accent focus:ring-accent"
                          }`}
                        />
                        {errors.website && (
                          <span className="text-xs text-rose-500 mt-1 block font-medium">
                            ⚠️ {errors.website}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    /* ── STEP 2: Profile & Audience ── */
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      {/* What best describes you? */}
                      <div className="space-y-3">
                        <label className="text-sm font-heading font-bold text-muted flex items-center gap-1.5">
                          <Radio className="w-4 h-4 text-accent" />
                          5. What describes you best? *
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {describeOptions.map((opt) => (
                            <label
                              key={opt}
                              className={`flex items-center gap-3 px-4 py-3 border rounded-xl cursor-pointer text-sm font-medium transition-all ${
                                formData.description === opt
                                  ? "bg-accent/5 border-accent text-accent shadow-sm"
                                  : errors.description
                                    ? "border-rose-500/30 bg-background/25 text-foreground hover:bg-foreground/2"
                                    : "border-border/80 dark:border-muted/20 bg-background/25 text-foreground hover:bg-foreground/2"
                              }`}
                            >
                              <input
                                type="radio"
                                name="description"
                                checked={formData.description === opt}
                                onChange={() =>
                                  setFormData({ ...formData, description: opt })
                                }
                                className="sr-only"
                              />
                              <div
                                className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                  formData.description === opt
                                    ? "border-accent text-accent"
                                    : errors.description
                                      ? "border-rose-500/40 text-transparent"
                                      : "border-border dark:border-muted text-transparent"
                                }`}
                              >
                                {formData.description === opt && (
                                  <div className="w-2 h-2 rounded-full bg-accent" />
                                )}
                              </div>
                              {opt}
                            </label>
                          ))}
                        </div>
                        {errors.description && (
                          <span className="text-xs text-rose-500 mt-1 block font-medium">
                            ⚠️ {errors.description}
                          </span>
                        )}
                      </div>

                      {/* Who is your audience? */}
                      <div className="space-y-3">
                        <label className="text-sm font-heading font-bold text-muted flex items-center gap-1.5">
                          <Users className="w-4 h-4 text-accent" />
                          6. Who is your audience? (Select all that apply) *
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {audienceOptions.map((opt) => (
                            <label
                              key={opt}
                              className={`flex items-center gap-3 px-4 py-3 border rounded-xl cursor-pointer text-sm font-medium transition-all ${
                                formData.audience.includes(opt)
                                  ? "bg-accent/5 border-accent text-accent shadow-sm"
                                  : errors.audience
                                    ? "border-rose-500/30 bg-background/25 text-foreground hover:bg-foreground/2"
                                    : "border-border/80 dark:border-muted/20 bg-background/25 text-foreground hover:bg-foreground/2"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={formData.audience.includes(opt)}
                                onChange={() =>
                                  handleCheckboxChange("audience", opt)
                                }
                                className="sr-only"
                              />
                              <div
                                className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                                  formData.audience.includes(opt)
                                    ? "bg-accent border-accent text-background"
                                    : errors.audience
                                      ? "border-rose-500/40 text-transparent"
                                      : "border-border dark:border-muted text-transparent"
                                }`}
                              >
                                {formData.audience.includes(opt) && (
                                  <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                                )}
                              </div>
                              {opt}
                            </label>
                          ))}
                        </div>
                        {errors.audience && (
                          <span className="text-xs text-rose-500 mt-1 block font-medium">
                            ⚠️ {errors.audience}
                          </span>
                        )}
                      </div>

                      {/* Where will you promote? */}
                      <div className="space-y-3">
                        <label className="text-sm font-heading font-bold text-muted flex items-center gap-1.5">
                          <Compass className="w-4 h-4 text-accent" />
                          7. Where will you promote Vibe44? (Select all that
                          apply) *
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {channelOptions.map((opt) => (
                            <label
                              key={opt}
                              className={`flex items-center gap-3 px-4 py-3 border rounded-xl cursor-pointer text-sm font-medium transition-all ${
                                formData.promoteChannels.includes(opt)
                                  ? "bg-accent/5 border-accent text-accent shadow-sm"
                                  : errors.promoteChannels
                                    ? "border-rose-500/30 bg-background/25 text-foreground hover:bg-foreground/2"
                                    : "border-border/80 dark:border-muted/20 bg-background/25 text-foreground hover:bg-foreground/2"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={formData.promoteChannels.includes(opt)}
                                onChange={() =>
                                  handleCheckboxChange("promoteChannels", opt)
                                }
                                className="sr-only"
                              />
                              <div
                                className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                                  formData.promoteChannels.includes(opt)
                                    ? "bg-accent border-accent text-background"
                                    : errors.promoteChannels
                                      ? "border-rose-500/40 text-transparent"
                                      : "border-border dark:border-muted text-transparent"
                                }`}
                              >
                                {formData.promoteChannels.includes(opt) && (
                                  <Check className="w-3.5 h-3.5 stroke-[3.5]" />
                                )}
                              </div>
                              {opt}
                            </label>
                          ))}
                        </div>
                        {errors.promoteChannels && (
                          <span className="text-xs text-rose-500 mt-1 block font-medium">
                            ⚠️ {errors.promoteChannels}
                          </span>
                        )}
                      </div>

                      {/* Share audience channel links */}
                      <div className="space-y-3">
                        <label className="text-sm font-heading font-bold text-muted flex items-center gap-1.5">
                          8. Share your main audience/channel links *
                        </label>
                        <p className="text-xs text-muted/80 leading-normal font-body">
                          Please provide links to your channels so we can verify
                          their authenticity.
                        </p>

                        {formData.promoteChannels.length === 0 ? (
                          <div className="p-4 rounded-xl border border-dashed border-border/80 dark:border-muted/25 bg-background/25 text-center text-sm text-muted font-medium">
                            Select one or more promotion channels in Question 7
                            above to enter links.
                          </div>
                        ) : (
                          <div className="space-y-3.5">
                            {formData.promoteChannels.map((channel) => (
                              <div key={channel} className="space-y-1.5">
                                <label className="text-xs font-heading font-bold text-muted/85 flex justify-between items-center px-1">
                                  <span>{channel} Link *</span>
                                </label>
                                <input
                                  type="url"
                                  required
                                  value={formData.channelLinks[channel] || ""}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      channelLinks: {
                                        ...formData.channelLinks,
                                        [channel]: e.target.value,
                                      },
                                    })
                                  }
                                  placeholder={getPlaceholderForChannel(
                                    channel,
                                  )}
                                  className={`w-full px-4 py-2.5 rounded-xl border bg-background/50 focus:ring-1 focus:outline-none transition-all placeholder:text-muted/40 font-body text-md ${
                                    errors[`channelLinks_${channel}`]
                                      ? "border-rose-500/50 focus:border-rose-500 focus:ring-rose-500"
                                      : "border-border/80 dark:border-muted/20 focus:border-accent focus:ring-accent"
                                  }`}
                                />
                                {errors[`channelLinks_${channel}`] && (
                                  <span className="text-xs text-rose-500 mt-1 block font-medium px-1">
                                    ⚠️ {errors[`channelLinks_${channel}`]}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Approximate audience size */}
                      <div className="space-y-3">
                        <label className="text-sm font-heading font-bold text-muted flex items-center gap-1.5">
                          9. Approximate audience size *
                        </label>
                        <div className="flex flex-wrap gap-2.5">
                          {sizeOptions.map((opt) => (
                            <label
                              key={opt}
                              className={`flex items-center gap-2.5 px-4 py-2.5 border rounded-xl cursor-pointer text-sm font-medium transition-all ${
                                formData.audienceSize === opt
                                  ? "bg-accent/5 border-accent text-accent shadow-sm"
                                  : errors.audienceSize
                                    ? "border-rose-500/30 bg-background/25 text-foreground hover:bg-foreground/2"
                                    : "border-border/80 dark:border-muted/20 bg-background/25 text-foreground hover:bg-foreground/2"
                              }`}
                            >
                              <input
                                type="radio"
                                name="audienceSize"
                                checked={formData.audienceSize === opt}
                                onChange={() =>
                                  setFormData({
                                    ...formData,
                                    audienceSize: opt,
                                  })
                                }
                                className="sr-only"
                              />
                              <div
                                className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                                  formData.audienceSize === opt
                                    ? "border-accent text-accent"
                                    : errors.audienceSize
                                      ? "border-rose-500/40 text-transparent"
                                      : "border-border dark:border-muted text-transparent"
                                }`}
                              >
                                {formData.audienceSize === opt && (
                                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                                )}
                              </div>
                              {opt}
                            </label>
                          ))}
                        </div>
                        {errors.audienceSize && (
                          <span className="text-xs text-rose-500 mt-1 block font-medium">
                            ⚠️ {errors.audienceSize}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    /* ── STEP 3: Strategy & Agreement ── */
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-5"
                    >
                      {/* Plan to promote */}
                      <div className="space-y-2">
                        <label className="text-sm font-heading font-bold text-muted">
                          10. How do you plan to promote Vibe44? *
                        </label>
                        <textarea
                          required
                          value={formData.promotePlan}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              promotePlan: e.target.value,
                            })
                          }
                          rows={3}
                          placeholder="I plan to create an in-depth video course on shipping dynamic AI apps with Next.js and showcase Vibe44 as the boilerplate. I will also promote it in my weekly dev newsletter..."
                          className={`w-full px-4 py-3 rounded-xl border bg-background/50 focus:ring-1 focus:outline-none transition-all placeholder:text-muted/40 font-body text-md min-h-22.5 ${
                            errors.promotePlan
                              ? "border-rose-500/50 focus:border-rose-500 focus:ring-rose-500"
                              : "border-border/80 dark:border-muted/20 focus:border-accent focus:ring-accent"
                          }`}
                        />
                        {errors.promotePlan && (
                          <span className="text-xs text-rose-500 mt-1 block font-medium">
                            ⚠️ {errors.promotePlan}
                          </span>
                        )}
                      </div>

                      {/* Explain Vibe44 */}
                      <div className="space-y-2">
                        <label className="text-sm font-heading font-bold text-muted">
                          11. In one sentence, how would you explain Vibe44 to
                          your audience? *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.vibe44Explanation}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              vibe44Explanation: e.target.value,
                            })
                          }
                          placeholder="Vibe44 is the only 100% AI-agents-native boilerplate that helps you ship production SaaS apps in days instead of months."
                          className={`w-full px-4 py-3 rounded-xl border bg-background/50 focus:ring-1 focus:outline-none transition-all placeholder:text-muted/40 font-body text-md ${
                            errors.vibe44Explanation
                              ? "border-rose-500/50 focus:border-rose-500 focus:ring-rose-500"
                              : "border-border/80 dark:border-muted/20 focus:border-accent focus:ring-accent"
                          }`}
                        />
                        {errors.vibe44Explanation && (
                          <span className="text-xs text-rose-500 mt-1 block font-medium">
                            ⚠️ {errors.vibe44Explanation}
                          </span>
                        )}
                      </div>

                      {/* Promoted before */}
                      <div className="space-y-3">
                        <label className="text-sm font-heading font-bold text-muted">
                          12. Have you promoted software, SaaS tools, developer
                          products, templates, or courses before? *
                        </label>
                        <div className="flex gap-4">
                          {["Yes", "No"].map((opt) => (
                            <label
                              key={opt}
                              className={`flex items-center gap-2.5 px-6 py-2.5 border rounded-xl cursor-pointer text-sm font-semibold transition-all ${
                                formData.promotedBefore === opt
                                  ? "bg-accent/5 border-accent text-accent"
                                  : errors.promotedBefore
                                    ? "border-rose-500/30 bg-background/25 text-foreground hover:bg-foreground/2"
                                    : "border-border/80 dark:border-muted/20 bg-background/25 text-foreground hover:bg-foreground/2"
                              }`}
                            >
                              <input
                                type="radio"
                                name="promotedBefore"
                                checked={formData.promotedBefore === opt}
                                onChange={() =>
                                  setFormData({
                                    ...formData,
                                    promotedBefore: opt,
                                  })
                                }
                                className="sr-only"
                              />
                              <div
                                className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                                  formData.promotedBefore === opt
                                    ? "border-accent text-accent"
                                    : errors.promotedBefore
                                      ? "border-rose-500/40 text-transparent"
                                      : "border-border dark:border-muted text-transparent"
                                }`}
                              >
                                {formData.promotedBefore === opt && (
                                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                                )}
                              </div>
                              {opt}
                            </label>
                          ))}
                        </div>
                        {errors.promotedBefore && (
                          <span className="text-xs text-rose-500 mt-1 block font-medium">
                            ⚠️ {errors.promotedBefore}
                          </span>
                        )}
                      </div>

                      {/* Examples */}
                      {formData.promotedBefore === "Yes" && (
                        <div className="space-y-2">
                          <label className="text-sm font-heading font-bold text-muted">
                            13. If yes, share examples or results (Optional)
                          </label>
                          <textarea
                            value={formData.promotionExamples}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                promotionExamples: e.target.value,
                              })
                            }
                            rows={2}
                            placeholder="I drove over $5k in revenue for Supabase's launch event, and generated 200+ affiliate sales for a React template course last year."
                            className="w-full px-4 py-3 rounded-xl border border-border/80 dark:border-muted/20 bg-background/50 focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none transition-all placeholder:text-muted/40 font-body text-md min-h-17.5"
                          />
                        </div>
                      )}

                      {/* Partner Agreement */}
                      <div className="space-y-3 pt-2">
                        <label className="text-sm font-heading font-bold text-muted flex items-center gap-1.5 border-b border-border/60 dark:border-muted/15 pb-2">
                          14. Partner agreement * (Please check all boxes)
                        </label>
                        <div className="space-y-2.5">
                          {[
                            "I will promote Vibe44 only to relevant founders, developers, agencies, and SaaS builders.",
                            "I will not use spam, cold DM automation, fake scarcity, or misleading income claims.",
                            "I will not promote Vibe44 primarily as a coupon, deal, cashback, or passive-income offer.",
                            "I will not resell, redistribute, leak, share, bundle, or publicly upload Vibe44 source code.",
                            "I understand that approval is manual and can be revoked for low-quality or non-compliant promotion.",
                          ].map((agreementText, idx) => (
                            <label
                              key={idx}
                              className={`flex items-start gap-3 p-3 border rounded-xl cursor-pointer text-xs sm:text-sm transition-all leading-normal ${
                                formData.agreement[idx]
                                  ? "bg-accent/3 border-accent/40 text-foreground"
                                  : errors.agreement
                                    ? "border-rose-500/30 bg-background/20 text-muted/80 hover:bg-foreground/2 hover:text-foreground"
                                    : "border-border/80 dark:border-muted/20 bg-background/20 text-muted/80 hover:bg-foreground/2 hover:text-foreground"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={formData.agreement[idx]}
                                onChange={() => handleAgreementChange(idx)}
                                className="sr-only"
                              />
                              <div
                                className={`w-4.5 h-4.5 rounded border flex items-center justify-center transition-all shrink-0 mt-0.5 ${
                                  formData.agreement[idx]
                                    ? "bg-accent border-accent text-background"
                                    : errors.agreement
                                      ? "border-rose-500/40 text-transparent"
                                      : "border-border dark:border-muted text-transparent"
                                }`}
                              >
                                {formData.agreement[idx] && (
                                  <Check className="w-3.5 h-3.5 stroke-[4.5]" />
                                )}
                              </div>
                              {agreementText}
                            </label>
                          ))}
                        </div>
                        {errors.agreement && (
                          <span className="text-xs text-rose-500 mt-1 block font-medium">
                            ⚠️ {errors.agreement}
                          </span>
                        )}
                      </div>

                      {/* Anything else */}
                      <div className="space-y-2">
                        <label className="text-sm font-heading font-bold text-muted">
                          15. Anything else we should know? (Optional)
                        </label>
                        <textarea
                          value={formData.anythingElse}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              anythingElse: e.target.value,
                            })
                          }
                          rows={2}
                          placeholder="I am really excited about Vibe44's agent-native approach and look forward to building cool applications with it!"
                          className="w-full px-4 py-3 rounded-xl border border-border/80 dark:border-muted/20 bg-background/50 focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none transition-all placeholder:text-muted/40 font-body text-md min-h-17.5"
                        />
                      </div>
                    </motion.div>
                  )}
                </form>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Controls */}
          {!submitted && (
            <div className="p-4 sm:p-6 border-t border-border/60 dark:border-muted/10 flex justify-between items-center relative z-10 bg-background/95 dark:bg-zinc-950/90">
              <div>
                {step > 1 && (
                  <button
                    type="button"
                    disabled={loading}
                    onClick={handleBack}
                    className="flex items-center gap-1.5 px-4 py-2.5 text-sm sm:text-md font-heading font-semibold border border-border/80 dark:border-muted/20 text-muted rounded-xl leading-none hover:text-foreground hover:bg-foreground/2 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </button>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={loading}
                  className="px-4 py-2.5 text-sm sm:text-md font-heading font-semibold text-muted hover:text-foreground active:scale-95 transition-all cursor-pointer rounded-xl leading-none"
                >
                  Cancel
                </button>

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-1.5 px-5 py-2.5 text-sm sm:text-md font-heading font-semibold bg-accent text-background rounded-xl leading-none active:scale-[0.98] transition-all hover:bg-accent/90 shadow-md shadow-accent/10 cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="partner-application-form"
                    disabled={loading}
                    className="flex items-center gap-2 px-6 py-2.5 text-sm sm:text-md font-heading font-bold bg-accent text-background rounded-xl leading-none active:scale-[0.98] transition-all hover:bg-accent/90 shadow-md shadow-accent/20 cursor-pointer disabled:opacity-80"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4.5 h-4.5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Application
                        <Check className="w-4.5 h-4.5 stroke-[2.5]" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
