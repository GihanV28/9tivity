"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/lib/content";
import { site } from "@/lib/site";
import { productInterests } from "@/lib/work";
import { track } from "@/lib/track";

export default function LeadForm({ interest = "" }: { interest?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data: Record<string, string> = Object.fromEntries(
      [...new FormData(form)].map(([k, v]) => [k, String(v)]),
    );
    const q = new URLSearchParams(window.location.search);
    for (const k of ["utm_source", "utm_medium", "utm_campaign"]) data[k] = q.get(k) ?? "";
    data.page = window.location.pathname;
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("generate_lead", "Lead", { service: data.service });
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }

  return (
    <form className="frm" onSubmit={onSubmit}>
      <div className="frow">
        <label className="fg">Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
        <label className="fg">Email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      </div>
      <div className="frow">
        <label className="fg">Phone or WhatsApp<input name="phone" type="tel" maxLength={30} autoComplete="tel" /></label>
        <label className="fg">Website or social page<input name="website" maxLength={300} /></label>
      </div>
      <label className="fg">
        What do you need help with?
        <select name="service" defaultValue={interest}>
          <option value="">Not sure yet</option>
          {services.map((s) => <option key={s.slug}>{s.name}</option>)}
          {productInterests.map((p) => <option key={p}>{p}</option>)}
        </select>
      </label>
      <label className="fg">Your goal<textarea name="message" maxLength={2000} placeholder="For example: more direct bookings, more online orders" /></label>
      <input className="hp" name="company_fax" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn dark" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Request my growth check"}
      </button>
      <p role="status">
        {state === "sent" && "Thanks, we have your request."}
        {state === "failed" && (
          <>We couldn&apos;t send that. Please email <a href={`mailto:${site.email}`}>{site.email}</a>.</>
        )}
      </p>
    </form>
  );
}
