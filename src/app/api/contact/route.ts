import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";
import { site } from "@/data/site";

const maxBytes = 16 * 1024;

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return NextResponse.json({ error: "Open the contact form on this site to send a message." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return NextResponse.json({ error: "Send the message as JSON." }, { status: 415 });
  }

  const reader = request.body?.getReader();
  if (!reader) return NextResponse.json({ error: "Message body is missing." }, { status: 400 });
  const decoder = new TextDecoder();
  let body = "";
  let size = 0;
  let raw: unknown;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return NextResponse.json({ error: "The message is too long." }, { status: 413 });
      }
      body += decoder.decode(value, { stream: true });
    }
    raw = JSON.parse(body + decoder.decode());
  } catch {
    return NextResponse.json({ error: "The request could not be read." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) return NextResponse.json({ error: "Check the name, email, and message." }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (!apiKey || !from || !to) {
    return NextResponse.json({ error: "The contact form is awaiting email setup." }, { status: 503 });
  }

  const { name, email, message } = parsed.data;
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from, to, replyTo: email,
      subject: "New message for Deekshith J",
      text: `From ${name} <${email}>\n\n${message}`,
    });
    if (error) return NextResponse.json({ error: "Delivery failed. Please try again or send an email directly." }, { status: 502 });
  } catch {
    return NextResponse.json({ error: "Delivery failed. Please try again or send an email directly." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
