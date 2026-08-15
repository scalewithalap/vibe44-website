import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const {
      name,
      email,
      brandName,
      website,
      description,
      audience,
      promoteChannels,
      channelLinks,
      audienceSize,
      promotePlan,
      vibe44Explanation,
      promotedBefore,
      promotionExamples = "",
      agreement,
      anythingElse = "",
    } = data;

    // ── Validation ──────────────────────────────────────────────────
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json({ error: "Your Name is required" }, { status: 400 });
    }

    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "A valid Email Address is required" }, { status: 400 });
    }

    if (!brandName || typeof brandName !== "string" || brandName.trim().length < 2) {
      return NextResponse.json({ error: "Brand or Company Name is required" }, { status: 400 });
    }

    if (!website || typeof website !== "string" || !/^https?:\/\/[^\s$.?#].[^\s]*$/i.test(website)) {
      return NextResponse.json({ error: "A valid Website or Social Profile URL is required" }, { status: 400 });
    }

    if (!description) {
      return NextResponse.json({ error: "Description profile is required" }, { status: 400 });
    }

    if (!audience || !Array.isArray(audience) || audience.length === 0) {
      return NextResponse.json({ error: "At least one target audience segment is required" }, { status: 400 });
    }

    if (!promoteChannels || !Array.isArray(promoteChannels) || promoteChannels.length === 0) {
      return NextResponse.json({ error: "At least one promotion channel is required" }, { status: 400 });
    }

    if (!channelLinks || typeof channelLinks !== "string" || channelLinks.trim().length < 10) {
      return NextResponse.json({ error: "Please share details or links to your main channels" }, { status: 400 });
    }

    if (!audienceSize) {
      return NextResponse.json({ error: "Audience size estimate is required" }, { status: 400 });
    }

    if (!promotePlan || typeof promotePlan !== "string" || promotePlan.trim().length < 10) {
      return NextResponse.json({ error: "Please share how you plan to promote Vibe44" }, { status: 400 });
    }

    if (!vibe44Explanation || typeof vibe44Explanation !== "string" || vibe44Explanation.trim().length < 10) {
      return NextResponse.json({ error: "Please provide a one-sentence explanation of Vibe44" }, { status: 400 });
    }

    if (!promotedBefore) {
      return NextResponse.json({ error: "Please answer if you have promoted software before" }, { status: 400 });
    }

    if (!agreement || !Array.isArray(agreement) || agreement.length !== 5 || !agreement.every(Boolean)) {
      return NextResponse.json({ error: "You must agree to all terms in the Partner Agreement" }, { status: 400 });
    }

    // ── Notion credentials ──────────────────────────────────────────
    const token = process.env.NOTION_API_TOKEN;
    const dbId = process.env.NOTION_PARTNERS_DB_ID;

    if (!token || !dbId) {
      console.error("[partners] Notion credentials missing from environment");
      return NextResponse.json({ error: "Notion configuration missing on server" }, { status: 500 });
    }

    // Format fields for DB properties
    const audienceStr = audience.join(", ");
    const channelsStr = promoteChannels.join(", ");
    const agreementStr = "Agreed to all terms";

    console.log(`[partners] Forwarding submission for ${name} to Notion Database`);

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
          "Full Name": {
            title: [{ text: { content: name.trim() } }],
          },
          Email: {
            email: email.trim(),
          },
          Subject: {
            rich_text: [{ text: { content: `Partner Application: ${name.trim()} (${brandName.trim()})` } }],
          },
          "Brand Name": {
            rich_text: [{ text: { content: brandName.trim() } }],
          },
          Website: {
            url: website.trim(),
          },
          Description: {
            rich_text: [{ text: { content: description } }],
          },
          Audience: {
            rich_text: [{ text: { content: audienceStr } }],
          },
          "Promote Channels": {
            rich_text: [{ text: { content: channelsStr } }],
          },
          "Channel Links": {
            rich_text: [{ text: { content: channelLinks.trim() } }],
          },
          "Audience Size": {
            rich_text: [{ text: { content: audienceSize } }],
          },
          "Promote Plan": {
            rich_text: [{ text: { content: promotePlan.trim() } }],
          },
          "Vibe44 Explanation": {
            rich_text: [{ text: { content: vibe44Explanation.trim() } }],
          },
          "Promoted Before": {
            rich_text: [{ text: { content: promotedBefore } }],
          },
          "Promotion Examples": {
            rich_text: [{ text: { content: promotionExamples.trim() } }],
          },
          Agreement: {
            rich_text: [{ text: { content: agreementStr } }],
          },
          "Anything Else": {
            rich_text: [{ text: { content: anythingElse.trim() } }],
          },
          Status: {
            status: { name: "New" },
          },
        },
        children: [
          {
            object: "block",
            type: "heading_1",
            heading_1: {
              rich_text: [{ text: { content: "Vibe44 Partner Application" } }],
            },
          },
          {
            object: "block",
            type: "paragraph",
            paragraph: {
              rich_text: [
                {
                  text: {
                    content: `New application submitted on ${new Date().toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}.`,
                  },
                },
              ],
            },
          },
          {
            object: "block",
            type: "divider",
            divider: {},
          },
          // SECTION 1
          {
            object: "block",
            type: "heading_2",
            heading_2: {
              rich_text: [{ text: { content: "1. Contact & Brand Info" } }],
            },
          },
          {
            object: "block",
            type: "bulleted_list_item",
            bulleted_list_item: {
              rich_text: [
                { text: { content: "Name: " }, annotations: { color: "gray" } },
                { text: { content: name.trim() }, annotations: { bold: true } },
              ],
            },
          },
          {
            object: "block",
            type: "bulleted_list_item",
            bulleted_list_item: {
              rich_text: [
                { text: { content: "Email: " }, annotations: { color: "gray" } },
                { text: { content: email.trim() }, annotations: { bold: true } },
              ],
            },
          },
          {
            object: "block",
            type: "bulleted_list_item",
            bulleted_list_item: {
              rich_text: [
                { text: { content: "Brand / Company Name: " }, annotations: { color: "gray" } },
                { text: { content: brandName.trim() }, annotations: { bold: true } },
              ],
            },
          },
          {
            object: "block",
            type: "bulleted_list_item",
            bulleted_list_item: {
              rich_text: [
                { text: { content: "Website / Profile URL: " }, annotations: { color: "gray" } },
                { text: { content: website.trim() }, annotations: { bold: true, code: true } },
              ],
            },
          },
          // SECTION 2
          {
            object: "block",
            type: "heading_2",
            heading_2: {
              rich_text: [{ text: { content: "2. Profile & Audience Profile" } }],
            },
          },
          {
            object: "block",
            type: "bulleted_list_item",
            bulleted_list_item: {
              rich_text: [
                { text: { content: "Described as: " }, annotations: { color: "gray" } },
                { text: { content: description } },
              ],
            },
          },
          {
            object: "block",
            type: "bulleted_list_item",
            bulleted_list_item: {
              rich_text: [
                { text: { content: "Audience Focus: " }, annotations: { color: "gray" } },
                { text: { content: audienceStr } },
              ],
            },
          },
          {
            object: "block",
            type: "bulleted_list_item",
            bulleted_list_item: {
              rich_text: [
                { text: { content: "Channels to Promote: " }, annotations: { color: "gray" } },
                { text: { content: channelsStr } },
              ],
            },
          },
          {
            object: "block",
            type: "bulleted_list_item",
            bulleted_list_item: {
              rich_text: [
                { text: { content: "Audience Size: " }, annotations: { color: "gray" } },
                { text: { content: audienceSize }, annotations: { bold: true } },
              ],
            },
          },
          {
            object: "block",
            type: "paragraph",
            paragraph: {
              rich_text: [
                { text: { content: "Channel details & links:" }, annotations: { bold: true } },
              ],
            },
          },
          {
            object: "block",
            type: "paragraph",
            paragraph: {
              rich_text: [
                { text: { content: channelLinks.trim() } },
              ],
            },
          },
          // SECTION 3
          {
            object: "block",
            type: "heading_2",
            heading_2: {
              rich_text: [{ text: { content: "3. Strategy & Past Campaigns" } }],
            },
          },
          {
            object: "block",
            type: "paragraph",
            paragraph: {
              rich_text: [
                { text: { content: "Promotion strategy:" }, annotations: { bold: true } },
              ],
            },
          },
          {
            object: "block",
            type: "paragraph",
            paragraph: {
              rich_text: [
                { text: { content: promotePlan.trim() } },
              ],
            },
          },
          {
            object: "block",
            type: "paragraph",
            paragraph: {
              rich_text: [
                { text: { content: "Vibe44 one-sentence pitch:" }, annotations: { bold: true } },
              ],
            },
          },
          {
            object: "block",
            type: "paragraph",
            paragraph: {
              rich_text: [
                { text: { content: vibe44Explanation.trim() }, annotations: { italic: true } },
              ],
            },
          },
          {
            object: "block",
            type: "bulleted_list_item",
            bulleted_list_item: {
              rich_text: [
                { text: { content: "Has promoted software before: " }, annotations: { color: "gray" } },
                { text: { content: promotedBefore }, annotations: { bold: true } },
              ],
            },
          },
          ...(promotionExamples.trim()
            ? [
                {
                  object: "block",
                  type: "paragraph",
                  paragraph: {
                    rich_text: [
                      { text: { content: "Past examples / results:" }, annotations: { bold: true } },
                    ],
                  },
                },
                {
                  object: "block",
                  type: "paragraph",
                  paragraph: {
                    rich_text: [{ text: { content: promotionExamples.trim() } }],
                  },
                },
              ]
            : []),
          // SECTION 4
          {
            object: "block",
            type: "heading_2",
            heading_2: {
              rich_text: [{ text: { content: "4. Agreements & Notes" } }],
            },
          },
          {
            object: "block",
            type: "callout",
            callout: {
              rich_text: [
                {
                  text: { content: "Applicant agreed to all 5 requirements in the Partner Agreement checklist." },
                  annotations: { bold: true },
                },
              ],
              icon: { emoji: "✅" },
            },
          },
          ...(anythingElse.trim()
            ? [
                {
                  object: "block",
                  type: "paragraph",
                  paragraph: {
                    rich_text: [
                      { text: { content: "Anything else to know:" }, annotations: { bold: true } },
                    ],
                  },
                },
                {
                  object: "block",
                  type: "paragraph",
                  paragraph: {
                    rich_text: [{ text: { content: anythingElse.trim() } }],
                  },
                },
              ]
            : []),
        ],
      }),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error("[partners] Notion API error details:", res.status, body);
      return NextResponse.json({ error: "Failed to submit page to Notion" }, { status: 500 });
    }

    console.log("[partners] Submission successfully synced with Notion Database!");

    // ── Resend Contact Addition ──────────────────────────────────────
    const resendApiKey = process.env.RESEND_API_KEY;
    const partnersAudienceId = process.env.RESEND_PARTNERS_AUDIENCE_ID;

    if (resendApiKey && partnersAudienceId) {
      try {
        console.log(`[partners] Attempting to add email ${email.trim()} to Resend segment`);
        const resend = new Resend(resendApiKey);
        
        // Parse firstName and lastName from Full Name
        const nameParts = name.trim().split(/\s+/);
        const firstName = nameParts[0] || "";
        const lastName = nameParts.slice(1).join(" ") || "";

        const { data: resendData, error: resendError } = await resend.contacts.create({
          email: email.trim(),
          firstName,
          lastName,
          unsubscribed: false,
          audienceId: partnersAudienceId,
        });

        if (resendError) {
          console.warn("[partners] Resend Contacts API error:", resendError.message);
        } else {
          console.log("[partners] Contact successfully added to Resend Partners Audience:", resendData);
        }
      } catch (err) {
        console.error("[partners] Resend exception occurred:", err);
      }
    } else {
      console.warn("[partners] Resend API Key or Partners Audience ID missing in environment variables");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[partners] Internal Server Error:", error);
    return NextResponse.json({ error: "An unexpected server error occurred" }, { status: 500 });
  }
}
