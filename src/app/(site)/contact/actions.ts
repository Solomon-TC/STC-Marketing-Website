"use server";

import { Resend } from "resend";

export type ContactPayload = {
  interest: string;
  message: string;
  name: string;
  business: string;
  email: string;
  phone: string;
  /** Honeypot. Real visitors never see or fill this field. */
  company: string;
};

/** `invalid` means the visitor should fix their input; otherwise sending failed on our side. */
export type ContactResult = { ok: true } | { ok: false; invalid: boolean; message: string };

const clip = (v: unknown, max = 300) => String(v ?? "").trim().slice(0, max);

export async function submitContact(form: ContactPayload): Promise<ContactResult> {
  // Bots fill every field they find. Pretend it worked and send nothing.
  if (clip(form.company)) return { ok: true };

  const name = clip(form.name, 120);
  const business = clip(form.business, 160);
  const email = clip(form.email, 200);
  const phone = clip(form.phone, 40);
  const interest = clip(form.interest, 80);
  const message = clip(form.message, 5000);

  if (!name || !/^\S+@\S+\.\S+$/.test(email) || phone.replace(/\D/g, "").length < 10 || !message) {
    return { ok: false, invalid: true, message: "Please double-check your name, email, and phone number." };
  }

  try {
    // Created per call: the SDK throws on a missing key, and that should come
    // back as a normal failure rather than crash the module on import.
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: "STC Marketing <contact@stcmarketingco.com>",
      to: "stcmarketingco@gmail.com",
      replyTo: email,
      subject: `New inquiry from ${name}${business ? ` — ${business}` : ""}`,
      text: [
        `Name: ${name}`,
        `Business: ${business || "—"}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Interested in: ${interest || "—"}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
    });
    if (error) throw error;
    return { ok: true };
  } catch (err) {
    console.error("Contact email failed:", err);
    return { ok: false, invalid: false, message: "We couldn't send your message just now." };
  }
}
