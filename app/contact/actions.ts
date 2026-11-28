"use server";

import { Resend } from "resend";

type FieldName = "name" | "email" | "phone" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<FieldName, string>>;
  values?: Record<string, string>;
  services?: string[];
  firstName?: string;
};

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: a hidden field real people never fill. Bots do.
  if (formData.get("company_website")) return { status: "success", firstName: "there" };

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    website: String(formData.get("website") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };
  const services = formData.getAll("services").map(String);

  // Validate on the server: client checks can always be bypassed
  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
    errors.email = "Please enter a valid email, like you@brand.com.";
  if (values.phone && !/^[+\d][\d\s-]{7,}$/.test(values.phone))
    errors.phone = "That number looks too short. Include your country code.";
  if (values.message.length < 20)
    errors.message = "A couple of lines about your brand helps us reply properly.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values, services, message: "Please fix the highlighted fields." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return { status: "error", values, services, message: "The form isn't connected yet. Please message us on Instagram @cultreboat." };
  }

  try {
    // Created inside the function so the build never needs the key
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Cultre Boat website <onboarding@resend.dev>",
      to,
      replyTo: values.email, // hitting Reply goes straight to the enquirer
      subject: `New enquiry from ${values.name}`,
      text: [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `Phone: ${values.phone || "-"}`,
        `Brand / website: ${values.website || "-"}`,
        `Needs: ${services.join(", ") || "-"}`,
        "",
        values.message,
      ].join("\n"),
    });
    if (error) throw new Error(error.message);

    return { status: "success", firstName: values.name.split(" ")[0] };
  } catch {
    return {
      status: "error",
      values,
      services,
      message: "Sorry, that didn't send. Please try again, or message us on Instagram @cultreboat.",
    };
  }
}