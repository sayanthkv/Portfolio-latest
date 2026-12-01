import express from "express";
import { ContactMessage } from "../models/ContactMessage.js";
import { sendContactNotification } from "../utils/mailer.js";

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post("/", async (req, res, next) => {
  try {
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
    const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: "Please provide a valid email address." });
    }

    const saved = await ContactMessage.create({ name, email, message });

    let emailSent = false;
    let emailError = null;
    try {
      const result = await sendContactNotification({ name, email, message });
      emailSent = Boolean(result?.sent);
      if (!emailSent && result?.reason) {
        emailError = result.reason;
      }
    } catch (mailErr) {
      emailError = mailErr.message;
      console.error("Failed to send contact email notification:", mailErr);
    }

    return res.status(201).json({
      ok: true,
      id: saved._id,
      emailSent,
      ...(emailError ? { emailError } : {}),
      message: "Message received. Thank you for reaching out!",
    });
  } catch (err) {
    next(err);
  }
});

export default router;
