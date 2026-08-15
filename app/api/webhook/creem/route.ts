import { Webhook } from "@creem_io/nextjs";
import { inviteCollaborator } from "@/lib/github";
import { markCheckoutCompleted } from "@/lib/checkout-store";
import type { ProductType } from "@/lib/checkout-store";
import { Resend } from "resend";

/**
 * Creem Webhook Handler — Stateless GitHub Invite Automation & Booking Automation
 *
 * On `checkout.completed`:
 * 1. If it's a consultation plan, it sends an email via Resend with the Cal.com booking link.
 * 2. Otherwise, it extracts the buyer's GitHub username from
 *    Creem Custom Fields and sends a collaborator invite to the private repo.
 *
 * Also marks the checkout as completed so the thank-you page can verify it.
 *
 * @see https://docs.creem.io/code/sdks/nextjs#webhook
 * @see https://docs.creem.io/code/webhooks#checkout-completed
 */
export const POST = Webhook({
  webhookSecret: process.env.CREEM_WEBHOOK_SECRET!,

  onCheckoutCompleted: async (data) => {
    const { customer, product, custom_fields, id: checkoutId } = data;

    console.log(`[creem] checkout.completed — checkout ${checkoutId}`);

    console.log(
      `[creem] checkout.completed — ${customer?.email} purchased ${product.name} (${product.id})`,
    );

    // Determine product type for thank-you page customization
    const isConsultation =
      product.id === process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_CONSULTATION_PLAN;
    const isGrowth =
      product.id === process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_GROWTH;
    const isAgency =
      product.id === process.env.NEXT_PUBLIC_CREEM_PRODUCT_ID_AGENCY;
    const hasOnboardingCall = isGrowth || isAgency;

    const productType: ProductType = isConsultation
      ? "consultation"
      : hasOnboardingCall
        ? "source-code-onboarding"
        : "source-code";

    // Mark this checkout as completed so the thank-you page can verify it
    if (checkoutId) {
      markCheckoutCompleted(checkoutId, {
        productName: product.name,
        productType,
        customerEmail: customer?.email,
      });
      console.log(
        `[creem] ✓ Marked checkout ${checkoutId} as completed (${productType})`,
      );
    }

    // --- Auto-add them to customers audience ---
    if (
      customer?.email &&
      process.env.RESEND_API_KEY &&
      process.env.RESEND_CUSTOMERS_AUDIENCE_ID
    ) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const { error } = await resend.contacts.create({
          email: customer.email,
          unsubscribed: false,
          audienceId: process.env.RESEND_CUSTOMERS_AUDIENCE_ID,
        });

        if (error) {
          console.error(
            `[creem] ✗ Failed to auto-add ${customer.email} to customers audience:`,
            error,
          );
        } else {
          console.log(
            `[creem] ✓ Auto-added ${customer.email} to customers audience`,
          );
        }
      } catch (err) {
        console.error(
          `[creem] ✗ Exception auto-adding ${customer.email} to customers audience:`,
          err,
        );
      }
    }

    // --- Consultation Booking Email ---

    if (isConsultation) {
      if (!customer?.email) {
        console.error(
          `[creem] ✗ No customer email found for consultation checkout ${checkoutId}. Cannot send booking link.`,
        );
        return;
      }

      console.log(
        `[creem] Consultation plan purchased by ${customer.email}. Sending booking link.`,
      );
      const resend = new Resend(process.env.RESEND_API_KEY);

      let bookingLink = process.env.CALCOM_CONSULTATION_LINK;
      const calApiKey = process.env.CALCOM_API_KEY;
      const calEventTypeId = process.env.CALCOM_EVENT_TYPE_ID_CONSULTATION;

      // Try to generate a unique single-use private link via Cal.com API
      if (
        calApiKey &&
        !calApiKey.includes("cal_...") &&
        calEventTypeId &&
        calEventTypeId !== "123456"
      ) {
        try {
          console.log(
            `[creem] Generating single-use booking link for event type ${calEventTypeId}...`,
          );
          const response = await fetch(
            `https://api.cal.com/v2/event-types/${calEventTypeId}/private-links`,
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${calApiKey}`,
                "cal-api-version": "2024-09-04",
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                maxUsageCount: 1,
              }),
            },
          );

          if (response.ok) {
            const calResult = await response.json();
            if (calResult.data?.bookingUrl) {
              bookingLink = calResult.data.bookingUrl;
              console.log(
                `[creem] ✓ Generated unique single-use booking link: ${bookingLink}`,
              );
            } else {
              console.warn(
                `[creem] ⚠ API succeeded but no bookingUrl returned. Response:`,
                JSON.stringify(calResult.data),
              );
            }
          } else {
            const errorText = await response.text();
            console.error(
              `[creem] ✗ Failed to generate single-use link. Status: ${response.status}. Error: ${errorText}. Falling back to static link.`,
            );
          }
        } catch (linkErr) {
          console.error(
            `[creem] ✗ Exception generating single-use link:`,
            linkErr,
          );
          console.log(`[creem] Falling back to static link.`);
        }
      } else {
        console.log(
          `[creem] Cal.com API key or Event Type ID missing/default. Using static link.`,
        );
      }

      try {
        const { error: emailError } = await resend.emails.send(
          {
            from: "Alap from Vibe44 <alap@vibe44.com>",
            to: customer.email,
            subject: "[Important!] Book Now - Your Vibe44 Consultation Plan!",
            html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&display=swap" rel="stylesheet">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&display=swap');
  </style>
  <title>Your Vibe44 Consultation Plan Booking</title>
</head>
<body style="margin:0;padding:0;background-color:#eee;font-family:'DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;">

  <!-- Outer wrapper -->
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:#eee;padding:64px 16px;">
    <tr>
      <td align="center" valign="top">

        <!-- Card -->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:920px;background-color:#000000;border:1px solid rgba(255,255,255,0.08);border-radius:20px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.4);">

          <!-- Top accent bar -->
          <tr>
            <td style="height:3px;background:linear-gradient(90deg,#00e0ff,#8f00ff,#00e0ff);font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Logo section -->
          <tr>
            <td align="center" style="padding:40px 40px 0 40px;">
              <img src="https://vibe44.com/logo-dark.png" alt="Vibe44" width="120" style="display:block;width:120px;height:auto;border:0;" />
            </td>
          </tr>

          <!-- Main content -->
          <tr>
            <td align="center" style="padding:32px 40px 0 40px;">
              <h1 style="margin:0 0 8px 0;font-family:'DM Sans',sans-serif;font-size:26px;font-weight:800;color:#ffffff;line-height:1.25;letter-spacing:-0.5px;">
                Your session is ready to book!
              </h1>
              <p style="margin:0;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:400;color:#71717A;line-height:1.7;">
                Book a 45-minute call with me to discuss your idea and how you can build it properly.
              </p>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td align="center" style="padding:28px 40px;">
              <div style="height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent);"></div>
            </td>
          </tr>

          <!-- Body copy -->
          <tr>
            <td align="center" style="padding:0 40px;">
              <p style="margin:0 0 24px 0;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:400;color:#a1a1aa;line-height:1.8;text-align:center;">
                I've reserved a private 45-minute session just for you. We'll deep-dive into your stack, resolve architectural blockers, and map out a clear path to shipping your project.
              </p>
              <p style="margin:0 0 32px 0;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:400;color:#a1a1aa;line-height:1.8;text-align:center;">
                This link is <strong style="color:#ffffff;">single-use</strong> and reserved exclusively for you. Pick a time that works best:
              </p>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td align="center" style="padding:0 40px 12px 40px;">
              <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center" style="border-radius:12px;background:linear-gradient(135deg,#00e0ff 0%,#00b8d4 100%);">
                    <a href="${bookingLink}" target="_blank" style="display:inline-block;padding:16px 40px;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:700;color:#000000;text-decoration:none;border-radius:12px;letter-spacing:0.3px;">
                      Choose Your Time Slot &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Sub-CTA note -->
          <tr>
            <td align="center" style="padding:0 40px 36px 40px;">
              <p style="margin:0;font-family:'DM Sans',sans-serif;font-size:12px;font-weight:400;color:#52525b;line-height:1.5;">
                This link is one-time use only
              </p>
            </td>
          </tr>

          <!-- What to expect section -->
          <tr>
            <td style="padding:0 40px 36px 40px;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:14px;">
                <tr>
                  <td style="padding:24px 28px;">
                    <p style="margin:0 0 16px 0;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:700;color:#ffffff;text-transform:uppercase;letter-spacing:1.5px;">
                      What to Expect?
                    </p>
                    <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding:0 0 20px 0;font-family:'DM Sans',sans-serif;font-size:14px;color:#a1a1aa;line-height:1.6;">
                          <div style="color:#ffffff;font-weight:700;margin-bottom:4px;">Technical deep-dive</div>
                          Discuss tech stack decisions, best practices, and Vibe44 specifics — tailored to your project.
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:0 0 20px 0;font-family:'DM Sans',sans-serif;font-size:14px;color:#a1a1aa;line-height:1.6;">
                          <div style="color:#ffffff;font-weight:700;margin-bottom:4px;">Guided project setup</div>
                          Get your Vibe44 project configured correctly from day one with hands-on expert guidance.
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:0;font-family:'DM Sans',sans-serif;font-size:14px;color:#a1a1aa;line-height:1.6;">
                          <div style="color:#ffffff;font-weight:700;margin-bottom:4px;">Architecture planning</div>
                          Design a scalable application structure with an architecture that fits your specific use case.
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Bottom divider -->
          <tr>
            <td align="center" style="padding:0 40px;">
              <div style="height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.06),transparent);"></div>
            </td>
          </tr>

          <!-- Footer inside card -->
          <tr>
            <td align="center" style="padding:28px 40px 36px 40px;">
              <p style="margin:0 0 4px 0;font-family:'DM Sans',sans-serif;font-size:16px;font-weight:500;color:#fff;line-height:1.5;">
                Questions before the call? Just hit reply.
              </p>
              <p style="margin:0;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:400;color:#eee;line-height:1.5;">
                - Alap, Creator of Vibe44
              </p>
            </td>
          </tr>

        </table>
        <!-- End card -->

        <!-- Copyright -->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:680px;margin-top:20px;">
          <tr>
            <td align="center" style="padding:0 20px;">
              <p style="margin:0;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;color:#3f3f46;line-height:1.5;">
                Copyright &copy; ${new Date().getFullYear()} Vibe44. Built with ❤️ by <a href="https://scalewithalap.com" target="_blank" style="color:#8f00ff;text-decoration:none;">Scale with Alap</a>.
              </p>
            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>

</body>
</html>
          `,
          },
          {
            idempotencyKey: `consultation-booking/${checkoutId}`,
          },
        );
        if (emailError) {
          console.error(
            `[creem] ✗ Resend API error for ${customer.email}:`,
            emailError,
          );
        } else {
          console.log(`[creem] ✓ Booking email sent to ${customer.email}`);
        }
      } catch (err) {
        console.error(
          `[creem] ✗ Failed to send booking email to ${customer.email}:`,
          err,
        );
      }

      // Stop execution here for consultations since no GitHub invite is needed
      return;
    }

    // --- Onboarding Call Email for Growth & Agency ---
    if (hasOnboardingCall && customer?.email) {
      const onboardingLink =
        process.env.CALCOM_ONBOARDING_LINK ||
        "https://cal.com/scalewithalap/vibe44-onboarding-call";

      console.log(
        `[creem] Growth/Agency plan purchased by ${customer.email}. Sending onboarding call booking link.`,
      );

      try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        const { error: emailError } = await resend.emails.send(
          {
            from: "Alap from Vibe44 <alap@vibe44.com>",
            to: customer.email,
            subject:
              "[Important!] Book Your 30-Minute Onboarding Call — Vibe44",
            html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&display=swap" rel="stylesheet">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&display=swap');
  </style>
  <title>Your Vibe44 Onboarding Call</title>
</head>
<body style="margin:0;padding:0;background-color:#eee;font-family:'DM Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;">

  <!-- Outer wrapper -->
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:#eee;padding:64px 16px;">
    <tr>
      <td align="center" valign="top">

        <!-- Card -->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:920px;background-color:#000000;border:1px solid rgba(255,255,255,0.08);border-radius:20px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.4);">

          <!-- Top accent bar -->
          <tr>
            <td style="height:3px;background:linear-gradient(90deg,#00e0ff,#8f00ff,#00e0ff);font-size:0;line-height:0;">&nbsp;</td>
          </tr>

          <!-- Logo section -->
          <tr>
            <td align="center" style="padding:40px 40px 0 40px;">
              <img src="https://vibe44.com/logo-dark.png" alt="Vibe44" width="120" style="display:block;width:120px;height:auto;border:0;" />
            </td>
          </tr>

          <!-- Main content -->
          <tr>
            <td align="center" style="padding:32px 40px 0 40px;">
              <h1 style="margin:0 0 8px 0;font-family:'DM Sans',sans-serif;font-size:26px;font-weight:800;color:#ffffff;line-height:1.25;letter-spacing:-0.5px;">
                Your onboarding call is ready to book!
              </h1>
              <p style="margin:0;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:400;color:#71717A;line-height:1.7;">
                Book a 30-minute call with me to get you set up and building with Vibe44.
              </p>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td align="center" style="padding:28px 40px;">
              <div style="height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent);"></div>
            </td>
          </tr>

          <!-- Body copy -->
          <tr>
            <td align="center" style="padding:0 40px;">
              <p style="margin:0 0 24px 0;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:400;color:#a1a1aa;line-height:1.8;text-align:center;">
                As part of your <strong style="color:#ffffff;">${product.name}</strong> purchase, you get a complimentary 30-minute onboarding session. We'll walk through your project setup, answer questions, and make sure you're building on a solid foundation.
              </p>
              <p style="margin:0 0 32px 0;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:400;color:#a1a1aa;line-height:1.8;text-align:center;">
                Pick a time that works best for you:
              </p>
            </td>
          </tr>

          <!-- CTA Button -->
          <tr>
            <td align="center" style="padding:0 40px 36px 40px;">
              <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center" style="border-radius:12px;background:linear-gradient(135deg,#00e0ff 0%,#00b8d4 100%);">
                    <a href="${onboardingLink}" target="_blank" style="display:inline-block;padding:16px 40px;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:700;color:#000000;text-decoration:none;border-radius:12px;letter-spacing:0.3px;">
                      Book Your Onboarding Call &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- What to expect section -->
          <tr>
            <td style="padding:0 40px 36px 40px;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-radius:14px;">
                <tr>
                  <td style="padding:24px 28px;">
                    <p style="margin:0 0 16px 0;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:700;color:#ffffff;text-transform:uppercase;letter-spacing:1.5px;">
                      What to Expect?
                    </p>
                    <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding:0 0 20px 0;font-family:'DM Sans',sans-serif;font-size:14px;color:#a1a1aa;line-height:1.6;">
                          <div style="color:#ffffff;font-weight:700;margin-bottom:4px;">Project setup walkthrough</div>
                          Get your Vibe44 project configured correctly from day one with hands-on expert guidance.
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:0 0 20px 0;font-family:'DM Sans',sans-serif;font-size:14px;color:#a1a1aa;line-height:1.6;">
                          <div style="color:#ffffff;font-weight:700;margin-bottom:4px;">Architecture planning</div>
                          Design a scalable application structure with an architecture that fits your specific use case.
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:0;font-family:'DM Sans',sans-serif;font-size:14px;color:#a1a1aa;line-height:1.6;">
                          <div style="color:#ffffff;font-weight:700;margin-bottom:4px;">Team onboarding</div>
                          Learn how to onboard your team members and get everyone productive with the codebase quickly.
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Bottom divider -->
          <tr>
            <td align="center" style="padding:0 40px;">
              <div style="height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.06),transparent);"></div>
            </td>
          </tr>

          <!-- Footer inside card -->
          <tr>
            <td align="center" style="padding:28px 40px 36px 40px;">
              <p style="margin:0 0 4px 0;font-family:'DM Sans',sans-serif;font-size:16px;font-weight:500;color:#fff;line-height:1.5;">
                Questions before the call? Just hit reply.
              </p>
              <p style="margin:0;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:400;color:#eee;line-height:1.5;">
                - Alap, Creator of Vibe44
              </p>
            </td>
          </tr>

        </table>
        <!-- End card -->

        <!-- Copyright -->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width:680px;margin-top:20px;">
          <tr>
            <td align="center" style="padding:0 20px;">
              <p style="margin:0;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:500;color:#3f3f46;line-height:1.5;">
                Copyright &copy; ${new Date().getFullYear()} Vibe44. Built with ❤️ by <a href="https://scalewithalap.com" target="_blank" style="color:#8f00ff;text-decoration:none;">Scale with Alap</a>.
              </p>
            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>

</body>
</html>
          `,
          },
          {
            idempotencyKey: `onboarding-call/${checkoutId}`,
          },
        );
        if (emailError) {
          console.error(
            `[creem] ✗ Resend API error sending onboarding email to ${customer.email}:`,
            emailError,
          );
        } else {
          console.log(
            `[creem] ✓ Onboarding call booking email sent to ${customer.email}`,
          );
        }
      } catch (err) {
        console.error(
          `[creem] ✗ Failed to send onboarding email to ${customer.email}:`,
          err,
        );
      }
    }

    // --- GitHub Invite Automation for Standard Plans ---
    const githubField = custom_fields?.find((f) => f.key === "github_username");
    const githubUsername = githubField?.text?.value?.trim();

    if (!githubUsername) {
      console.error(
        `[creem] ✗ No github_username custom field found for ${customer?.email}. ` +
          `Ensure the Creem product has a required custom field with key "github_username".`,
      );
      return;
    }

    console.log(
      `[creem] Inviting @${githubUsername} (${customer?.email}) — Product: ${product.name}`,
    );

    // All tiers get read-only (pull) access
    const result = await inviteCollaborator(githubUsername, "pull");

    if (result.success) {
      console.log(
        `[creem] ✓ GitHub invite complete for @${githubUsername}: ${result.message}`,
      );
    } else {
      console.error(
        `[creem] ✗ GitHub invite failed for @${githubUsername}: ${result.message}`,
      );
    }
  },
});
