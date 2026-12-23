"use client";

import { useState } from "react";
import Link from "next/link";
import { forms } from "@/lib/enquiries";

export default function EnquiryForm({ kind, topic }) {
  const [status, setStatus] = useState("idle");
  const volunteer = kind === "volunteer";
  async function submit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...data }),
      });
      setStatus(response.ok ? "sent" : response.status === 400 ? "invalid" : "error");
    } catch {
      setStatus("error");
    }
  }

  return <section className="mx-auto max-w-4xl rounded-[2rem] bg-white p-6 shadow-xl shadow-stone-900/5 md:p-12">
    <h2 className="mb-4 text-2xl font-bold">{volunteer ? "Volunteer application" : "Send us a message"}</h2>
    {status === "sent" ? <p role="status">Thank you! Your {volunteer ? "application" : "message"} has been sent to our team.</p> :
      <form onSubmit={submit} className="grid gap-6 sm:grid-cols-2">
        <p className="text-sm leading-6 text-stone-600 sm:col-span-2">Please leave out children’s personal details, passwords and payment information. If you’re under 18, ask a parent or guardian to contact us for you.</p>
        <input hidden name="website" autoComplete="off" />
        {forms[kind].map(({name, label, options, max, optional, type, autoComplete}) => {
          const props = {
            name, required: !optional,
            className: "mt-2 block w-full rounded-xl border border-stone-300 bg-stone-50 p-3 text-base font-normal outline-amber-600",
          };
          return <label key={name} className={`text-sm font-bold ${name === "message" ? "sm:col-span-2" : ""}`}>
            {label}
            {options ? <select {...props} defaultValue={name === "topic" && options.includes(topic) ? topic : ""}>
              <option disabled value="">Choose an option</option>
              {options.map(item => <option key={item}>{item}</option>)}
            </select> : name === "message" ? <textarea {...props} maxLength={max} rows={5}/> :
              <input {...props} type={type || "text"} maxLength={max} autoComplete={autoComplete}/>}
          </label>;
        })}
        <label className="flex items-start gap-3 text-sm leading-6 sm:col-span-2">
          <input type="checkbox" required name="consent" className="mt-1 size-4 shrink-0 accent-amber-600"/>
          <span>I agree to The Young Millionaire using my details to handle this {volunteer ? "application" : "enquiry"} and contact me as described in the <Link href="/privacy" target="_blank" className="underline">Privacy Policy</Link>.</span>
        </label>
        <button disabled={status === "sending"} className="w-fit cursor-pointer rounded-full bg-amber-300 px-8 py-4 font-bold hover:bg-amber-400 disabled:opacity-60 sm:col-span-2">
          {status === "sending" ? "Sending…" : volunteer ? "Submit application" : "Send message"}
        </button>
        {["invalid","error"].includes(status) && <p role="alert" className="text-red-800 sm:col-span-2">{status === "invalid" ? "Check your email and fill in all required fields." : "We couldn’t confirm delivery. Please try again later or reach us via the social links below."}</p>}
      </form>}
  </section>;
}
