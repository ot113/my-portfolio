import type { NextApiRequest, NextApiResponse } from 'next';
import { Resend } from 'resend';

const SEND_FAILED = 'Your message could not be sent. Please try again later or reach me on LinkedIn.';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_EMAIL;
    if (!apiKey || !to) {
        console.error('Contact form is not configured: set RESEND_API_KEY and CONTACT_EMAIL');
        return res.status(500).json({ message: SEND_FAILED });
    }

    try {
        // Resend reports a rejected email in `error` instead of throwing
        const { error } = await new Resend(apiKey).emails.send({
            from: 'Portfolio Contact <onboarding@resend.dev>',
            to,
            subject: `[Portfolio] ${subject}`,
            replyTo: email,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        });

        if (error) {
            console.error('Resend rejected the email:', error);
            return res.status(502).json({ message: SEND_FAILED });
        }
        return res.status(200).json({ message: 'Sent' });
    } catch (error: unknown) {
        console.error('Resend Error:', error);
        return res.status(500).json({ message: SEND_FAILED });
    }
}
