function getResend() {
  if (!process.env.RESEND_API_KEY) {
    return null;
  }
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { Resend } = require("resend");
  return new Resend(process.env.RESEND_API_KEY);
}

const FROM = process.env.RESEND_FROM_EMAIL || "noreply@raahizeera.com";
const ADMIN = process.env.ADMIN_EMAIL || "admin@raahizeera.com";

async function sendEmail(opts: { to: string; subject: string; html: string }) {
  const resend = getResend();
  if (!resend) {
    console.log("[email stub] Would send:", opts.subject, "to", opts.to);
    return;
  }
  await resend.emails.send({ from: FROM, ...opts });
}

export async function sendContactNotification(data: {
  name: string; email: string; phone?: string; subject?: string; message: string;
}) {
  await sendEmail({
    to: ADMIN,
    subject: `New Contact: ${data.subject || "General Enquiry"} — ${data.name}`,
    html: `<h2>New Contact Form Submission</h2><p><strong>Name:</strong> ${data.name}</p><p><strong>Email:</strong> ${data.email}</p>${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ""}<p><strong>Message:</strong></p><p>${data.message}</p>`,
  });
}

export async function sendDistributorNotification(data: {
  name: string; email: string; company: string; territory: string;
}) {
  await sendEmail({
    to: ADMIN,
    subject: `New Distributor Application — ${data.company}`,
    html: `<h2>New Distributor Application</h2><p><strong>Name:</strong> ${data.name}</p><p><strong>Company:</strong> ${data.company}</p><p><strong>Territory:</strong> ${data.territory}</p>`,
  });
  await sendEmail({
    to: data.email,
    subject: "Distributor Application Received — Raahi Zeera",
    html: `<h2>Thank you for your interest!</h2><p>Dear ${data.name},</p><p>We have received your distributor application. Our team will contact you within 48 hours.</p><p>Best regards,<br/>Raahi Zeera Team</p>`,
  });
}

export async function sendRetailerNotification(data: {
  name: string; email: string; shopName: string;
}) {
  await sendEmail({
    to: ADMIN,
    subject: `New Retailer Application — ${data.shopName}`,
    html: `<h2>New Retailer Application</h2><p><strong>Name:</strong> ${data.name}</p><p><strong>Shop:</strong> ${data.shopName}</p>`,
  });
  await sendEmail({
    to: data.email,
    subject: "Retailer Application Received — Raahi Zeera",
    html: `<h2>Thank you for partnering with us!</h2><p>Dear ${data.name},</p><p>Our retail team will connect with you shortly.</p><p>Best regards,<br/>Raahi Zeera Team</p>`,
  });
}

export async function sendCareerNotification(data: {
  name: string; email: string; careerId: string;
}) {
  await sendEmail({
    to: data.email,
    subject: "Job Application Received — Raahi Zeera",
    html: `<h2>Application Received!</h2><p>Dear ${data.name},</p><p>Thank you for applying at Raahi Zeera. We will review your application and get back to you soon.</p>`,
  });
}

export async function sendPasswordResetEmail(email: string, token: string) {
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL || "https://raahizeera.com"}/reset-password?token=${token}`;
  await sendEmail({
    to: email,
    subject: "Reset Your Password — Raahi Zeera",
    html: `<h2>Password Reset</h2><p><a href="${resetUrl}">Click here to reset your password</a>. Expires in 1 hour.</p>`,
  });
}
