import { forms } from "../../../lib/enquiries.js";

const limits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  for (const [key, entry] of limits) {
    if (entry.until <= now) limits.delete(key);
  }
  const entry = limits.get(ip) ?? { count: 0, until: now + 60000 };
  limits.set(ip, entry);
  return ++entry.count > 5;
}

export async function POST(request) {
  const result = status => new Response(null, {status});
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return result(415);
  if (Number(request.headers.get("content-length")) > 24000) return result(413);
  const data = await request.json().catch(() => null);
  if (!data || !["contact","volunteer"].includes(data.kind) || data.website || data.consent !== "on") return result(400);

  const lines = [];
  for (const {name, label, options, optional, max} of forms[data.kind]) {
    const value = typeof data[name] === "string" ? data[name].trim() : "";
    if ((!optional && !value) || value.length > max || (options && !options.includes(value))) return result(400);
    if (name === "email" && !/^[^\s@<>,;:]+@[^\s@<>,;:]+\.[^\s@<>,;:]+$/.test(value)) return result(400);
    if (value) lines.push(label + "\n" + value);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim();
  if (ip && rateLimited(ip)) return result(429);
  const { RESEND_API_KEY, FORM_FROM_EMAIL, FORM_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !FORM_FROM_EMAIL || !FORM_TO_EMAIL) return result(503);
  const recipients = [...new Set(FORM_TO_EMAIL.split(",").map(email => email.trim()).filter(Boolean))];
  if (!recipients.length) return result(503);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + RESEND_API_KEY, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from: FORM_FROM_EMAIL,
        to: recipients,
        reply_to: data.email.trim(),
        subject: data.kind === "volunteer" ? "TYM volunteer application" : "TYM enquiry — " + data.topic.trim(),
        text: lines.join("\n\n"),
      }),
    });
    if (response.ok && (await response.json()).id) return result(204);
  } catch {
    // Keep credentials, provider responses and personal details out of logs.
  }
  return result(502);
}
