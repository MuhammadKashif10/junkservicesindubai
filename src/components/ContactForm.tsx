"use client";

import { useState } from "react";
import { toast, Toaster } from "sonner";

// `areas` is passed in from the Server Component parent so this Client Component
// never imports the heavy AREAS dataset (which carries every area's body copy).
export function ContactForm({ areas }: { areas: string[] }) {
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());
    // honeypot
    if ((payload as any).company) return;
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Failed to send. Please try WhatsApp.");
      toast.success("Thanks! We'll get back to you shortly.");
      form.reset();
    } catch (err: any) {
      toast.error(err?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
    <Toaster position="top-center" richColors />
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-border bg-card p-6 shadow-card md:p-8">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" name="name" required placeholder="Your full name" />
        <Field label="Phone" name="phone" required type="tel" placeholder="+971 ..." />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Email" name="email" required type="email" placeholder="you@example.com" />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-foreground">Area</label>
          <select
            name="area"
            required
            defaultValue=""
            className="h-11 rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition focus:ring-2"
          >
            <option value="" disabled>Select your area</option>
            {areas.map((a) => <option key={a} value={a}>{a}</option>)}
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-foreground">Message</label>
        <textarea
          name="message"
          required
          rows={4}
          minLength={5}
          maxLength={1500}
          placeholder="Tell us what you need removed..."
          className="rounded-xl border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none ring-ring transition focus:ring-2"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-soft transition hover:opacity-90 disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
    </>
  );
}

function Field({
  label, name, type = "text", placeholder, required,
}: { label: string; name: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-foreground">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        maxLength={200}
        className="h-11 rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition focus:ring-2"
      />
    </div>
  );
}
