import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/enquiries/route.js";

const contact = {
  kind: "contact", name: "Test", email: "person@example.org",
  location: "Abuja", topic: "Partnership", message: "Workshop", consent: "on",
};
const volunteer = {
  ...contact, kind: "volunteer", role: "Mentoring", availability: "Fridays",
};

async function send(data, headers = {}) {
  const request = new Request("http://localhost/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(data),
  });
  return (await POST(request)).status;
}

test("validate enquiries and only acknowledge provider acceptance", async t => {
  delete process.env.RESEND_API_KEY;
  const calls = [];
  t.mock.method(globalThis, "fetch", async (_, options) => {
    calls.push(JSON.parse(options.body));
    return Response.json({ id: "accepted" });
  });
  assert.equal(await send(contact), 503);
  Object.assign(process.env, {
    RESEND_API_KEY: "test", FORM_FROM_EMAIL: "site@example.org", FORM_TO_EMAIL: "team@example.org",
  });
  for (const bad of [
    {consent: ""}, {website: "spam"}, {email: "bad"}, {message: " "},
    {topic: "Unknown"}, {message: "x".repeat(3001)}, {kind: "volunteer"},
  ]) assert.equal(await send({...contact, ...bad}), 400);
  assert.equal(calls.length, 0);
  for (const form of [contact, volunteer]) {
    assert.equal(await send({...form, to: "other@example.org"}), 204);
    assert.deepEqual(calls.at(-1).to, ["team@example.org"]);
    assert.equal(calls.at(-1).reply_to, form.email);
    assert.ok(calls.at(-1).text.includes(form.role || form.topic));
  }
  process.env.FORM_TO_EMAIL = "team@example.org, backup@example.org, team@example.org, ";
  for (const form of [contact, volunteer]) {
    assert.equal(await send(form), 204);
    assert.deepEqual(calls.at(-1).to, ["team@example.org", "backup@example.org"]);
    assert.equal(calls.at(-1).reply_to, form.email);
  }
  const headers = { "x-forwarded-for": "192.0.2.1" };
  for (let i=0; i<5; i++) assert.equal(await send(contact, headers), 204);
  assert.equal(await send(contact, headers), 429);
  globalThis.fetch.mock.mockImplementation(async () => new Response(null, {status: 401}));
  assert.equal(await send(volunteer), 502);
});
