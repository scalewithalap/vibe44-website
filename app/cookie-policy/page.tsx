import { LegalPageLayout } from "@/components/layout/LegalPageLayout";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy — Vibe44",
  description:
    "Learn about the cookies Vibe44 uses, how to manage them, and your choices under GDPR and ePrivacy regulations.",
  alternates: {
    canonical: "https://vibe44.com/cookie-policy",
  },
  openGraph: {
    title: "Cookie Policy — Vibe44",
    description:
      "Learn about the cookies Vibe44 uses, how to manage them, and your choices under GDPR and ePrivacy regulations.",
    url: "https://vibe44.com/cookie-policy",
    type: "website",
    siteName: "Vibe44",
    images: [
      {
        url: "/og.webp",
        width: 1200,
        height: 630,
        alt: "Cookie Policy — Vibe44",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@scalewithalap",
    creator: "@scalewithalap",
    title: "Cookie Policy — Vibe44",
    description:
      "Learn about the cookies Vibe44 uses, how to manage them, and your choices under GDPR and ePrivacy regulations.",
    images: ["/og.webp"],
  },
};

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout title="Cookie Policy" lastUpdated="May 22, 2026">
      <Section id="what-are-cookies" title="1. What Are Cookies">
        <p>
          Cookies are small text files that are stored on your device (computer,
          tablet, or mobile) when you visit a website. They are widely used to
          make websites work, improve efficiency, and provide information to
          website owners. Cookies can be &quot;persistent&quot; (remaining on
          your device until deleted or expired) or &quot;session&quot; (deleted
          when you close your browser).
        </p>
      </Section>

      <Section id="how-we-use" title="2. How We Use Cookies">
        <p>
          Vibe44 uses a minimal number of cookies, limited to what is strictly
          necessary for the website to function properly and to remember your
          preferences. We do{" "}
          <span className="text-foreground font-semibold">not</span> use cookies
          for advertising, tracking, analytics, or profiling purposes.
        </p>
      </Section>

      <Section id="cookies-we-use" title="3. Cookies We Use">
        <p>
          Below is a complete inventory of all cookies used on the Vibe44
          website:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left py-3 pr-4 text-foreground font-heading font-medium">
                  Cookie Name
                </th>
                <th className="text-left py-3 pr-4 text-foreground font-heading font-medium">
                  Type
                </th>
                <th className="text-left py-3 pr-4 text-foreground font-heading font-medium">
                  Purpose
                </th>
                <th className="text-left py-3 text-foreground font-heading font-medium">
                  Duration
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              <tr>
                <td className="py-3 pr-4 text-foreground font-body text-xs">
                  vibe44_cookie_consent
                </td>
                <td className="py-3 pr-4">Essential</td>
                <td className="py-3 pr-4">
                  Stores your cookie consent preference (accepted/declined)
                </td>
                <td className="py-3">Persistent (localStorage)</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 text-foreground font-body text-xs">
                  theme
                </td>
                <td className="py-3 pr-4">Functional</td>
                <td className="py-3 pr-4">
                  Stores your light/dark theme preference
                </td>
                <td className="py-3">Persistent (localStorage)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm">
          Note: Both items above are stored in your browser's localStorage, not
          as traditional HTTP cookies. They are included here for full
          transparency. They are never transmitted to our servers and are
          accessible only within your browser on our domain.
        </p>
      </Section>

      <Section
        id="essential-vs-non-essential"
        title="4. Essential vs. Non-Essential Cookies"
      >
        <p>
          Under the EU ePrivacy Directive (2002/58/EC) and GDPR, cookies that
          are strictly necessary for the functioning of a website are exempt
          from the requirement to obtain prior consent.
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            <Bold>Essential cookies</Bold> — required for the website to
            function (e.g., cookie consent preference). These do not require
            consent.
          </li>
          <li>
            <Bold>Functional cookies</Bold> — enhance your experience by
            remembering preferences (e.g., theme preference). We request your
            consent for these through our cookie consent banner.
          </li>
        </ul>
        <p className="mt-3">
          Vibe44 currently does{" "}
          <span className="text-foreground font-semibold">not</span> use any
          non-essential cookies such as analytics, advertising, or social media
          tracking cookies.
        </p>
      </Section>

      <Section id="third-party" title="5. Third-Party Cookies">
        <p>
          We do not set any third-party cookies on our website. Our third-party
          service providers (Creem, Resend, GitHub, Cal.com) may set cookies on
          their own domains when you interact with their services (e.g., during
          checkout), but these are governed by their respective privacy and
          cookie policies.
        </p>
      </Section>

      <Section id="your-choices" title="6. Your Cookie Choices">
        <p>
          When you first visit our website, a cookie consent banner will appear
          giving you the option to:
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            <Bold>Accept All</Bold> — enables all cookies including functional
            preferences
          </li>
          <li>
            <Bold>Essential Only</Bold> — only essential cookies are stored;
            functional cookies (like theme preference) may not persist between
            sessions
          </li>
        </ul>
        <p className="mt-3">
          You can change your cookie preference at any time by clearing your
          browser's localStorage for our domain, which will cause the consent
          banner to reappear on your next visit.
        </p>
      </Section>

      <Section
        id="browser-settings"
        title="7. Managing Cookies in Your Browser"
      >
        <p>
          You can also control cookies through your browser settings. Most
          browsers allow you to block or delete cookies. Please note that
          blocking all cookies may affect your experience on our website.
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            <Bold>Google Chrome</Bold> — Settings → Privacy and Security →
            Cookies and other site data
          </li>
          <li>
            <Bold>Mozilla Firefox</Bold> — Settings → Privacy &amp; Security →
            Cookies and Site Data
          </li>
          <li>
            <Bold>Apple Safari</Bold> — Preferences → Privacy → Manage Website
            Data
          </li>
          <li>
            <Bold>Microsoft Edge</Bold> — Settings → Cookies and site
            permissions → Manage and delete cookies and site data
          </li>
        </ul>
      </Section>

      <Section id="impact" title="8. Impact of Disabling Cookies">
        <p>
          If you choose to disable or clear cookies/localStorage for our site:
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-3">
          <li>
            Your theme preference (light/dark mode) will not persist between
            sessions
          </li>
          <li>The cookie consent banner will reappear on each visit</li>
          <li>Core website functionality will not be affected</li>
        </ul>
      </Section>

      <Section id="changes" title="9. Changes to This Cookie Policy">
        <p>
          We may update this Cookie Policy if we add new cookies or change how
          we use existing ones. Changes will be reflected in the &quot;Last
          updated&quot; date above. If we introduce any analytics or tracking
          cookies in the future, we will update this policy and obtain your
          consent before setting those cookies.
        </p>
      </Section>

      <Section id="contact" title="10. Contact Us">
        <p>
          If you have questions about our use of cookies, please contact us:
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
        <p className="mt-4">
          For more information about how we handle your personal data, see our{" "}
          <Link href="/privacy-policy" className="text-accent hover:underline">
            Privacy Policy
          </Link>
          .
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
