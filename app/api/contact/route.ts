import { NextResponse } from "next/server";
import { Resend } from "resend";

// ── Notion helper ────────────────────────────────────────────────────
async function addToNotion(fields: {
  name: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}) {
  const token = process.env.NOTION_API_TOKEN;
  const dbId = process.env.NOTION_CONTACT_DB_ID;

  if (!token || !dbId) {
    console.warn("[contact] Notion env vars missing — skipping Notion sync");
    return;
  }

  const res = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "Notion-Version": "2022-06-28",
    },
    body: JSON.stringify({
      parent: { database_id: dbId },
      properties: {
        // "Full Name" is the Title column
        "Full Name": {
          title: [{ text: { content: fields.name } }],
        },
        Email: {
          email: fields.email,
        },
        Phone: {
          phone_number: fields.mobile || null,
        },
        Subject: {
          rich_text: [{ text: { content: fields.subject } }],
        },
        Message: {
          rich_text: [{ text: { content: fields.message } }],
        },
        Status: {
          status: { name: "New" },
        },
      },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error("[contact] Notion API error:", res.status, body);
    throw new Error(`Notion API error: ${res.status}`);
  }

  console.log("[contact] Submission saved to Notion");
}

// ── Resend helper (email → newsletter audience only) ─────────────────
async function addToResendAudience(email: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_NEWSLETTER_AUDIENCE_ID;

  if (!apiKey || !audienceId) {
    console.warn("[contact] Resend env vars missing — skipping audience sync");
    return;
  }

  const resend = new Resend(apiKey);

  const { data, error } = await resend.contacts.create({
    email,
    unsubscribed: false,
    audienceId,
  });

  if (error) {
    console.error("[contact] Resend audience error:", error);
    // Non-fatal — don't block the submission
  } else {
    console.log("[contact] Email added to newsletter audience:", data);
  }
}

// ── POST handler ─────────────────────────────────────────────────────
export async function POST(req: Request) {
  try {
    const { name, email, mobile, subject, message } = await req.json();

    // ── Validation ──────────────────────────────────────────────────
    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 },
      );
    }

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Name is required" },
        { status: 400 },
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Message must be at least 10 characters" },
        { status: 400 },
      );
    }

    // ── Execute both in parallel ────────────────────────────────────
    await Promise.all([
      addToNotion({
        name: name.trim(),
        email: email.trim(),
        mobile: (mobile || "").trim(),
        subject: (subject || "").trim(),
        message: message.trim(),
      }),
      addToResendAudience(email.trim()),
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[contact] Internal error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
