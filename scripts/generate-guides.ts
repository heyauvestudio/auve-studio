import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, '../public/guides');

interface GuideSpec {
  filename: string;
  eyebrow: string;
  title: string;
  tagline: string;
  timeline: string;
  overview: string;
  keywords: string[];
  idealFor: string[];
  steps: { num: string; title: string; detail: string }[];
}

const GUIDES: GuideSpec[] = [
  {
    filename: 'auve-brand-identity-guide.pdf',
    eyebrow: 'AUVE STUDIO  ·  SERVICE GUIDE',
    title: 'Brand Identity Design',
    tagline:
      'Creating distinctive, recognizable visual identities built to last beyond fleeting trends.',
    timeline: '3–5 Weeks',
    overview:
      'We turn scattered visuals into one cohesive identity system. Every color, typeface, mark, and guideline works together intentionally so your audience recognizes your brand instantly across digital and physical spaces.',
    keywords: ['Logo System', 'Color Palette', 'Typography', 'Brand Guide'],
    idealFor: [
      'Early-stage founders launching a new brand from the ground up',
      'Growing businesses refreshing an inconsistent or dated visual look',
      'Product, hospitality, and lifestyle launches seeking shelf presence',
      'Studios and teams ready to scale with cohesive direction',
    ],
    steps: [
      {
        num: '01',
        title: 'Discovery',
        detail: 'Understanding your story, audience, goals, and what sets your brand apart.',
      },
      {
        num: '02',
        title: 'Direction & Concept',
        detail: 'Exploring visual directions, mood, color theory, and typographic voice.',
      },
      {
        num: '03',
        title: 'Design & Refinement',
        detail: 'Crafting the identity system and refining every detail through feedback.',
      },
      {
        num: '04',
        title: 'Final Handover',
        detail: 'Preparing cohesive guidelines and ready-to-use brand assets for launch.',
      },
    ],
  },
  {
    filename: 'auve-uiux-design-guide.pdf',
    eyebrow: 'AUVE STUDIO  ·  SERVICE GUIDE',
    title: 'UI / UX Design',
    tagline:
      'Designing intuitive websites, apps, and digital experiences with clarity and modern restraint.',
    timeline: '3–6 Weeks',
    overview:
      'AUVE designs digital interfaces that balance usability with visual refinement. Every screen, flow, and interaction is mapped thoughtfully so users can navigate your product effortlessly and feel confident taking action.',
    keywords: ['User Flows', 'Wireframes', 'Interface Design', 'Prototyping'],
    idealFor: [
      'Startups shaping a brand-new digital product or SaaS platform',
      'Businesses redesigning an existing website for greater clarity',
      'Companies launching a thoughtful iOS or Android mobile application',
      'Founders improving usability, structure, and visual cohesion',
    ],
    steps: [
      {
        num: '01',
        title: 'Discovery & Audit',
        detail: 'Clarifying user journeys, product goals, and current friction points.',
      },
      {
        num: '02',
        title: 'Architecture & Flows',
        detail: 'Structuring pages, key actions, and low-fidelity wireframes.',
      },
      {
        num: '03',
        title: 'Interface Design',
        detail: 'Designing polished, responsive screens aligned with your brand identity.',
      },
      {
        num: '04',
        title: 'Prototype & Handoff',
        detail: 'Delivering organized design files and interactive previews for development.',
      },
    ],
  },
  {
    filename: 'auve-social-media-guide.pdf',
    eyebrow: 'AUVE STUDIO  ·  SERVICE GUIDE',
    title: 'Social Media Management',
    tagline:
      'Bringing your brand personality into everyday feeds with cohesive, thoughtful visuals.',
    timeline: 'Monthly or Per-Campaign',
    overview:
      'AUVE designs social media content that aligns naturally with your brand identity and speaks clearly to your audience. From daily feed grids to storytelling carousels and campaign drops, every post feels intentional and unmistakable.',
    keywords: ['Visual Feed', 'Carousels', 'Story Templates', 'Brand Voice'],
    idealFor: [
      'Businesses building a cohesive, recognizable social media presence',
      'Brands seeking consistent visual quality across every post and story',
      'Founders who want elevated, studio-crafted graphics without guesswork',
      'Teams launching new products, seasonal campaigns, or announcements',
    ],
    steps: [
      {
        num: '01',
        title: 'Brand Alignment',
        detail: 'Reviewing your visual identity, tone, audience, and content priorities.',
      },
      {
        num: '02',
        title: 'Visual Direction',
        detail: 'Establishing repeatable grid rhythm, layouts, and typography cues.',
      },
      {
        num: '03',
        title: 'Content Design',
        detail: 'Creating cohesive posts, carousels, and story visuals tailored per drop.',
      },
      {
        num: '04',
        title: 'Launch & Ongoing Flow',
        detail: 'Delivering ready-to-post assets aligned with your publishing schedule.',
      },
    ],
  },
];

function renderGuidePdf(guide: GuideSpec): Promise<void> {
  return new Promise((resolve, reject) => {
    const outputPath = path.join(OUTPUT_DIR, guide.filename);
    const doc = new PDFDocument({
      size: 'A4',
      margins: { top: 0, bottom: 0, left: 0, right: 0 },
      info: {
        Title: `AUVE Studio — ${guide.title} Guide`,
        Author: 'Rabia — AUVÉ Studio',
        Subject: guide.title,
      },
    });

    const stream = fs.createWriteStream(outputPath);
    doc.pipe(stream);

    const pageW = doc.page.width; // 595.28
    const pageH = doc.page.height; // 841.89
    const padX = 52;
    const contentW = pageW - padX * 2;

    // Warm subtle page background
    doc.rect(0, 0, pageW, pageH).fill('#FAF8F5');

    // Top dark editorial header band
    doc.rect(0, 0, pageW, 186).fill('#0C0C0E');
    // Subtle magenta accent bar at top edge
    doc.rect(0, 0, pageW, 5).fill('#D81159');

    doc
      .fillColor('#FF6699')
      .font('Helvetica-Bold')
      .fontSize(9.5)
      .text(guide.eyebrow, padX, 38, { characterSpacing: 2.2 });

    doc
      .fillColor('#FFFFFF')
      .font('Times-Bold')
      .fontSize(33)
      .text(guide.title, padX, 64, { width: contentW });

    doc
      .fillColor('#D6D6DC')
      .font('Helvetica')
      .fontSize(12)
      .text(guide.tagline, padX, 114, { width: contentW - 40, lineGap: 3.5 });

    // Typical timeline strip overlapping bottom of header
    doc
      .roundedRect(padX, 160, 224, 46, 10)
      .fill('#D81159');

    doc
      .fillColor('#FFE3EE')
      .font('Helvetica-Bold')
      .fontSize(7.5)
      .text('TYPICAL TIMELINE', padX + 18, 171, { characterSpacing: 1.4 });

    doc
      .fillColor('#FFFFFF')
      .font('Helvetica-Bold')
      .fontSize(13)
      .text(guide.timeline, padX + 18, 184);

    // Overview section
    let y = 230;
    doc
      .fillColor('#D81159')
      .font('Helvetica-Bold')
      .fontSize(9)
      .text('01  ·  HOW AUVE HELPS', padX, y, { characterSpacing: 1.8 });

    y += 17;
    doc
      .fillColor('#222226')
      .font('Helvetica')
      .fontSize(11)
      .text(guide.overview, padX, y, { width: contentW, lineGap: 4 });

    // Focus area capsules
    y += 62;
    doc
      .fillColor('#111111')
      .font('Times-Bold')
      .fontSize(12)
      .text('Core Focus Areas', padX, y);

    y += 20;
    let cx = padX;
    guide.keywords.forEach((kw, idx) => {
      const label = kw.toUpperCase();
      doc.font('Helvetica-Bold').fontSize(8);
      const pillW = Math.max(92, doc.widthOfString(label) + 26);
      const isDark = idx % 2 === 1;
      doc
        .roundedRect(cx, y, pillW, 25, 12.5)
        .fill(isDark ? '#141416' : '#ECECEE');
      doc
        .fillColor(isDark ? '#FFFFFF' : '#111111')
        .text(label, cx, y + 8.5, { width: pillW, align: 'center', characterSpacing: 0.7 });
      cx += pillW + 10;
    });

    // Divider
    y += 42;
    doc.moveTo(padX, y).lineTo(pageW - padX, y).strokeColor('#E6E2DC').lineWidth(1).stroke();

    // Ideal For section
    y += 20;
    doc
      .fillColor('#D81159')
      .font('Helvetica-Bold')
      .fontSize(9)
      .text('02  ·  WHO THIS IS FOR', padX, y, { characterSpacing: 1.8 });

    y += 18;
    guide.idealFor.forEach((item) => {
      doc.circle(padX + 5, y + 6, 2.8).fill('#D81159');
      doc
        .fillColor('#2E2E34')
        .font('Helvetica')
        .fontSize(10.5)
        .text(item, padX + 18, y, { width: contentW - 18, lineGap: 2.5 });
      y += 22;
    });

    // Divider
    y += 14;
    doc.moveTo(padX, y).lineTo(pageW - padX, y).strokeColor('#E6E2DC').lineWidth(1).stroke();

    // 4-step studio process cards (2x2 grid)
    y += 20;
    doc
      .fillColor('#D81159')
      .font('Helvetica-Bold')
      .fontSize(9)
      .text('03  ·  OUR 4-STEP PROCESS', padX, y, { characterSpacing: 1.8 });

    y += 18;
    const cardGap = 12;
    const cardW = (contentW - cardGap) / 2;
    const cardH = 74;

    guide.steps.forEach((step, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const sx = padX + col * (cardW + cardGap);
      const sy = y + row * (cardH + cardGap);

      doc.roundedRect(sx, sy, cardW, cardH, 10).fill('#FFFFFF');
      doc.roundedRect(sx, sy, cardW, cardH, 10).strokeColor('#E6E2DC').lineWidth(0.8).stroke();

      doc
        .fillColor('#D81159')
        .font('Times-Bold')
        .fontSize(12.5)
        .text(step.num, sx + 15, sy + 13);

      doc
        .fillColor('#111111')
        .font('Times-Bold')
        .fontSize(12)
        .text(step.title, sx + 38, sy + 13, { width: cardW - 52 });

      doc
        .fillColor('#4F4F57')
        .font('Helvetica')
        .fontSize(9.2)
        .text(step.detail, sx + 15, sy + 35, { width: cardW - 30, lineGap: 2.2 });
    });

    // Bottom dark CTA footer
    const footerH = 98;
    const footerY = pageH - footerH;
    doc.rect(0, footerY, pageW, footerH).fill('#0C0C0E');

    doc
      .fillColor('#FFFFFF')
      .font('Times-Bold')
      .fontSize(15.5)
      .text('Ready to start a conversation?', padX, footerY + 22);

    doc
      .fillColor('#C9C9D1')
      .font('Helvetica')
      .fontSize(10)
      .text(
        'Bookings open for January 2027. Reach Rabia directly to discuss scope tailored to your goals.',
        padX,
        footerY + 46,
        { width: contentW - 150, lineGap: 2.5 }
      );

    doc
      .fillColor('#FF6699')
      .font('Helvetica-Bold')
      .fontSize(9.5)
      .text('heyauvestudio@gmail.com', padX, footerY + 74);

    doc
      .fillColor('#FFFFFF')
      .font('Helvetica')
      .fontSize(9)
      .text('Instagram: @auve_studio', pageW - padX - 150, footerY + 56, {
        width: 150,
        align: 'right',
      })
      .text('Behance: auvestudiobyrabia', pageW - padX - 150, footerY + 72, {
        width: 150,
        align: 'right',
      });

    doc.end();
    stream.on('finish', () => resolve());
    stream.on('error', reject);
  });
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const guide of GUIDES) {
    await renderGuidePdf(guide);
    console.log(`Generated ${path.join(OUTPUT_DIR, guide.filename)}`);
  }
}

main().catch((err) => {
  console.error('Failed to generate service guide PDFs:', err);
  process.exit(1);
});
