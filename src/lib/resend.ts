import { Resend } from "resend";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    throw new Error("RESEND_API_KEY is not configured");
  }
  return new Resend(key);
}

export async function sendContactEmail(data: {
  name: string;
  company?: string | null;
  email: string;
  phone: string;
  message: string;
}) {
  const resend = getResend();
  const from = process.env.CONTACT_FROM_EMAIL ?? "Expo Ghazipur <onboarding@resend.dev>";
  const to = process.env.CONTACT_TO_EMAIL ?? "admin@example.com";

  return resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `New contact message from ${data.name}`,
    html: `
      <h2>New Contact Message</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Company:</strong> ${data.company || "—"}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message.replace(/\n/g, "<br />")}</p>
    `,
  });
}

export async function sendExhibitorNotification(data: {
  company: string;
  owner: string;
  email: string;
  phone: string;
  industry: string;
  stallType: string;
}) {
  const resend = getResend();
  const from = process.env.CONTACT_FROM_EMAIL ?? "Expo Ghazipur <onboarding@resend.dev>";
  const to = process.env.CONTACT_TO_EMAIL ?? "admin@example.com";

  return resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `New exhibitor registration: ${data.company}`,
    html: `
      <h2>New Exhibitor Registration</h2>
      <p><strong>Company:</strong> ${data.company}</p>
      <p><strong>Owner:</strong> ${data.owner}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Industry:</strong> ${data.industry}</p>
      <p><strong>Stall Type:</strong> ${data.stallType}</p>
    `,
  });
}
