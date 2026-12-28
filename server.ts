import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_RECIPIENT = 'heyauvestudio@gmail.com';
const DEFAULT_FROM_EMAIL = 'AUVÉ Studio <onboarding@resend.dev>';
const RESEND_API_URL = 'https://api.resend.com/emails';
const RESEND_TIMEOUT_MS = 12000;
const PORT = Number(process.env.PORT) || 3000;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const GUIDE_BASE_DIRS = [
  path.resolve(__dirname, 'public', 'guides'),
  path.resolve(__dirname, 'dist', 'guides'),
];

const submissionTimestamps = new Map<string, number[]>();

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function cleanHeaderValue(value: unknown, maxLength: number): string {
  return cleanText(value, maxLength).replace(/[\r\n]+/g, ' ');
}

function cleanStringArray(value: unknown, maxItems: number, maxLength: number): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, maxLength))
    .filter(Boolean)
    .slice(0, maxItems);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const recent = (submissionTimestamps.get(clientKey) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    submissionTimestamps.set(clientKey, recent);
    return true;
  }
  recent.push(now);
  submissionTimestamps.set(clientKey, recent);
  return false;
}

function getMailConfig() {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const from = cleanHeaderValue(process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL, 200) || DEFAULT_FROM_EMAIL;
  const recipient = cleanHeaderValue(process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT, 200) || DEFAULT_RECIPIENT;
  return { apiKey, from, recipient };
}

function resolveGuideFilePath(filename: string): string | null {
  for (const baseDir of GUIDE_BASE_DIRS) {
    const candidate = path.resolve(baseDir, filename);
    if (candidate.startsWith(baseDir + path.sep) && fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

interface ResendAttachment {
  filename: string;
  content: string;
}

interface ResendEmailPayload {
  from: string;
  to: string[];
  reply_to?: string;
  subject: string;
  text: string;
  html: string;
  attachments?: ResendAttachment[];
}

interface ResendResult {
  ok: boolean;
  status: number;
  isDomainRestriction: boolean;
  message: string;
}

async function sendResendEmail(apiKey: string, payload: ResendEmailPayload): Promise<ResendResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), RESEND_TIMEOUT_MS);

  try {
    const response = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
      name?: string;
    };

    if (response.ok) {
      return { ok: true, status: response.status, isDomainRestriction: false, message: '' };
    }

    const rawMessage = typeof data.message === 'string' ? data.message : `HTTP ${response.status}`;
    const lower = rawMessage.toLowerCase();
    const isDomainRestriction =
      response.status === 403 &&
      (lower.includes('verify a domain') ||
        lower.includes('only send testing emails') ||
        lower.includes('testing emails') ||
        lower.includes('not verified'));

    return {
      ok: false,
      status: response.status,
      isDomainRestriction,
      message: rawMessage.slice(0, 240),
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'network error';
    return {
      ok: false,
      status: 502,
      isDomainRestriction: false,
      message: message.slice(0, 240),
    };
  } finally {
    clearTimeout(timer);
  }
}

interface InquiryRow {
  label: string;
  value: string;
}

function buildEmailContent(rows: InquiryRow[], senderName: string, senderEmail: string, projectDesc: string) {
  const plainLines = [
    'New Project Inquiry — AUVÉ Studio',
    '==================================',
    '',
    ...rows.map((row) => `${row.label}: ${row.value}`),
    '',
    'Project Overview:',
    projectDesc,
    '',
    `Reply directly to this email to respond to ${senderName} (${senderEmail}).`,
  ];

  const htmlRows = rows
    .map(
      (row) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #ececef;font-size:12px;font-weight:600;color:#66666e;text-transform:uppercase;letter-spacing:0.06em;width:36%;vertical-align:top;">
            ${escapeHtml(row.label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #ececef;font-size:14px;color:#111111;vertical-align:top;">
            ${escapeHtml(row.value)}
          </td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="background:#faf8f5;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111111;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #eae7e2;border-radius:16px;overflow:hidden;">
        <div style="background:#0b0b0d;padding:24px 28px;">
          <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#ff6699;font-weight:700;">
            AUVÉ Studio — Project Inquiry
          </p>
          <h1 style="margin:0;font-size:22px;font-weight:700;color:#ffffff;font-family:Georgia,serif;">
            New inquiry from ${escapeHtml(senderName)}
          </h1>
        </div>
        <div style="padding:24px 28px;">
          <table style="width:100%;border-collapse:collapse;margin-bottom:22px;">
            ${htmlRows}
          </table>
          <div style="background:#faf8f5;border-left:3px solid #d81159;padding:14px 16px;border-radius:6px;">
            <p style="margin:0 0 6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:#d81159;">
              Project Details
            </p>
            <p style="margin:0;font-size:14px;line-height:1.65;color:#222226;white-space:pre-line;">
              ${escapeHtml(projectDesc)}
            </p>
          </div>
          <p style="margin:22px 0 0;font-size:12px;color:#6b6b73;line-height:1.6;">
            Hit <strong>Reply</strong> in your inbox to respond directly to ${escapeHtml(senderName)} at
            <a href="mailto:${encodeURIComponent(senderEmail)}" style="color:#d81159;text-decoration:none;font-weight:600;">
              ${escapeHtml(senderEmail)}
            </a>.
          </p>
        </div>
      </div>
    </div>
  `;

  return { text: plainLines.join('\n'), html };
}

interface ServiceGuideMeta {
  title: string;
  tagline: string;
  timeline: string;
  idealFor: string[];
  keywords: string[];
  filename: string;
}

const SERVICE_GUIDES: Record<string, ServiceGuideMeta> = {
  brand: {
    title: 'Brand Identity Design',
    tagline:
      'Creating distinctive, recognizable visual identities built to last beyond fleeting trends.',
    timeline: '3–5 Weeks',
    idealFor: [
      'Early-stage founders launching a new brand',
      'Growing businesses refreshing an inconsistent identity',
      'Product, lifestyle, and hospitality concepts',
      'Studios ready to scale with cohesive direction',
    ],
    keywords: ['Logo System', 'Color Palette', 'Typography', 'Brand Guide'],
    filename: 'auve-brand-identity-guide.pdf',
  },
  uiux: {
    title: 'UI/UX & Digital Product Design',
    tagline:
      'Designing intuitive websites, apps, and digital experiences with clarity and modern restraint.',
    timeline: '3–6 Weeks',
    idealFor: [
      'Startups building a new digital product',
      'Businesses redesigning an existing website',
      'Companies launching a mobile application',
      'Founders improving the usability of their platform',
    ],
    keywords: ['User Flows', 'Wireframes', 'Interface Design', 'Prototyping'],
    filename: 'auve-uiux-design-guide.pdf',
  },
  social: {
    title: 'Social Media Management',
    tagline:
      'Bringing your brand personality into everyday feeds with cohesive, thoughtful visuals.',
    timeline: 'Monthly or Per-Campaign',
    idealFor: [
      'Businesses building their social media presence',
      'Brands that need consistent visual content',
      'Founders who want professional-looking posts',
      'Brands launching campaigns or promotions',
    ],
    keywords: ['Visual Feed', 'Carousels', 'Story Templates', 'Brand Voice'],
    filename: 'auve-social-media-guide.pdf',
  },
};

function getServiceGuide(serviceKey: string): ServiceGuideMeta | undefined {
  if (!Object.prototype.hasOwnProperty.call(SERVICE_GUIDES, serviceKey)) {
    return undefined;
  }
  return SERVICE_GUIDES[serviceKey];
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/service-guide/download/:serviceKey', (req, res) => {
    const serviceKey = cleanText(req.params.serviceKey, 30).toLowerCase();
    const guide = getServiceGuide(serviceKey);
    if (!guide) {
      res.status(404).json({ ok: false, error: 'Service guide not found.' });
      return;
    }

    const filePath = resolveGuideFilePath(guide.filename);
    if (!filePath) {
      res.status(404).json({ ok: false, error: 'PDF guide file is not available right now.' });
      return;
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.download(filePath, guide.filename, (err) => {
      if (err && !res.headersSent) {
        res.status(500).json({ ok: false, error: 'Could not download the PDF guide.' });
      }
    });
  });

  app.post('/api/contact', async (req, res) => {
    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};

    // Honeypot field for bots
    if (cleanText(body.website, 200)) {
      res.status(200).json({ ok: true, delivered: true });
      return;
    }

    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many inquiries sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const name = cleanHeaderValue(body.name, 120);
    const email = cleanHeaderValue(body.email, 180);
    const business = cleanText(body.business, 160);
    const location = cleanText(body.location, 160);
    const selectedServices = cleanStringArray(body.selectedServices, 10, 80);
    const projectDesc = cleanText(body.projectDesc, 4000);
    const existingStatus = cleanText(body.existingStatus, 120);
    const brandGuidelines = cleanText(body.brandGuidelines, 300);
    const uiPlatforms = cleanText(body.uiPlatforms, 300);
    const socialPlatforms = cleanText(body.socialPlatforms, 300);
    const retainerType = cleanText(body.retainerType, 200);
    const budget = cleanText(body.budget, 120);
    const startWhen = cleanText(body.startWhen, 120);
    const launchDate = cleanText(body.launchDate, 120);
    const extraNotes = cleanText(body.extraNotes, 2500);
    const foundVia = cleanText(body.foundVia, 120);

    if (!name) {
      res.status(400).json({ ok: false, error: 'Please enter your name.' });
      return;
    }
    if (!email || !isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (!projectDesc) {
      res.status(400).json({ ok: false, error: 'Please tell me a little about your project.' });
      return;
    }
    if (!budget) {
      res.status(400).json({ ok: false, error: 'Please select an estimated budget range.' });
      return;
    }

    const { apiKey, from, recipient } = getMailConfig();
    if (!apiKey) {
      res.status(503).json({
        ok: false,
        configured: false,
        error:
          'Direct email sending is not connected yet. Add RESEND_API_KEY in Secrets, or send your inquiry via email below.',
      });
      return;
    }

    const rows: InquiryRow[] = [
      { label: 'Name', value: name },
      { label: 'Email', value: email },
    ];
    if (business) rows.push({ label: 'Business / Brand', value: business });
    if (location) rows.push({ label: 'Location', value: location });
    if (selectedServices.length > 0) {
      rows.push({ label: 'Services', value: selectedServices.join(', ') });
    }
    if (existingStatus) rows.push({ label: 'Current Stage', value: existingStatus });
    if (brandGuidelines) rows.push({ label: 'Brand Guidelines', value: brandGuidelines });
    if (uiPlatforms) rows.push({ label: 'UI/UX Platforms', value: uiPlatforms });
    if (socialPlatforms) rows.push({ label: 'Social Platforms', value: socialPlatforms });
    if (retainerType) rows.push({ label: 'Retainer Interest', value: retainerType });
    rows.push({ label: 'Estimated Budget', value: budget });
    if (startWhen) rows.push({ label: 'Start Timeline', value: startWhen });
    if (launchDate) rows.push({ label: 'Target Launch', value: launchDate });
    if (foundVia) rows.push({ label: 'Found Via', value: foundVia });
    if (extraNotes) rows.push({ label: 'Additional Notes', value: extraNotes });

    const subjectLabel = selectedServices.length > 0 ? selectedServices[0] : 'New Project';
    const subject = cleanHeaderValue(`New AUVÉ Inquiry — ${name} (${subjectLabel})`, 180);
    const { text, html } = buildEmailContent(rows, name, email, projectDesc);

    const result = await sendResendEmail(apiKey, {
      from,
      to: [recipient],
      reply_to: email,
      subject,
      text,
      html,
    });

    if (!result.ok) {
      console.error(`Contact form delivery failed (status ${result.status}):`, result.message);
      res.status(502).json({
        ok: false,
        error:
          'We could not deliver your inquiry automatically right now. Please use the direct email link below so your note still reaches Rabia.',
      });
      return;
    }

    res.status(200).json({ ok: true, delivered: true });
  });

  app.post('/api/service-guide', async (req, res) => {
    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};

    if (cleanText(body.website, 200)) {
      res.status(200).json({ ok: true, delivered: true });
      return;
    }

    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(`guide:${clientIp}`)) {
      res.status(429).json({
        ok: false,
        error: 'Too many guide requests recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const name = cleanHeaderValue(body.name, 120);
    const email = cleanHeaderValue(body.email, 180);
    const serviceKey = cleanText(body.serviceKey, 30).toLowerCase();
    const guide = getServiceGuide(serviceKey);

    if (!name) {
      res.status(400).json({ ok: false, error: 'Please enter your name.' });
      return;
    }
    if (!email || !isValidEmail(email)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }
    if (!guide) {
      res.status(400).json({ ok: false, error: 'Please select a valid service guide.' });
      return;
    }

    const downloadUrl = `/api/service-guide/download/${encodeURIComponent(serviceKey)}`;
    const { apiKey, from, recipient } = getMailConfig();

    if (!apiKey) {
      res.status(503).json({
        ok: false,
        configured: false,
        downloadUrl,
        error:
          'Automated email delivery is not connected yet. You can download the PDF guide directly below right now.',
      });
      return;
    }

    const pdfPath = resolveGuideFilePath(guide.filename);
    if (!pdfPath) {
      res.status(500).json({
        ok: false,
        error: 'The service guide PDF is temporarily unavailable. Please email Rabia directly below.',
      });
      return;
    }

    let pdfBase64: string;
    try {
      const pdfBuffer = await fs.promises.readFile(pdfPath);
      pdfBase64 = pdfBuffer.toString('base64');
    } catch (err) {
      console.error('Failed to read service guide PDF:', err instanceof Error ? err.message : 'unknown error');
      res.status(500).json({
        ok: false,
        error: 'Could not prepare the PDF booklet right now. Please email Rabia directly below.',
      });
      return;
    }

    const plainText = [
      `Hi ${name},`,
      '',
      `Thank you for requesting the AUVÉ Service Guide for ${guide.title}.`,
      'Your branded PDF booklet is attached to this email.',
      '',
      guide.tagline,
      `Typical Timeline: ${guide.timeline}`,
      '',
      'Focus Areas:',
      ...guide.keywords.map((item) => `- ${item}`),
      '',
      'Ideal For:',
      ...guide.idealFor.map((item) => `- ${item}`),
      '',
      'Ready to chat about your idea? Simply reply to this email to reach Rabia directly — we will tailor scope and next steps around your goals.',
      '',
      'Warmly,',
      'Rabia — AUVÉ Studio',
      'https://www.instagram.com/auve_studio/',
      recipient,
    ].join('\n');

    const guideHtml = `
      <div style="background:#faf8f5;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111111;">
        <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #eae7e2;border-radius:18px;overflow:hidden;">
          <div style="background:#0b0b0d;padding:28px 32px;">
            <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#ff6699;font-weight:700;">
              AUVÉ Studio · Service Guide PDF
            </p>
            <h1 style="margin:0;font-size:26px;font-weight:700;color:#ffffff;font-family:Georgia,serif;">
              ${escapeHtml(guide.title)}
            </h1>
            <p style="margin:10px 0 0;font-size:14px;line-height:1.6;color:#d6d6dc;">
              ${escapeHtml(guide.tagline)}
            </p>
          </div>
          <div style="padding:28px 32px;">
            <p style="margin:0 0 18px;font-size:14.5px;line-height:1.65;color:#2b2b30;">
              Hi ${escapeHtml(name)}, thanks for reaching out! Your <strong>${escapeHtml(guide.title)}</strong> PDF booklet is attached to this email.
            </p>
            <div style="background:#faf8f5;border-left:3px solid #d81159;padding:12px 16px;border-radius:6px;margin-bottom:22px;">
              <p style="margin:0;font-size:12px;text-transform:uppercase;letter-spacing:0.12em;color:#66666e;font-weight:600;">Typical Timeline</p>
              <p style="margin:4px 0 0;font-size:15px;font-weight:700;color:#111111;">${escapeHtml(guide.timeline)}</p>
            </div>
            <h2 style="margin:20px 0 10px;font-size:15px;font-family:Georgia,serif;color:#111111;">Focus Areas</h2>
            <p style="margin:0 0 20px;">
              ${guide.keywords
                .map(
                  (kw) =>
                    `<span style="display:inline-block;margin:0 6px 6px 0;padding:6px 12px;border-radius:999px;background:#ececee;color:#111111;font-size:11.5px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;">${escapeHtml(kw)}</span>`
                )
                .join('')}
            </p>
            <h2 style="margin:20px 0 8px;font-size:15px;font-family:Georgia,serif;color:#111111;">Ideal For</h2>
            <ul style="margin:0 0 22px;padding-left:18px;font-size:14px;line-height:1.65;color:#3b3b42;">
              ${guide.idealFor.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
            <p style="margin:0;font-size:13.5px;line-height:1.65;color:#44444b;">
              Have a question or ready to book a slot? Simply reply to this email — it goes straight to Rabia at <strong>${escapeHtml(recipient)}</strong>.
            </p>
            <p style="margin:18px 0 0;font-size:12.5px;color:#77777e;">
              Warmly,<br/>
              <strong style="color:#111111;">Rabia — AUVÉ Studio</strong>
            </p>
          </div>
        </div>
      </div>
    `;

    const visitorResult = await sendResendEmail(apiKey, {
      from,
      to: [email],
      reply_to: recipient,
      subject: cleanHeaderValue(`Your AUVÉ Service Guide — ${guide.title}`, 180),
      text: plainText,
      html: guideHtml,
      attachments: [
        {
          filename: guide.filename,
          content: pdfBase64,
        },
      ],
    });

    const ownerNotification = await sendResendEmail(apiKey, {
      from,
      to: [recipient],
      reply_to: email,
      subject: cleanHeaderValue(`Service Guide Requested — ${name} (${guide.title})`, 180),
      text: `${name} (${email}) requested the ${guide.title} service guide PDF.${visitorResult.ok ? '' : ' (Automated visitor email was blocked until a custom sender domain is verified.)'}`,
      html: `<p style="font-family:sans-serif;font-size:14px;color:#111;"><strong>${escapeHtml(name)}</strong> (<a href="mailto:${encodeURIComponent(email)}">${escapeHtml(email)}</a>) requested the <strong>${escapeHtml(guide.title)}</strong> service guide PDF.</p>${visitorResult.ok ? '' : '<p style="font-family:sans-serif;font-size:13px;color:#b80d4b;">Note: The automated email to this visitor was not sent because a verified custom sender domain is not configured in Resend yet. They were offered the direct PDF download link.</p>'}`,
    });

    if (!ownerNotification.ok) {
      console.error(
        `Service guide owner notification failed (status ${ownerNotification.status}):`,
        ownerNotification.message
      );
    }

    if (!visitorResult.ok) {
      console.error(
        `Service guide visitor email failed (status ${visitorResult.status}):`,
        visitorResult.message
      );

      if (visitorResult.isDomainRestriction) {
        res.status(403).json({
          ok: false,
          domainRequired: true,
          downloadUrl,
          error:
            'Automatic emailing to visitor addresses needs a verified sender domain in Resend. You can download the PDF guide right now below.',
        });
        return;
      }

      res.status(502).json({
        ok: false,
        downloadUrl,
        error:
          'We could not email the PDF guide right now. You can download it directly below or email Rabia.',
      });
      return;
    }

    res.status(200).json({ ok: true, delivered: true, downloadUrl });
  });

  app.all('/api/*', (_req, res) => {
    res.status(404).json({ ok: false, error: 'Endpoint not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AUVÉ server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
