import nodemailer from "nodemailer";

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
  const user = (process.env.EMAIL_USER || "").trim();
  const pass = (process.env.EMAIL_PASS || "").replace(/\s+/g, "");
  const to = (process.env.NOTIFY_EMAIL || user).trim();

  if (!user || !pass || !to) {
    console.warn("EMAIL_USER / EMAIL_PASS not configured; skipping email notification.");
    return { sent: false, reason: "EMAIL_USER or EMAIL_PASS is not set on the server." };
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
