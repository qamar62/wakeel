import { NextResponse } from "next/server";
import { esc, leadInbox, mailConfigured, mailer, mailFrom } from "@/lib/server/mail";
import { site } from "@/lib/site";

// Receives the audit / contact form.
// 1. Emails the lead to LEAD_TO_EMAIL (default info@qaam.work) over SMTP.
// 2. Sends the visitor a short confirmation if they left an email address.
// 3. Optionally POSTs the lead as JSON to AUDIT_WEBHOOK_URL (n8n, CRM...).
// Errors return a `code` so the form shows the message in the visitor's language.

export const runtime = "nodejs";

const clean = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Basic protection against floods: 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const ATTR_KEYS = [
  "landing",
  "referrer",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
];

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ code: "bad_request", error: "The form data could not be read." }, { status: 400 });
  }

  // Bots fill the hidden field; pretend success.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  const ip = (req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for") || "").split(",")[0].trim();
  if (ip && limited(ip)) {
    return NextResponse.json({ code: "rate_limited", error: "Too many requests. Try again in a few minutes." }, { status: 429 });
  }

  const attrIn = (body.attribution && typeof body.attribution === "object" ? body.attribution : {}) as Record<string, unknown>;
  const attribution: Record<string, string> = {};
  for (const k of ATTR_KEYS) {
    const v = clean(attrIn[k], 300);
    if (v) attribution[k] = v;
  }

  const lead = {
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    phone: clean(body.phone, 30),
    email: clean(body.email, 160),
    industry: clean(body.industry, 60),
    interest: clean(body.interest, 80),
    message: clean(body.message, 2000),
    page: clean(body.page, 200),
    language: clean(body.lang, 5) === "ar" ? "ar" : "en", // reply to the lead in this language
    country: req.headers.get("cf-ipcountry") || "",
    receivedAt: new Date().toISOString(),
    source: "website-form",
    attribution,
  };

  if (!lead.name || !lead.company || !lead.phone) {
    return NextResponse.json({ code: "missing", error: "Add your name, company and WhatsApp number." }, { status: 422 });
  }
  if (!/^[+0-9 ()-]{8,20}$/.test(lead.phone)) {
    return NextResponse.json(
      { code: "phone", error: "Check the WhatsApp number format, for example +971 50 000 0000." },
      { status: 422 },
    );
  }
  if (lead.email && !EMAIL_RE.test(lead.email)) {
    return NextResponse.json({ code: "email", error: "Check the email address." }, { status: 422 });
  }

  const tasks: { name: string; run: () => Promise<unknown> }[] = [];
  if (mailConfigured()) tasks.push({ name: "email", run: () => sendLeadEmail(lead) });
  const hook = process.env.AUDIT_WEBHOOK_URL;
  if (hook) {
    tasks.push({
      name: "webhook",
      run: async () => {
        const r = await fetch(hook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(lead),
          signal: AbortSignal.timeout(8000),
        });
        if (!r.ok) throw new Error(`Webhook responded ${r.status}`);
      },
    });
  }

  if (tasks.length === 0) {
    console.warn("[lead] no SMTP or webhook configured; lead only logged", lead);
    return NextResponse.json({ ok: true });
  }

  const results = await Promise.allSettled(tasks.map((t) => t.run()));
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[lead] ${tasks[i].name} failed`, r.reason);
  });
  // The lead is safe if at least one channel received it.
  if (!results.some((r) => r.status === "fulfilled")) {
    console.error("[lead] LOST LEAD, all channels failed", lead);
    return NextResponse.json({ code: "send_failed", error: "The request could not be sent right now." }, { status: 502 });
  }

  // Confirmation to the visitor never blocks the response.
  if (lead.email && mailConfigured() && process.env.LEAD_AUTO_REPLY !== "false") {
    sendAutoReply(lead).catch((e) => console.error("[lead] auto-reply failed", e));
  }

  return NextResponse.json({ ok: true });
}

type Lead = {
  name: string;
  company: string;
  phone: string;
  email: string;
  industry: string;
  interest: string;
  message: string;
  page: string;
  language: string;
  country: string;
  receivedAt: string;
  attribution: Record<string, string>;
};

async function sendLeadEmail(lead: Lead) {
  const wa = `https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`;
  const when = new Date(lead.receivedAt).toLocaleString("en-GB", { timeZone: "Asia/Dubai" });
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Company", lead.company],
    ["WhatsApp", lead.phone],
    ["Email", lead.email || "-"],
    ["Industry", lead.industry || "-"],
    ["Needs", lead.interest || "-"],
    ["Message", lead.message || "-"],
    ["Language", lead.language === "ar" ? "Arabic" : "English"],
    ["Form page", lead.page || "-"],
    ["Country", lead.country || "-"],
    ["Received", `${when} (Dubai)`],
    ...Object.entries(lead.attribution).map(([k, v]) => [k, v] as [string, string]),
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nReply on WhatsApp: ${wa}`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#17332f">
<h2 style="margin:0 0 12px">New website lead</h2>
<p style="margin:0 0 16px"><a href="${wa}" style="background:#3dbe98;color:#0b2e26;padding:10px 16px;border-radius:20px;text-decoration:none;font-weight:bold">Reply on WhatsApp</a></p>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="color:#586d68;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("")}</table></div>`;

  await mailer().sendMail({
    from: mailFrom(),
    to: leadInbox(),
    replyTo: lead.email || undefined,
    subject: `New lead: ${lead.company} (${lead.interest || "website"})`,
    text,
    html,
  });
}

async function sendAutoReply(lead: Lead) {
  const wa = `https://wa.me/${site.whatsapp}`;
  const ar = lead.language === "ar";
  const subject = ar ? "استلمنا طلبك - وكيل" : "We received your request - Wakeel";
  const text = ar
    ? `مرحبًا ${lead.name}،\n\nشكرًا لتواصلك مع وكيل. استلمنا طلبك وسنراسلك على واتساب خلال يوم عمل واحد لتحديد موعد التقييم المجاني.\n\nإذا كان الأمر عاجلًا، راسلنا مباشرة: ${wa}\n\nفريق وكيل\n${site.url}`
    : `Hi ${lead.name},\n\nThanks for contacting Wakeel. We've received your request and will message you on WhatsApp within one business day to arrange your free audit.\n\nIf it's urgent, message us directly: ${wa}\n\nThe Wakeel team\n${site.url}`;
  const html = `<div dir="${ar ? "rtl" : "ltr"}" style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#17332f">${text
    .split("\n")
    .map((l) => esc(l))
    .join("<br>")}</div>`;
  await mailer().sendMail({ from: mailFrom(), to: lead.email, replyTo: leadInbox(), subject, text, html });
}
