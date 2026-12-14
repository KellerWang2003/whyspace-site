"use server"

import { FACTS } from "@/lib/facts"

// Request a demo (Keller, Dec 14): each request goes to support@whyspace.app (a Resend inbox) as an email from
// noreply@mail.whyspace.app, with Reply going to the person who asked. Sends through Resend's API with
// RESEND_API_KEY, a sending-only key for mail.whyspace.app, set in .env.local and on Vercel.

export type SendState = { sent: boolean; error?: string }

const FROM = "Whyspace <noreply@mail.whyspace.app>"
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const clip = (v: FormDataEntryValue | null, n = 300) => (typeof v === "string" ? v.trim().slice(0, n) : "")
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export async function requestDemo(_: SendState, data: FormData): Promise<SendState> {
  // A field people never see: a bot that fills it is told it worked, and nothing is sent.
  if (clip(data.get("website"))) return { sent: true }

  const name = clip(data.get("name"), 120)
  const email = clip(data.get("email"), 200)
  const size = clip(data.get("size"), 40)
  const tools = clip(data.get("tools"), 500)
  if (!name) return { sent: false, error: "Add your name." }
  if (!EMAIL.test(email)) return { sent: false, error: "Add your work email." }

  const key = process.env.RESEND_API_KEY
  const to = FACTS.email
  if (!key || !to) return { sent: false, error: `We couldn’t send that. Write to us at ${to ?? "our support address"} instead.` }

  const rows: [string, string][] = [
    ["Name", name],
    ["Work email", email],
    ["Team size", size || "Not given"],
    ["AI tools", tools || "Not given"],
  ]
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: [to],
      reply_to: email,
      subject: `Demo request from ${name}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<p>A demo request from whyspace.app.</p><table>${rows.map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#666">${k}</td><td style="padding:4px 0">${escape(v)}</td></tr>`).join("")}</table><p style="color:#666">Reply to this email to answer ${escape(name)}.</p>`,
    }),
  }).catch(() => null)
  if (!res?.ok) return { sent: false, error: `We couldn’t send that. Try again, or write to us at ${to}.` }
  return { sent: true }
}
