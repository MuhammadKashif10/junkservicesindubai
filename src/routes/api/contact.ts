import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import nodemailer from "nodemailer";

const Schema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(5).max(30),
  email: z.string().trim().email().max(200),
  area: z.string().trim().min(2).max(100),
  message: z.string().trim().min(5).max(1500),
  company: z.string().max(0).optional(), // honeypot
});

function escapeHtml(str: string) {
  return str.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON" }, { status: 400 });
        }

        const parsed = Schema.safeParse(body);
        if (!parsed.success) {
          return Response.json({ error: "Please fill in all fields correctly." }, { status: 400 });
        }
        const data = parsed.data;

        const user = process.env.EMAIL_USER;
        const pass = process.env.EMAIL_PASS;
        const admin = process.env.ADMIN_EMAIL || user;

        if (!user || !pass || !admin) {
          console.error("Email env vars not configured: EMAIL_USER / EMAIL_PASS / ADMIN_EMAIL");
          return Response.json(
            { error: "Email service not configured yet. Please WhatsApp us at +971 56 805 0326." },
            { status: 503 }
          );
        }

        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: { user, pass },
        });

        const html = `
          <h2>New junk removal quote request</h2>
          <table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">
            <tr><td><b>Name</b></td><td>${escapeHtml(data.name)}</td></tr>
            <tr><td><b>Phone</b></td><td>${escapeHtml(data.phone)}</td></tr>
            <tr><td><b>Email</b></td><td>${escapeHtml(data.email)}</td></tr>
            <tr><td><b>Area</b></td><td>${escapeHtml(data.area)}</td></tr>
            <tr><td valign="top"><b>Message</b></td><td>${escapeHtml(data.message).replace(/\n/g, "<br>")}</td></tr>
          </table>
        `;

        try {
          await transporter.sendMail({
            from: `"Junk Services Dubai" <${user}>`,
            to: admin,
            replyTo: data.email,
            subject: `New quote request from ${data.name} (${data.area})`,
            html,
            text: `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nArea: ${data.area}\n\nMessage:\n${data.message}`,
          });
          return Response.json({ ok: true });
        } catch (e) {
          console.error("sendMail failed", e);
          return Response.json({ error: "Could not send right now. Please WhatsApp us." }, { status: 500 });
        }
      },
    },
  },
});
