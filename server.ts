import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_RECIPIENT = 'heyauvestudio@gmail.com';
const PORT = Number(process.env.PORT) || 3000;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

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
            Hit <strong>Reply</strong> in Gmail to respond directly to ${escapeHtml(senderName)} at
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

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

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

    const gmailUser = (process.env.GMAIL_USER || '').trim();
    const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
    const recipient = (process.env.CONTACT_TO_EMAIL || gmailUser || DEFAULT_RECIPIENT).trim();

    if (!gmailUser || !gmailAppPassword) {
      res.status(503).json({
        ok: false,
        configured: false,
        error:
          'Direct email sending is not connected yet. You can send your inquiry directly via email below.',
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

    try {
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: gmailUser,
          pass: gmailAppPassword,
        },
      });

      await transporter.sendMail({
        from: `"AUVÉ Website" <${gmailUser}>`,
        to: recipient,
        replyTo: email,
        subject,
        text,
        html,
      });

      res.status(200).json({ ok: true, delivered: true });
    } catch (err) {
      console.error('Contact form email delivery failed:', err instanceof Error ? err.message : 'unknown error');
      res.status(502).json({
        ok: false,
        error:
          'We could not deliver your inquiry automatically right now. Please use the direct email link below so your note still reaches Rabia.',
      });
    }
  });

  const SERVICE_GUIDES: Record<
    string,
    {
      title: string;
      tagline: string;
      timeline: string;
      idealFor: string[];
      deliverables: string[];
      packages: { name: string; price: string; note: string }[];
    }
  > = {
    brand: {
      title: 'Brand Identity Design',
      tagline:
        'Creating distinctive, recognizable visual identities built to last beyond fleeting trends.',
      timeline: '3–5 Weeks',
      idealFor: [
        'Early-stage founders launching a new brand',
        'Growing businesses refreshing an inconsistent identity',
        'Product, lifestyle, and hospitality concepts',
      ],
      deliverables: [
        'Primary & secondary logo variations',
        'Submark / icon mark',
        'Curated color palette & typography system',
        'Brand guideline booklet (PDF)',
        'Final print & web-ready master files',
      ],
      packages: [
        {
          name: 'Brand Starter',
          price: 'Starting from ₹10,000',
          note: 'Primary logo, palette, typography selection, and basic guidelines.',
        },
        {
          name: 'Brand Identity',
          price: 'Starting from ₹18,000',
          note: 'Complete logo suite, color & type system, and comprehensive brand guidelines.',
        },
        {
          name: 'Brand Identity + Social Kit',
          price: 'Custom quote',
          note: 'Full visual identity paired with social templates and launch direction.',
        },
      ],
    },
    uiux: {
      title: 'UI/UX & Digital Product Design',
      tagline:
        'Designing intuitive websites, apps, and digital experiences with clarity and modern restraint.',
      timeline: '3–6 Weeks',
      idealFor: [
        'Startups shaping a new digital product',
        'Brands redesigning an existing website',
        'Founders improving usability and conversion flows',
      ],
      deliverables: [
        'Information architecture & user flows',
        'Wireframes & interactive prototype',
        'High-fidelity UI designs (desktop & mobile)',
        'Reusable Figma design system & tokens',
        'Developer-ready handoff specs',
      ],
      packages: [
        {
          name: 'Website UI Design',
          price: 'Custom scope',
          note: 'Editorial marketing websites and responsive landing experiences.',
        },
        {
          name: 'Web App / SaaS UI/UX',
          price: 'Custom scope',
          note: 'Dashboards, onboarding, and multi-screen product workflows.',
        },
        {
          name: 'Mobile App Design',
          price: 'Custom scope',
          note: 'End-to-end iOS/Android interfaces and clickable prototypes.',
        },
      ],
    },
    social: {
      title: 'Social Media Design',
      tagline:
        'Bringing your brand personality into everyday feeds with cohesive, thoughtful visuals.',
      timeline: 'Monthly or Per-Campaign',
      idealFor: [
        'Brands building a recognizable online presence',
        'Founders launching new drops or campaigns',
        'Teams needing consistent monthly creative support',
      ],
      deliverables: [
        'High-resolution feed & carousel graphics',
        'Story templates & highlight systems',
        'Brand-aligned visual direction',
        'Editable templates when applicable',
      ],
      packages: [
        {
          name: 'Starter Monthly Plan',
          price: 'Custom monthly',
          note: 'Consistent monthly feed posts and foundational templates.',
        },
        {
          name: 'Growth Monthly Plan',
          price: 'Custom monthly',
          note: 'Feed posts, storytelling carousels, and story design.',
        },
        {
          name: 'Individual Deliverables',
          price: 'Per project',
          note: 'Single carousels, launch kits, posts, or story sets.',
        },
      ],
    },
  };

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
    const guide = SERVICE_GUIDES[serviceKey];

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

    const gmailUser = (process.env.GMAIL_USER || '').trim();
    const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
    const ownerEmail = (process.env.CONTACT_TO_EMAIL || gmailUser || DEFAULT_RECIPIENT).trim();

    if (!gmailUser || !gmailAppPassword) {
      res.status(503).json({
        ok: false,
        configured: false,
        error:
          'Automated email delivery is not connected yet. You can preview the guide online or email Rabia directly below.',
      });
      return;
    }

    const plainText = [
      `Hi ${name},`,
      '',
      `Thank you for requesting the AUVÉ Service Guide for ${guide.title}.`,
      '',
      guide.tagline,
      `Typical Timeline: ${guide.timeline}`,
      '',
      'Ideal For:',
      ...guide.idealFor.map((item) => `- ${item}`),
      '',
      'What Is Included:',
      ...guide.deliverables.map((item) => `- ${item}`),
      '',
      'Packages & Options:',
      ...guide.packages.map((pkg) => `- ${pkg.name} (${pkg.price}): ${pkg.note}`),
      '',
      'Ready to chat about your idea? Simply reply to this email to reach Rabia directly.',
      '',
      'Warmly,',
      'Rabia — AUVÉ Studio',
      'https://www.instagram.com/auve_studio/',
      'heyauvestudio@gmail.com',
    ].join('\n');

    const guideHtml = `
      <div style="background:#faf8f5;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111111;">
        <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #eae7e2;border-radius:18px;overflow:hidden;">
          <div style="background:#0b0b0d;padding:28px 32px;">
            <p style="margin:0 0 8px;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#ff6699;font-weight:700;">
              AUVÉ Studio · Service Guide Booklet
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
              Hi ${escapeHtml(name)}, thanks for reaching out! Here is your overview of how we work together on <strong>${escapeHtml(guide.title)}</strong>.
            </p>
            <div style="background:#faf8f5;border-left:3px solid #d81159;padding:12px 16px;border-radius:6px;margin-bottom:22px;">
              <p style="margin:0;font-size:12px;text-transform:uppercase;letter-spacing:0.12em;color:#66666e;font-weight:600;">Typical Timeline</p>
              <p style="margin:4px 0 0;font-size:15px;font-weight:700;color:#111111;">${escapeHtml(guide.timeline)}</p>
            </div>
            <h2 style="margin:20px 0 8px;font-size:15px;font-family:Georgia,serif;color:#111111;">Ideal For</h2>
            <ul style="margin:0 0 18px;padding-left:18px;font-size:14px;line-height:1.65;color:#3b3b42;">
              ${guide.idealFor.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
            <h2 style="margin:20px 0 8px;font-size:15px;font-family:Georgia,serif;color:#111111;">Key Deliverables</h2>
            <ul style="margin:0 0 20px;padding-left:18px;font-size:14px;line-height:1.65;color:#3b3b42;">
              ${guide.deliverables.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
            <h2 style="margin:20px 0 10px;font-size:15px;font-family:Georgia,serif;color:#111111;">Packages &amp; Options</h2>
            <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
              ${guide.packages
                .map(
                  (pkg) => `
                <tr>
                  <td style="padding:12px;border-bottom:1px solid #ececef;vertical-align:top;">
                    <strong style="font-size:14px;color:#111111;">${escapeHtml(pkg.name)}</strong>
                    <div style="font-size:12.5px;color:#66666e;margin-top:3px;">${escapeHtml(pkg.note)}</div>
                  </td>
                  <td style="padding:12px;border-bottom:1px solid #ececef;vertical-align:top;text-align:right;white-space:nowrap;font-size:13px;font-weight:700;color:#d81159;">
                    ${escapeHtml(pkg.price)}
                  </td>
                </tr>`
                )
                .join('')}
            </table>
            <p style="margin:0;font-size:13.5px;line-height:1.65;color:#44444b;">
              Have a question or ready to book a slot? Simply reply to this email — it goes straight to Rabia at <strong>heyauvestudio@gmail.com</strong>.
            </p>
            <p style="margin:18px 0 0;font-size:12.5px;color:#77777e;">
              Warmly,<br/>
              <strong style="color:#111111;">Rabia — AUVÉ Studio</strong>
            </p>
          </div>
        </div>
      </div>
    `;

    try {
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: gmailUser,
          pass: gmailAppPassword,
        },
      });

      await transporter.sendMail({
        from: `"AUVÉ Studio" <${gmailUser}>`,
        to: email,
        replyTo: ownerEmail,
        subject: cleanHeaderValue(`Your AUVÉ Service Guide — ${guide.title}`, 180),
        text: plainText,
        html: guideHtml,
      });

      await transporter.sendMail({
        from: `"AUVÉ Website" <${gmailUser}>`,
        to: ownerEmail,
        replyTo: email,
        subject: cleanHeaderValue(`Service Guide Requested — ${name} (${guide.title})`, 180),
        text: `${name} (${email}) requested the ${guide.title} service guide booklet.`,
        html: `<p style="font-family:sans-serif;font-size:14px;color:#111;"><strong>${escapeHtml(name)}</strong> (<a href="mailto:${encodeURIComponent(email)}">${escapeHtml(email)}</a>) requested the <strong>${escapeHtml(guide.title)}</strong> service guide booklet.</p>`,
      });

      res.status(200).json({ ok: true, delivered: true });
    } catch (err) {
      console.error('Service guide email delivery failed:', err instanceof Error ? err.message : 'unknown error');
      res.status(502).json({
        ok: false,
        error:
          'We could not email the booklet right now. You can preview the guide online or email Rabia directly below.',
      });
    }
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
