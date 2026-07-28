"use client";

import { useId, useState } from "react";
import { toast, Toaster } from "sonner";

// `areas` is passed in from the Server Component parent so this Client Component
// never imports the heavy AREAS dataset (which carries every area's body copy).
export function ContactForm({ areas }: { areas: string[] }) {
  const [loading, setLoading] = useState(false);
  const uid = useId();
  const areaId = `${uid}-area`;
  const messageId = `${uid}-message`;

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
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-4 md:grid-cols-2">
        <Field id={`${uid}-name`} label="Name" name="name" required placeholder="Your full name" />
        <Field id={`${uid}-phone`} label="Phone" name="phone" required type="tel" placeholder="+971 ..." />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field id={`${uid}-email`} label="Email" name="email" required type="email" placeholder="you@example.com" />
        <div className="flex flex-col gap-1.5">
          <label htmlFor={areaId} className="text-sm font-medium text-foreground">Area</label>
          <select
            id={areaId}
            name="area"
            required
            aria-required="true"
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
        <label htmlFor={messageId} className="text-sm font-medium text-foreground">Message</label>
        <textarea
          id={messageId}
          name="message"
          required
          aria-required="true"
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
  id, label, name, type = "text", placeholder, required,
}: { id: string; label: string; name: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        aria-required={required || undefined}
        placeholder={placeholder}
        maxLength={200}
        className="h-11 rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition focus:ring-2"
      />
    </div>
  );
}
