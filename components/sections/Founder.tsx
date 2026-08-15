"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";
import Link from "next/link";
import { MagneticButton } from "../ui/MagneticButton";

export function Founder() {
  return (
    <section className="relative py-8 md:py-12 px-2 md:px-28 max-w-8xl mx-auto overflow-hidden">
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-16 items-stretch">
        {/* Left Column: Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative group mx-auto md:mx-0 w-full md:max-w-none flex flex-col order-2 md:order-1"
        >
          {/* Decorative glow behind the image */}
          <div className="absolute inset-0 bg-linear-to-tr from-cyan-500/20 to-violet-500/20 rounded-4xl blur-2xl group-hover:blur-3xl transition-all duration-500 -z-10" />

          <div className="relative flex-1 rounded-4xl overflow-hidden border border-white/10 bg-white/5 min-h-100 sm:min-h-200 md:min-h-0 w-full">
            <Image
              src="/alap.webp"
              alt="Alap Putatunda - Founder of Zero Headache & Vibe44"
              fill
              className="object-cover object-[center_15%] sm:object-[center_20%] transform group-hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {/* Subtle inner overlay for depth */}
            <div className="absolute inset-0 rounded-4xl ring-1 ring-inset ring-white/10 pointer-events-none" />
          </div>
        </motion.div>

        {/* Right Column: Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col text-center md:text-left md:justify-center order-1 md:order-2"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit mx-auto md:mx-0 mb-4">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-xs font-medium tracking-wide text-foreground uppercase">
              Meet the Creator
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold md:text-left text-foreground mb-4 tracking-tight leading-[1.15]">
            Missed Leads/Calls Are Costing{" "}
            <span className="text-gradient">Service Businesses Thousands!</span>
          </h2>

          <p className="text-muted text-base md:text-left sm:text-lg md:text-xl leading-snug mb-4 mx-auto md:mx-0">
            Hey, I'm <b>Alap</b>, the creator of <b>Vibe44</b> and co-founder of{" "}
            <Link
              href="https://zeroheadache.co"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground font-medium hover:text-accent transition-colors duration-200"
            >
              Zero Headache
            </Link>
            . I kept watching local service businesses lose booked jobs for one
            reason: the phone rang while they were on a roof, under a sink, or
            with a patient. When a customer calls, they need an answer in that
            moment, not a callback an hour later.
          </p>

          <p className="text-muted text-base md:text-left sm:text-lg md:text-xl leading-snug mb-4 mx-auto md:mx-0">
            So we built{" "}
            <Link
              href="https://zeroheadache.co"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground font-medium hover:text-accent transition-colors duration-200"
            >
              Zero Headache
            </Link>
            . The fully managed AI front desk that answers every inbound lead
            across phone, SMS, web, chat, WhatsApp, social DMs, lead forms &
            email. It qualifies the lead & puts the job straight on your
            calendar or CRM, 24/7.
          </p>

          <p className="text-muted text-base md:text-left sm:text-lg md:text-xl leading-snug mb-4 mx-auto md:mx-0">
            You handle the jobs and your business. We handle the incoming leads.
            No missed calls, no lost revenue — the first business to answer the
            phone wins the job{" "}
            <span className="text-foreground font-medium">80% of the time</span>
            .
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start mb-4">
            <MagneticButton>
              <Link
                href="https://zeroheadache.co/"
                target="_blank"
                className="group text-md md:text-lg relative bg-accent border border-accent text-background px-4 py-2.5 md:px-6 md:py-3.5 font-heading font-semibold rounded-xl leading-none overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl hover:shadow-foreground/10 block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background w-full sm:w-auto text-center"
              >
                <span className="flex items-center justify-center gap-2 cursor-pointer leading-none">
                  Visit Zero Headache
                  <ExternalLink className="w-4 h-4" />
                </span>
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="https://scalewithalap.com/"
                target="_blank"
                className="group relative text-sm md:text-base px-4 py-2.5 md:px-6 md:py-3.5 font-heading font-semibold rounded-xl leading-none cursor-pointer overflow-hidden flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl hover:shadow-foreground/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background border border-foreground/35 bg-background/5 hover:bg-background/50 hover:border-accent/80 backdrop-blur-xl text-foreground w-full sm:w-auto"
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-foreground/10 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-1500 ease-in-out" />

                <span className="relative flex items-center gap-2 cursor-pointer group-hover:text-accent transition-all duration-100 leading-none">
                  Explore My Portfolio
                  <ExternalLink className="w-4 h-4" />
                </span>
              </Link>
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
