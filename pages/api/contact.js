import { Resend } from 'resend';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, email, description } = req.body || {};
  if (!name || !email || !description) return res.status(400).json({ error: 'Missing fields' });

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const CONTACT_TO = process.env.CONTACT_TO; // e.g. you@yourdomain.com
  const CONTACT_FROM = process.env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>';

  if (!RESEND_API_KEY || !CONTACT_TO) {
    return res.status(500).json({ error: 'Server not configured. Missing RESEND_API_KEY or CONTACT_TO.' });
  }

  try {
    const resend = new Resend(RESEND_API_KEY);
    await resend.emails.send({
      from: CONTACT_FROM,
      to: [CONTACT_TO],
      subject: `New message from ${name}`,
      reply_to: email,
      text: `From: ${name} <${email}>\n\n${description}`,
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Email failed' });
  }
}
