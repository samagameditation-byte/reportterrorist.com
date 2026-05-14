import { Resend } from "resend";

let _resend: Resend | null = null;

function getResend(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY);
  }
  return _resend;
}

interface EmailParams {
  to: string;
  subject: string;
  text: string;
}

export async function sendEmail({ to, subject, text }: EmailParams) {
  const resend = getResend();
  if (!resend) {
    console.log(`[EMAIL SKIPPED — no API key] To: ${to}, Subject: ${subject}`);
    return;
  }

  await resend.emails.send({
    from: "ReportTerrorist.com <reports@reportterrorist.com>",
    to,
    subject,
    text,
  });
}
