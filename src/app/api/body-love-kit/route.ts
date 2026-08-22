import { NextResponse } from "next/server";

type Payload = {
  email?: string;
  name?: string;
};

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = body.email?.trim();
  const name = body.name?.trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (!name || name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your name." },
      { status: 400 },
    );
  }

  const webhook = process.env.BODY_LOVE_KIT_WEBHOOK_URL;
  const formspree = process.env.FORMSPREE_ENDPOINT;

  try {
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name,
          source: "katshakti-homepage-body-love-kit",
        }),
      });
      if (!res.ok) throw new Error("Webhook failed");
    } else if (formspree) {
      const res = await fetch(formspree, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, name, _subject: "Body Love Kit signup" }),
      });
      if (!res.ok) throw new Error("Formspree failed");
    } else {
      // Staging-safe fallback so the UI works before ESP credentials are added.
      console.log("[Body Love Kit signup]", { name, email });
    }

    return NextResponse.json({
      ok: true,
      message:
        "You’re in! Check your inbox for the Body Love Kit shortly.",
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "We couldn’t complete your signup right now. Please try again shortly.",
      },
      { status: 502 },
    );
  }
}
