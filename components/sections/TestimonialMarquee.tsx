"use client";

import Image from "next/image";
import { memo } from "react";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  handle: string;
  avatar: string;
  text: string;
  rating: number;
  verified?: boolean;
}

function VerifiedBadge() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      className="inline-block ml-0.5 -mt-px shrink-0"
      aria-label="Verified"
    >
      <path
        fill="#1d9bf0"
        d="m23 12l-2.44-2.79l.34-3.69l-3.61-.82l-1.89-3.2L12 2.96L8.6 1.5L6.71 4.69L3.1 5.5l.34 3.7L1 12l2.44 2.79l-.34 3.7l3.61.82L8.6 22.5l3.4-1.47l3.4 1.46l1.89-3.19l3.61-.82l-.34-3.69zm-12.91 4.72l-3.8-3.81l1.48-1.48l2.32 2.33l5.85-5.87l1.48 1.48z"
      />
    </svg>
  );
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Marcus",
    handle: "@itsmarcus",
    avatar: "/testimonials/1.webp",
    text: "Ok so I literally went from an empty repo to live users paying me in 4 days. Auth, payments, admin panel — it was all just… there. I only had to build my actual idea. Insane.",
    rating: 5,
    verified: true,
  },
  {
    name: "Sarah",
    handle: "@sarah.thomas",
    avatar: "/testimonials/2.webp",
    text: "Bought like 6 different boilerplates over the past year. Vibe44 is the first one where I didn't hit a wall after a week. The architecture actually scales. Not going back.",
    rating: 5,
  },
  {
    name: "David",
    handle: "@dliutech_",
    avatar: "/testimonials/3.webp",
    text: "We needed multi-tenant + role-based access + AI agent infra. Was about to spend 2 months building it. Then found Vibe44 and had it running in a weekend. Genuinely saved our runway.",
    rating: 5,
    verified: true,
  },
  {
    name: "James",
    handle: "@jamesships",
    avatar: "/testimonials/4.webp",
    text: "The code quality is ridiculous. Every single pattern I normally waste days wiring up from scratch — auth flows, API routes, DB schema — all done, all documented. Just chef's kiss.",
    rating: 5,
    verified: true,
  },
  {
    name: "Jason",
    handle: "@jwagency",
    avatar: "/testimonials/5.webp",
    text: "We use Vibe44 as the base for every client project now. 3-4 launches a month. The white-label setup alone paid for the license probably 10x over at this point lol.",
    rating: 5,
    verified: true,
  },
  {
    name: "Michael",
    handle: "@mikexr",
    avatar: "/testimonials/6.webp",
    text: "My team used to do 6-week sprints to ship an MVP. Bought Vibe44, and we had a working product in front of investors in 5 days. The before/after is actually embarrassing.",
    rating: 5,
  },
  {
    name: "Alex",
    handle: "@alexanderai",
    avatar: "/testimonials/7.webp",
    text: "Finally a Next.js boilerplate that doesn't treat AI like an afterthought. Agent tooling, vector search, streaming — it's all first-class. This is what I was looking for.",
    rating: 5,
    verified: true,
  },
  {
    name: "Nina",
    handle: "@ninamathews",
    avatar: "/testimonials/8.webp",
    text: "My clients think I have a whole team behind me. What used to be a 2-month project I now finish over a weekend. Vibe44 is genuinely my secret weapon and I almost don't want to share it.",
    rating: 5,
  },
  {
    name: "Ryan",
    handle: "@ryanmd",
    avatar: "/testimonials/9.webp",
    text: "Got stuck on a Supabase edge case at 2am and posted in the Discord. Alap responded within 20 mins and walked me through it. I've never seen support like that for a paid product, let alone a boilerplate.",
    rating: 5,
    verified: true,
  },
  {
    name: "Chloe",
    handle: "@chloe_p",
    avatar: "/testimonials/10.webp",
    text: "I review boilerplates professionally. Most of them are glued together with duct tape. Vibe44 is genuinely well-engineered — clean abstractions, zero tech debt, real docs. Best I've seen this year.",
    rating: 5,
    verified: true,
  },
];

function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <div className="testimonial-card shrink-0 w-60 sm:w-70 md:w-90 p-3 sm:p-4 md:p-5 rounded-2xl bg-accent/5 border border-border/80 hover:border-accent/30 transition-[border-color,background-color] duration-300 group/card hover:bg-foreground/4">
      {/* Stars */}
      <div className="flex gap-0.5 mb-2 md:mb-3">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star
            key={i}
            className="w-3 h-3 md:w-3.5 md:h-3.5 fill-amber-400 text-amber-400"
          />
        ))}
      </div>

      {/* Quote */}
      <p className="text-xs md:text-sm text-foreground/80 font-body leading-relaxed mb-3 md:mb-4 line-clamp-4">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-2 md:gap-3">
        <div className="relative w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 shrink-0 rounded-full overflow-hidden border border-accent/50 shadow-sm">
          <Image
            src={testimonial.avatar}
            alt={testimonial.name}
            fill
            sizes="40px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-0.5 text-[11px] md:text-xs font-heading font-semibold text-foreground">
            {testimonial.name}
            {testimonial.verified && <VerifiedBadge />}
          </div>
          <div className="text-[10px] md:text-[11px] text-muted font-body">
            {testimonial.handle}
          </div>
        </div>
      </div>
    </div>
  );
}

export const TestimonialMarquee = memo(function TestimonialMarquee() {
  // Split testimonials into two rows
  const row1 = TESTIMONIALS.slice(0, 5);
  const row2 = TESTIMONIALS.slice(5, 10);

  return (
    <section
      className="relative w-full py-4 md:py-6 overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      {/* Row 1 — scrolls left */}
      <div className="testimonial-marquee-shell mb-3 md:mb-4">
        <div className="testimonial-track-left flex w-max gap-3 md:gap-4">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-3 md:gap-4">
              {row1.map((t, i) => (
                <TestimonialCard
                  key={`${copy}-${i}`}
                  testimonial={t}
                  index={i}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — scrolls right */}
      <div className="testimonial-marquee-shell">
        <div className="testimonial-track-right flex w-max gap-3 md:gap-4">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-3 md:gap-4">
              {row2.map((t, i) => (
                <TestimonialCard
                  key={`${copy}-${i}`}
                  testimonial={t}
                  index={i + 5}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
