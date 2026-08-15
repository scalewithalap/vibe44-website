import { LegalPageLayout } from "@/components/layout/LegalPageLayout";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Vibe44",
  description:
    "Learn how Vibe44 collects, uses, and protects your personal information. GDPR, CCPA, and PIPEDA compliant.",
  alternates: {
    canonical: "https://vibe44.com/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy — Vibe44",
    description:
      "Learn how Vibe44 collects, uses, and protects your personal information. GDPR, CCPA, and PIPEDA compliant.",
    url: "https://vibe44.com/privacy-policy",
    type: "website",
    siteName: "Vibe44",
    images: [
      {
        url: "/og.webp",
        width: 1200,
        height: 630,
        alt: "Privacy Policy — Vibe44",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@scalewithalap",
    creator: "@scalewithalap",
    title: "Privacy Policy — Vibe44",
    description:
      "Learn how Vibe44 collects, uses, and protects your personal information.",
    images: ["/og.webp"],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="May 22, 2026">
      <Section id="introduction" title="1. Introduction">
        <p>
          This Privacy Policy describes how Alap Putatunda, operating as
          &quot;Vibe44&quot; and &quot;Scale with Alap&quot; (&quot;we,&quot;
          &quot;us,&quot; or &quot;our&quot;), collects, uses, discloses, and
          protects your personal information when you visit our website,
          purchase our products, or interact with our services.
        </p>
        <p className="mt-3">
          We are committed to protecting your privacy in compliance with the
          General Data Protection Regulation (GDPR), the California Consumer
          Privacy Act (CCPA), the Personal Information Protection and Electronic
          Documents Act (PIPEDA), and other applicable data protection laws.
        </p>
      </Section>

      <Section id="data-controller" title="2. Data Controller">
        <p>The data controller responsible for your personal information is:</p>
        <InfoBox>
          <p className="text-foreground font-medium">
            Alap Putatunda (Operating as Scale with Alap)
          </p>
          <p>
            Email: <EmailLink />
          </p>
        </InfoBox>
      </Section>

      <Section id="information-we-collect" title="3. Information We Collect">
        <p>We collect the following categories of personal information:</p>
        <SubSection title="3.1 Information You Provide Directly">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <Bold>Email address</Bold> — when you subscribe to our newsletter,
              contact us, or make a purchase. When you purchase any Vibe44
              license or consultation plan, your email address is automatically
              added to our newsletter mailing list.
            </li>
            <li>
              <Bold>Payment information</Bold> — processed securely by our
              payment processor, Creem. We do not store your credit card
              details.
            </li>
            <li>
              <Bold>GitHub username</Bold> — when you purchase a product and we
              grant repository access
            </li>
            <li>
              <Bold>Name and contact details</Bold> — when you book a
              consultation or submit an inquiry
            </li>
          </ul>
        </SubSection>
        <SubSection title="3.2 Information Collected Automatically">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <Bold>Cookie data</Bold> — essential cookies for site
              functionality. See our{" "}
              <Link
                href="/cookie-policy"
                className="text-accent hover:underline"
              >
                Cookie Policy
              </Link>
              .
            </li>
            <li>
              <Bold>Log data</Bold> — IP address, browser type, operating
              system, referring URLs, pages visited
            </li>
          </ul>
        </SubSection>
        <SubSection title="3.3 Information From Third Parties">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <Bold>Payment confirmation data</Bold> — from Creem, including
              transaction status and customer email
            </li>
          </ul>
        </SubSection>
      </Section>

      <Section id="legal-basis" title="4. Legal Basis for Processing (GDPR)">
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <Bold>Contractual necessity</Bold> — to fulfill purchases and
            deliver product access (Art. 6(1)(b))
          </li>
          <li>
            <Bold>Consent</Bold> — for marketing communications when you
            voluntarily subscribe to our newsletter; withdrawable at any time
            (Art. 6(1)(a))
          </li>
          <li>
            <Bold>Legitimate interests</Bold> — to send newsletter
            communications to existing customers who have purchased a product or
            service (soft opt-in), as well as for website improvement, fraud
            prevention, and security (Art. 6(1)(f)). You may opt out of
            newsletter emails at any time via the unsubscribe link in each
            email.
          </li>
          <li>
            <Bold>Legal obligation</Bold> — compliance with applicable laws
            (Art. 6(1)(c))
          </li>
        </ul>
      </Section>

      <Section id="how-we-use" title="5. How We Use Your Information">
        <ul className="list-disc pl-6 space-y-2">
          <li>Process and fulfill your purchases</li>
          <li>
            Grant access to purchased products via GitHub repository invitations
          </li>
          <li>
            Send transactional emails (purchase confirmations, booking links)
          </li>
          <li>
            Subscribe you to our newsletter upon purchase of any Vibe44 license
            or consultation plan. You may unsubscribe at any time using the
            unsubscribe link included in every newsletter email.
          </li>
          <li>Respond to inquiries and support requests</li>
          <li>Schedule and manage consultation bookings</li>
          <li>Improve our website, products, and services</li>
          <li>Detect and prevent fraud or abuse</li>
          <li>Comply with legal obligations</li>
        </ul>
      </Section>

      <Section id="data-sharing" title="6. Data Sharing & Third Parties">
        <p>
          We do <span className="text-foreground font-semibold">not</span> sell,
          rent, or trade your personal information. We share data only with
          service providers who process it on our behalf:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left py-3 pr-4 text-foreground font-heading font-medium">
                  Provider
                </th>
                <th className="text-left py-3 pr-4 text-foreground font-heading font-medium">
                  Purpose
                </th>
                <th className="text-left py-3 text-foreground font-heading font-medium">
                  Data Shared
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              <tr>
                <td className="py-3 pr-4 text-foreground">Creem</td>
                <td className="py-3 pr-4">Payment processing</td>
                <td className="py-3">Email, payment details</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-foreground">Resend</td>
                <td className="py-3 pr-4">Email delivery</td>
                <td className="py-3">Email address</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-foreground">GitHub</td>
                <td className="py-3 pr-4">Repository access</td>
                <td className="py-3">GitHub username</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-foreground">Cal.com</td>
                <td className="py-3 pr-4">Consultation scheduling</td>
                <td className="py-3">Name, email</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-foreground">Vercel</td>
                <td className="py-3 pr-4">Website hosting</td>
                <td className="py-3">Log data, IP address</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="international-transfers"
        title="7. International Data Transfers"
      >
        <p>
          Your data may be transferred to and processed in countries outside
          your jurisdiction, including the United States. We ensure appropriate
          safeguards are in place, including Standard Contractual Clauses (SCCs)
          approved by the European Commission.
        </p>
      </Section>

      <Section id="data-retention" title="8. Data Retention">
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <Bold>Purchase &amp; transaction records</Bold> — retained as
            required by tax/accounting laws (typically 7 years)
          </li>
          <li>
            <Bold>Newsletter subscribers</Bold> — until you unsubscribe or
            request deletion
          </li>
          <li>
            <Bold>Support inquiries</Bold> — up to 2 years after resolution
          </li>
          <li>
            <Bold>Log data</Bold> — up to 90 days
          </li>
        </ul>
      </Section>

      <Section id="your-rights" title="9. Your Rights">
        <SubSection title="9.1 Under GDPR (EU/EEA/UK Residents)">
          <p>
            You have the right to: access, rectification, erasure (&quot;right
            to be forgotten&quot;), restrict processing, data portability,
            object to processing, withdraw consent, and lodge a complaint with
            your supervisory authority.
          </p>
        </SubSection>
        <SubSection title="9.2 Under CCPA (California Residents)">
          <p>
            You have the right to: know what personal information we collect,
            request deletion, opt-out of sale (we do not sell data), and
            non-discrimination for exercising your rights.
          </p>
        </SubSection>
        <SubSection title="9.3 Under PIPEDA (Canadian Residents)">
          <p>
            You have the right to: access your personal information, correct
            inaccuracies, and withdraw consent subject to legal or contractual
            restrictions.
          </p>
        </SubSection>
        <p className="mt-4">
          To exercise any of these rights, contact us at <EmailLink />. We will
          respond within 30 days.
        </p>
      </Section>

      <Section id="ccpa-disclosures" title="10. CCPA-Specific Disclosures">
        <p>
          In the preceding 12 months, we collected: identifiers (name, email,
          GitHub username), internet activity (log data, cookies), and
          commercial information (purchase history). We do{" "}
          <span className="text-foreground font-semibold">not</span> sell
          personal information and have not done so in the preceding 12 months.
        </p>
      </Section>

      <Section id="childrens-privacy" title="11. Children's Privacy">
        <p>
          Our services are not directed to individuals under 16. We do not
          knowingly collect data from children. If you believe a child has
          provided us with personal data, contact us at <EmailLink />.
        </p>
      </Section>

      <Section id="cookies" title="12. Cookies & Tracking Technologies">
        <p>
          We use only essential and functional cookies. No tracking or
          advertising cookies. See our{" "}
          <Link href="/cookie-policy" className="text-accent hover:underline">
            Cookie Policy
          </Link>{" "}
          for full details.
        </p>
      </Section>

      <Section id="security" title="13. Security Measures">
        <ul className="list-disc pl-6 space-y-2">
          <li>Encryption of data in transit via TLS/HTTPS</li>
          <li>Secure payment processing through PCI-compliant providers</li>
          <li>Access controls limiting data access to authorized personnel</li>
          <li>Regular review of data collection and processing practices</li>
        </ul>
        <p className="mt-3">
          No method of transmission is 100% secure. We cannot guarantee absolute
          security.
        </p>
      </Section>

      <Section id="changes" title="14. Changes to This Privacy Policy">
        <p>
          We may update this policy from time to time. Material changes will be
          reflected in the &quot;Last updated&quot; date above and, where
          required, notified via email.
        </p>
      </Section>

      <Section id="contact" title="15. Contact Us">
        <p>For questions about this Privacy Policy or your data:</p>
        <InfoBox>
          <p className="text-foreground font-medium">
            Alap Putatunda (Operating as Scale with Alap)
          </p>
          <p>
            Email: <EmailLink />
          </p>
        </InfoBox>
        <p className="mt-4">
          If you are in the EU/EEA, you also have the right to lodge a complaint
          with your local data protection supervisory authority.
        </p>
      </Section>
    </LegalPageLayout>
  );
}

/* ── Shared helper components ── */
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

function SubSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-6">
      <h3 className="text-lg font-heading font-medium text-foreground mb-3">
        {title}
      </h3>
      {children}
    </div>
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
