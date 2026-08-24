import { Resend } from 'resend';
import type { ValidatedLead } from './validation';

function buildNotificationHtml(lead: ValidatedLead, submittedAt: string) {
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #EFE5D4;color:#8C6E3F;font:600 13px Inter,Arial,sans-serif;letter-spacing:.04em;text-transform:uppercase;width:140px;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #EFE5D4;color:#2B2825;font:400 15px Inter,Arial,sans-serif;">${value}</td>
    </tr>`;

  return `
  <div style="background:#FAF7F1;padding:32px 16px;font-family:Inter,Arial,sans-serif;">
    <div style="max-width:520px;margin:0 auto;background:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #EFE5D4;">
      <div style="background:#2B2825;padding:24px 28px;">
        <p style="margin:0;color:#CBAA76;font:600 12px Inter,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;">New TikTok Real Estate Lead</p>
        <h1 style="margin:6px 0 0;color:#FAF7F1;font:600 22px Georgia,serif;">${lead.fullName}</h1>
      </div>
      <div style="padding:24px 28px;">
        <table style="width:100%;border-collapse:collapse;">
          ${row('Name', lead.fullName)}
          ${row('Phone', `<a href="tel:${lead.phone.replace(/\D/g, '')}" style="color:#B08D57;text-decoration:none;">${lead.phone}</a>`)}
          ${row('Email', `<a href="mailto:${lead.email}" style="color:#B08D57;text-decoration:none;">${lead.email}</a>`)}
          ${row('Source', 'TikTok Paid Ad')}
          ${lead.campaign ? row('Campaign', lead.campaign) : ''}
          ${lead.utmSource ? row('UTM Source', lead.utmSource) : ''}
          ${lead.utmCampaign ? row('UTM Campaign', lead.utmCampaign) : ''}
          ${row('Submitted', submittedAt)}
        </table>
      </div>
    </div>
  </div>`;
}

export async function sendLeadNotificationEmail(
  lead: ValidatedLead,
  submittedAt: string
) {
  const apiKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.LEAD_NOTIFICATION_EMAIL;
  const fromAddress = process.env.LEAD_NOTIFICATION_FROM || 'leads@yourdomain.com';

  if (!apiKey || !notifyTo) {
    // Fail loudly in logs but don't block the lead from being saved.
    console.error(
      'Email notification skipped: RESEND_API_KEY or LEAD_NOTIFICATION_EMAIL is not set.'
    );
    return { sent: false, reason: 'missing_env' as const };
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: fromAddress,
    to: notifyTo,
    subject: `New TikTok Real Estate Lead — ${lead.fullName}`,
    html: buildNotificationHtml(lead, submittedAt),
  });

  if (error) {
    console.error('Resend failed to send lead notification:', error);
    return { sent: false, reason: 'send_failed' as const };
  }

  return { sent: true as const };
}
