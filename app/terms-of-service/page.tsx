import { LegalPageLayout } from "@/components/layout/LegalPageLayout";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — Vibe44",
  description:
    "Terms and conditions governing the use of Vibe44 products, commercial licenses, and services.",
  alternates: {
    canonical: "https://vibe44.com/terms-of-service",
  },
  openGraph: {
    title: "Terms of Service — Vibe44",
    description:
      "Terms and conditions governing the use of Vibe44 products, commercial licenses, and services.",
    url: "https://vibe44.com/terms-of-service",
    type: "website",
    siteName: "Vibe44",
    images: [
      {
        url: "/og.webp",
        width: 1200,
        height: 630,
        alt: "Terms of Service — Vibe44",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@scalewithalap",
    creator: "@scalewithalap",
    title: "Terms of Service — Vibe44",
    description:
      "Terms and conditions governing the use of Vibe44 products and services.",
    images: ["/og.webp"],
  },
};

export default function TermsOfServicePage() {
  return (
    <LegalPageLayout title="Terms of Service" lastUpdated="May 22, 2026">
      <Section id="agreement" title="1. Agreement to Terms">
        <p>
          By accessing or using the Vibe44 website, purchasing our products, or
          using our services, you agree to be bound by these Terms of Service
          (&quot;Terms&quot;). If you do not agree, do not use our website or
          services. You must be at least 18 years of age or the legal age of
          majority in your jurisdiction to use our services.
        </p>
      </Section>

      <Section id="description" title="2. Description of Product">
        <p>
          Vibe44 is a premium Next.js boilerplate — a digital software product
          consisting of source code, documentation, and related materials. The
          product is delivered as a digital download via access to a private
          GitHub repository upon successful payment. Vibe44 is not a software as
          a service (SaaS) product; it is a one-time purchase of source code.
        </p>
      </Section>

      <Section id="account-access" title="3. Account & Access">
        <p>
          After a successful purchase processed through our payment provider
          (Creem), you will receive access to the Vibe44 private GitHub
          repository via an invitation to the GitHub account associated with
          your order. You are responsible for maintaining the security of your
          GitHub account. Access is granted to the purchasing individual only
          and may not be shared, transferred, or resold.
        </p>
      </Section>

      <Section id="license" title="4. License Grant">
        <p>
          Upon purchase, we grant you a non-exclusive, non-transferable,
          perpetual license to:
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            Use the Vibe44 source code to build <Bold>unlimited</Bold> personal
            and commercial projects
          </li>
          <li>Modify the source code for your own projects</li>
          <li>
            Deploy applications built with Vibe44 without royalty obligations
          </li>
        </ul>
        <p className="mt-3">
          This license is for <Bold>end products</Bold> you create. It does not
          grant permission to redistribute, resell, or sublicense the Vibe44
          source code itself, whether in its original or modified form.
        </p>
      </Section>

      <Section id="restrictions" title="5. Restrictions">
        <p>
          You may <span className="text-foreground font-semibold">not</span>:
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            Redistribute, share, or resell the Vibe44 source code, in whole or
            in part
          </li>
          <li>Share your GitHub repository access with others</li>
          <li>
            Use the Vibe44 source code to create a competing boilerplate,
            template, or starter-kit product
          </li>
          <li>Sublicense, lease, or lend the source code to any third party</li>
          <li>
            Remove or alter any proprietary notices, labels, or marks in the
            source code
          </li>
          <li>Claim authorship of the Vibe44 boilerplate code itself</li>
        </ul>
        <p className="mt-3">
          Violation of these restrictions may result in immediate termination of
          your license and access.
        </p>
      </Section>

      <Section id="intellectual-property" title="6. Intellectual Property">
        <p>
          All intellectual property rights in Vibe44 — including but not limited
          to the source code, documentation, branding, design, and trademarks —
          remain the sole property of Alap Putatunda (operating as Vibe44 /
          Scale with Alap). You retain full ownership of the original code,
          content, and applications you build using the Vibe44 boilerplate.
        </p>
      </Section>

      <Section id="payments" title="7. Payments & Pricing">
        <p>
          All payments are processed securely through Creem. Prices are
          displayed in USD unless otherwise stated. We reserve the right to
          change pricing at any time; however, price changes will not affect
          orders that have already been completed. All applicable taxes are the
          responsibility of the buyer.
        </p>
        <p className="mt-3">
          By purchasing any Vibe44 license or consultation plan, you agree that
          your email address will be automatically subscribed to the Vibe44
          newsletter. You may unsubscribe at any time by clicking the
          unsubscribe link included in every newsletter email. Unsubscribing
          from the newsletter does not affect your product access or any other
          rights under these Terms.
        </p>
      </Section>

      <Section id="refunds" title="8. Refunds">
        <p>
          Due to the digital nature of our product, all sales are final. We do
          not offer refunds once the product (source code access) has been
          delivered. For complete details, please refer to our{" "}
          <Link href="/refund-policy" className="text-accent hover:underline">
            Refund Policy
          </Link>
          .
        </p>
      </Section>

      <Section id="consultation" title="9. Consultation Services">
        <p>
          In addition to digital products, we offer paid consultation sessions
          booked through Cal.com. Consultations are subject to separate
          scheduling terms. Consultation fees are non-refundable once the
          session has been delivered. Cancellation and rescheduling are subject
          to the policies stated on the booking page.
        </p>
      </Section>

      <Section id="warranties" title="10. Disclaimer of Warranties">
        <p>
          Vibe44 is provided on an <Bold>&quot;as is&quot;</Bold> and{" "}
          <Bold>&quot;as available&quot;</Bold> basis. To the fullest extent
          permitted by applicable law, we disclaim all warranties, express or
          implied, including but not limited to implied warranties of
          merchantability, fitness for a particular purpose, non-infringement,
          and any warranties arising from a course of dealing or usage of trade.
          We do not warrant that the product will be error-free, uninterrupted,
          or free of harmful components.
        </p>
      </Section>

      <Section id="liability" title="11. Limitation of Liability">
        <p>
          To the maximum extent permitted by applicable law, Alap Putatunda
          (Operating as Scale with Alap) shall not be liable for any indirect,
          incidental, special, consequential, or punitive damages, or any loss
          of profits or revenues, whether incurred directly or indirectly,
          arising out of your use of or inability to use our products or
          services. Our total aggregate liability for any claims arising from or
          related to these Terms shall not exceed the amount you paid for the
          product giving rise to the claim.
        </p>
      </Section>

      <Section id="indemnification" title="12. Indemnification">
        <p>
          You agree to indemnify, defend, and hold harmless Alap Putatunda
          (Operating as Scale with Alap) from and against any claims,
          liabilities, damages, losses, costs, and expenses (including
          reasonable legal fees) arising from your use of the product, violation
          of these Terms, or infringement of any third-party rights.
        </p>
      </Section>

      <Section id="termination" title="13. Termination">
        <p>
          We reserve the right to suspend or revoke your access to the Vibe44
          repository at any time if you violate these Terms. Upon termination,
          your license to use the Vibe44 source code is revoked, and you must
          cease all use and destroy all copies in your possession. Provisions of
          these Terms that by their nature should survive termination (including
          Sections 5, 6, 10, 11, 12, and 14) shall survive.
        </p>
      </Section>

      <Section id="governing-law" title="14. Governing Law & Disputes">
        <p>
          These Terms shall be governed by and construed in accordance with the
          laws of India, without regard to conflict of law principles. Any
          disputes arising out of or in connection with these Terms shall first
          be resolved through good-faith informal negotiation. If the dispute
          cannot be resolved informally within 30 days, either party may pursue
          resolution through the courts of competent jurisdiction in India.
        </p>
      </Section>

      <Section id="severability" title="15. Severability">
        <p>
          If any provision of these Terms is found to be unenforceable or
          invalid by a court of competent jurisdiction, that provision shall be
          limited or eliminated to the minimum extent necessary so that the
          remaining provisions shall remain in full force and effect.
        </p>
      </Section>

      <Section id="entire-agreement" title="16. Entire Agreement">
        <p>
          These Terms, together with our{" "}
          <Link href="/privacy-policy" className="text-accent hover:underline">
            Privacy Policy
          </Link>
          ,{" "}
          <Link href="/refund-policy" className="text-accent hover:underline">
            Refund Policy
          </Link>
          , and{" "}
          <Link href="/cookie-policy" className="text-accent hover:underline">
            Cookie Policy
          </Link>
          , constitute the entire agreement between you and Vibe44 regarding the
          use of our website and products, superseding any prior agreements.
        </p>
      </Section>

      <Section id="changes" title="17. Changes to These Terms">
        <p>
          We reserve the right to modify these Terms at any time. Material
          changes will be reflected in the &quot;Last updated&quot; date above.
          Continued use of our website or products after changes constitutes
          acceptance of the revised Terms. For material changes, we will make
          reasonable efforts to notify you via email.
        </p>
      </Section>

      <Section id="contact" title="18. Contact">
        <p>For questions about these Terms of Service:</p>
        <InfoBox>
          <p className="text-foreground font-medium">
            Alap Putatunda (Operating as Scale with Alap)
          </p>
          <p>
            Email: <EmailLink />
          </p>
        </InfoBox>
        <p className="mt-4">
          We value your trust and are committed to resolving any questions or
          concerns regarding our terms with clarity and transparency.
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

function InfoBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-2 py-4 px-6 rounded-xl border border-muted/25 bg-accent/5 w-fit">
      {children}
    </div>
  );
}

function EmailLink() {
  return (
    <a
      href="mailto:legal@scalewithalap.com"
      className="text-accent hover:underline"
    >
      legal@scalewithalap.com
    </a>
  );
}
