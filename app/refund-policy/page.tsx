import { LegalPageLayout } from "@/components/layout/LegalPageLayout";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy — Vibe44",
  description:
    "Understand Vibe44's refund policy for digital products, licenses, and consultation services.",
  alternates: {
    canonical: "https://vibe44.com/refund-policy",
  },
  openGraph: {
    title: "Refund Policy — Vibe44",
    description:
      "Understand Vibe44's refund policy for digital products, licenses, and consultation services.",
    url: "https://vibe44.com/refund-policy",
    type: "website",
    siteName: "Vibe44",
    images: [
      {
        url: "/og.webp",
        width: 1200,
        height: 630,
        alt: "Refund Policy — Vibe44",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@scalewithalap",
    creator: "@scalewithalap",
    title: "Refund Policy — Vibe44",
    description:
      "Understand Vibe44's refund policy for digital products and consultation services.",
    images: ["/og.webp"],
  },
};

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout title="Refund Policy" lastUpdated="May 22, 2026">
      <Section id="overview" title="1. Overview">
        <p>
          Vibe44 is a digital product consisting of source code delivered via
          access to a private GitHub repository. Due to the nature of digital
          goods — which cannot be &quot;returned&quot; once access has been
          granted — all sales are final. This policy outlines our refund
          practices and your rights under applicable consumer protection laws.
        </p>
      </Section>

      <Section id="no-refund" title="2. All Sales Are Final">
        <p>
          Because Vibe44 is a digital product that is delivered instantly upon
          payment confirmation (via GitHub repository access), we do{" "}
          <span className="text-foreground font-semibold">not</span> offer
          refunds, returns, or exchanges once the product has been delivered. By
          completing your purchase, you acknowledge and agree that:
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            You are purchasing a digital product (source code) that is delivered
            immediately
          </li>
          <li>
            Once repository access is granted, the product has been fully
            delivered
          </li>
          <li>
            You waive any right of withdrawal that would otherwise apply to the
            purchase of digital content
          </li>
        </ul>
      </Section>

      <Section id="eu-rights" title="3. EU Consumer Rights (Digital Content)">
        <p>
          Under the EU Consumer Rights Directive (2011/83/EU), consumers
          normally have a 14-day right of withdrawal for online purchases.
          However, Article 16(m) provides an exception for the supply of digital
          content not supplied on a tangible medium, where performance has begun
          with the consumer's prior express consent and acknowledgment that the
          right of withdrawal is lost.
        </p>
        <p className="mt-3">
          By purchasing Vibe44, you expressly consent to the immediate delivery
          of the digital content (GitHub repository access) and acknowledge that
          you lose your right of withdrawal once delivery has begun. This
          consent is obtained during the checkout process.
        </p>
        <p className="mt-3">
          Notwithstanding the above, if the product is materially defective or
          significantly not as described, EU consumers retain their statutory
          rights to a remedy under the Consumer Rights Directive. In such cases,
          please contact us at{" "}
          <a
            href="mailto:legal@scalewithalap.com"
            className="text-accent hover:underline"
          >
            legal@scalewithalap.com
          </a>{" "}
          and we will work with you to find a fair resolution.
        </p>
      </Section>

      <Section id="uk-rights" title="4. UK Consumer Rights">
        <p>
          Under the UK Consumer Rights Act 2015, digital content must be of
          satisfactory quality, fit for a particular purpose, and as described.
          If the digital content is faulty, you have the right to a repair or
          replacement, and in some cases, a refund. If you believe Vibe44 does
          not conform to what was described, please contact us and we will
          assess your claim in accordance with UK law.
        </p>
      </Section>

      <Section id="australia-rights" title="5. Australian Consumer Law">
        <p>
          Under Australian Consumer Law, consumers have guarantees that digital
          products will be of acceptable quality, fit for purpose, and match
          their description. If a product has a &quot;major failure,&quot; you
          are entitled to a refund or replacement. For &quot;minor
          failures,&quot; we will provide a repair or replacement within a
          reasonable time. Our goods come with guarantees that cannot be
          excluded under the Australian Consumer Law.
        </p>
      </Section>

      <Section id="exceptions" title="6. When We May Consider a Remedy">
        <p>
          While all sales are final, we may consider a remedy (at our sole
          discretion) in the following exceptional circumstances:
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            <Bold>Product significantly not as described</Bold> — the product
            materially differs from its description on the website at the time
            of purchase
          </li>
          <li>
            <Bold>Delivery failure</Bold> — you did not receive GitHub
            repository access and we are unable to resolve the access issue
          </li>
          <li>
            <Bold>Duplicate purchase</Bold> — you accidentally purchased the
            same product twice
          </li>
        </ul>
        <p className="mt-3">
          Claims must be submitted within 7 days of purchase with your order ID
          and a description of the issue.
        </p>
      </Section>

      <Section id="consultation" title="7. Consultation Services">
        <p>
          Consultation sessions booked through Cal.com are non-refundable once
          the session has been delivered. Cancellations made at least 24 hours
          before the scheduled session may be rescheduled. No-shows are not
          eligible for a refund or reschedule.
        </p>
      </Section>

      <Section id="how-to-request" title="8. How to Submit a Claim">
        <p>
          If you believe you have a valid claim under any of the circumstances
          described in Section 6, or under your statutory consumer rights,
          please contact us:
        </p>
        <div className="mt-2 py-4 px-6 rounded-xl border border-muted/25 bg-accent/5 w-fit">
          <p className="text-foreground font-medium">
            Alap Putatunda (Operating as Scale with Alap)
          </p>
          <p>
            Email:{" "}
            <a
              href="mailto:legal@scalewithalap.com"
              className="text-accent hover:underline"
            >
              legal@scalewithalap.com
            </a>
          </p>
        </div>
        <p className="mt-3">Please include:</p>
        <ul className="list-disc pl-6 space-y-2 mt-2">
          <li>Your order ID or purchase confirmation email</li>
          <li>The email address used for purchase</li>
          <li>A clear description of the issue</li>
        </ul>
        <p className="mt-3">
          We will review your claim and respond within 5 business days. If a
          remedy is approved, it will be processed to your original payment
          method via Creem within 5–10 business days.
        </p>
      </Section>

      <Section id="chargebacks" title="9. Chargebacks">
        <p>
          We encourage you to contact us directly before initiating a chargeback
          with your bank or payment provider. Filing a fraudulent chargeback is
          a violation of our{" "}
          <Link
            href="/terms-of-service"
            className="text-accent hover:underline"
          >
            Terms of Service
          </Link>{" "}
          and may result in permanent revocation of your product access and
          potential legal action.
        </p>
      </Section>

      <Section id="changes" title="10. Changes to This Policy">
        <p>
          We may update this Refund Policy from time to time. Changes will be
          reflected in the &quot;Last updated&quot; date above. The policy in
          effect at the time of your purchase applies to that transaction.
        </p>
      </Section>
    </LegalPageLayout>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id}>
      <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-4">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bold({ children }: { children: React.ReactNode }) {
  return <span className="text-foreground font-medium">{children}</span>;
}
