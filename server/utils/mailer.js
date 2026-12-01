import nodemailer from "nodemailer";

async function sendWithResend({ apiKey, to, name, email, message }) {
  const from = (process.env.RESEND_FROM || "Portfolio Contact <onboarding@resend.dev>").trim();

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New Portfolio Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: system-ui, sans-serif; line-height: 1.6; color: #111;">
          <h2 style="margin-bottom: 12px;">New Portfolio Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
          <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;" />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Resend API error (${res.status}): ${body}`);
  }
}

async function sendViaPort({ host, port, secure, user, pass, to, name, email, message }) {
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure,
    family: 4,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${user}>`,
    to,
    replyTo: email,
    subject: `New Portfolio Message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: system-ui, sans-serif; line-height: 1.6; color: #111;">
        <h2 style="margin-bottom: 12px;">New Portfolio Message</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
        <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    `,
  });
}

export async function sendContactNotification({ name, email, message }) {
  const resendKey = (process.env.RESEND_API_KEY || "").trim();
  const user = (process.env.EMAIL_USER || "").trim();
  const pass = (process.env.EMAIL_PASS || "").replace(/\s+/g, "");
  const to = (process.env.NOTIFY_EMAIL || user || "sayanthsajeev363@gmail.com").trim().toLowerCase();

  // Prefer HTTPS-based Resend API (works on Render free tier where SMTP ports are blocked)
  if (resendKey) {
    await sendWithResend({ apiKey: resendKey, to, name, email, message });
    return { sent: true };
  }

  if (!user || !pass || !to) {
    console.warn("RESEND_API_KEY / EMAIL_USER / EMAIL_PASS not configured; skipping email.");
    return { sent: false, reason: "Set RESEND_API_KEY on Render to send emails." };
  }

  try {
    await sendViaPort({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      user,
      pass,
      to,
      name,
      email,
      message,
    });
    return { sent: true };
  } catch (err465) {
    console.warn("SMTP port 465 failed, retrying port 587:", err465.message);
    await sendViaPort({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      user,
      pass,
      to,
      name,
      email,
      message,
    });
    return { sent: true };
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
