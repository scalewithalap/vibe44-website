import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const audienceId = process.env.RESEND_NEWSLETTER_AUDIENCE_ID;

    // Strategy 1: Add contact to audience (requires full-access API key)
    if (audienceId) {
      try {
        const { data, error } = await resend.contacts.create({
          email: email,
          unsubscribed: false,
          audienceId: audienceId,
        });

        if (!error) {
          console.log("[newsletter] Contact added to audience:", data);
          return NextResponse.json({ success: true, data });
        }

        // If the key is restricted, fall through to Strategy 2
        console.warn(
          "[newsletter] Audience API failed (key may be send-only):",
          error.message,
        );
      } catch {
        console.warn(
          "[newsletter] Audience API unavailable, falling back to email",
        );
      }
    }

    // Strategy 2: Send a welcome email (works with send-only keys)
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || "Vibe44 <onboarding@resend.dev>";

    const { error: emailError } = await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: "Welcome to the Vibe44 Pack! 🔥",
      html: `
        <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 560px; margin: 0 auto; padding: 40px 24px; color: #e0e0e0; background-color: #0a0a0a;">
          <h1 style="font-size: 28px; font-weight: 700; color: #ffffff; margin-bottom: 16px;">
            You're in! 🎉
          </h1>
          <p style="font-size: 16px; line-height: 1.6; color: #a0a0a0; margin-bottom: 24px;">
            Thanks for subscribing to the Vibe44 newsletter. You'll get updates on new features, releases, and tips for shipping faster with the AI-native Next.js boilerplate.
          </p>
          <a href="https://vibe44.com" style="display: inline-block; padding: 12px 28px; background-color: #3b82f6; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 14px;">
            Visit Vibe44
          </a>
          <p style="font-size: 12px; color: #666; margin-top: 32px; border-top: 1px solid #222; padding-top: 16px;">
            You received this because you subscribed at vibe44.com. No spam, ever.
          </p>
        </div>
      `,
    });

    if (emailError) {
      console.error("[newsletter] Failed to send welcome email:", emailError);
      return NextResponse.json(
        { error: emailError.message || "Failed to subscribe" },
        { status: 400 },
      );
    }

    console.log("[newsletter] Welcome email sent to:", email);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[newsletter] Internal error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
