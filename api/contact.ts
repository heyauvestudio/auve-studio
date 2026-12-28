const DEFAULT_RECIPIENT = 'heyauvestudio@gmail.com';
const DEFAULT_FROM_EMAIL = 'AUVÉ Studio <onboarding@resend.dev>';
const RESEND_API_URL = 'https://api.resend.com/emails';
const RESEND_TIMEOUT_MS = 12000;
const MAX_BODY_BYTES = 64 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const submissionTimestamps = new Map<string, number[]>();

interface InquiryRow {
  label: string;
  value: string;
}

interface ServerlessRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
  on?: (event: string, listener: (chunk?: unknown) => void) => void;
}

interface ServerlessResponse {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (body?: string) => void;
  status?: (code: number) => ServerlessResponse;
  json?: (payload: Record<string, unknown>) => void;
}

function sendJson(res: ServerlessResponse, statusCode: number, payload: Record<string, unknown>) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    const target = res.status(statusCode);
    if (typeof target.json === 'function') {
      target.json(payload);
      return;
    }
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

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

function getClientKey(req: ServerlessRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  const rawForwarded = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (typeof rawForwarded === 'string' && rawForwarded.trim()) {
    return rawForwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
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

async function readJsonBody(req: ServerlessRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body) as unknown;
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : {};
    } catch {
      return {};
    }
  }
  if (typeof req.on !== 'function') {
    return {};
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;

    req.on?.('data', (chunk) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk ?? ''));
      totalBytes += buf.length;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        return;
      }
      chunks.push(buf);
    });
    req.on?.('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        const parsed = JSON.parse(raw) as unknown;
        resolve(
          parsed && typeof parsed === 'object' && !Array.isArray(parsed)
            ? (parsed as Record<string, unknown>)
            : {}
        );
      } catch {
        resolve({});
      }
    });
    req.on?.('error', () => reject(new Error('READ_ERROR')));
  });
}

function buildEmailContent(
  rows: InquiryRow[],
  senderName: string,
  senderEmail: string,
  projectDesc: string
) {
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

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    const isTooLarge = err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE';
    sendJson(res, isTooLarge ? 413 : 400, {
      ok: false,
      error: isTooLarge ? 'Inquiry message is too large.' : 'Invalid request payload.',
    });
    return;
  }

  // Honeypot field for bots
  if (cleanText(body.website, 200)) {
    sendJson(res, 200, { ok: true, delivered: true });
    return;
  }

  if (isRateLimited(getClientKey(req))) {
    sendJson(res, 429, {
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
    sendJson(res, 400, { ok: false, error: 'Please enter your name.' });
    return;
  }
  if (!email || !isValidEmail(email)) {
    sendJson(res, 400, { ok: false, error: 'Please enter a valid email address.' });
    return;
  }
  if (!projectDesc) {
    sendJson(res, 400, { ok: false, error: 'Please tell me a little about your project.' });
    return;
  }
  if (!budget) {
    sendJson(res, 400, { ok: false, error: 'Please select an estimated budget range.' });
    return;
  }

  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const from =
    cleanHeaderValue(process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL, 200) ||
    DEFAULT_FROM_EMAIL;
  const recipient =
    cleanHeaderValue(process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT, 200) ||
    DEFAULT_RECIPIENT;

  if (!apiKey) {
    sendJson(res, 503, {
      ok: false,
      configured: false,
      error:
        'Direct email sending is not connected yet. Add RESEND_API_KEY in Vercel Environment Variables, or send your inquiry via email below.',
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

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), RESEND_TIMEOUT_MS);

  try {
    const response = await fetch(RESEND_API_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject,
        text,
        html,
      }),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => ({}))) as { message?: string };
    if (!response.ok) {
      const reason = typeof data.message === 'string' ? data.message.slice(0, 200) : `HTTP ${response.status}`;
      console.error(`Vercel contact delivery failed (status ${response.status}):`, reason);
      sendJson(res, 502, {
        ok: false,
        error:
          'We could not deliver your inquiry automatically right now. Please use the direct email link below so your note still reaches Rabia.',
      });
      return;
    }

    sendJson(res, 200, { ok: true, delivered: true });
  } catch (err) {
    console.error(
      'Vercel contact delivery error:',
      err instanceof Error ? err.message.slice(0, 200) : 'network error'
    );
    sendJson(res, 502, {
      ok: false,
      error:
        'We could not deliver your inquiry automatically right now. Please use the direct email link below so your note still reaches Rabia.',
    });
  } finally {
    clearTimeout(timer);
  }
}
