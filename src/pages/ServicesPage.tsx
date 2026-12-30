import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Layers, PenTool } from 'lucide-react';
import { ProjectVisual, ServiceVisual } from '../components/StudioVisuals';
import { CTASection, ProcessHorizontal, Reveal } from '../components/SharedUI';

export const ServicesPage: React.FC<{
  onOpenInquiry: (preset?: string) => void;
}> = ({ onOpenInquiry }) => {
  const serviceRows = [
    {
      title: 'Brand Identity Design',
      desc: 'Creating distinctive brand identities that communicate clearly and stand out visually.',
      type: 'brand' as const,
      href: '/assets/aistudio/1__1__030f97a8.pdf',
      filename: 'AUVE-Brand-Identity-Service-Guide-2027.pdf',
      align: 'left' as const,
    },
    {
      title: 'UI/UX Design',
      desc: 'Designing modern digital experiences for websites, apps, and digital products.',
      type: 'uiux' as const,
      href: '/guides/auve-uiux-design-guide.pdf',
      filename: 'auve-uiux-design-guide.pdf',
      align: 'right' as const,
    },
    {
      title: 'Social Media Management',
      desc: 'Crafting cohesive visual content that keeps your brand consistent, sharp, and unmistakable across feeds.',
      type: 'social' as const,
      href: '/guides/auve-social-media-guide.pdf',
      filename: 'auve-social-media-guide.pdf',
      align: 'left' as const,
    },
  ];

  const retainers = [
    {
      num: '01',
      title: 'Social Media Retainer',
      desc: 'Monthly creative support for brands that want to maintain a consistent and recognisable social media presence.',
      note: 'Recurring monthly design deliverables.',
      featured: false,
    },
    {
      num: '02',
      title: 'Brand Design Retainer',
      desc: 'Ongoing creative support for established brands, covering additional brand assets, campaign visuals and everyday brand collateral.',
      note: 'For existing brands looking to keep their identity growing.',
      featured: true,
    },
    {
      num: '03',
      title: 'Product Design Retainer',
      desc: 'Continued UI/UX design support for digital products, websites and applications, from new features to ongoing interface improvements.',
      note: 'For products that are constantly evolving.',
      featured: false,
    },
  ];

  return (
    <div className="w-full bg-white text-[#111111]">
      {/* Hero Section styled directly after the shared reference image */}
      <section className="relative w-full overflow-hidden pt-12 md:pt-16 pb-16 md:pb-24">
        {/* Subtle geometric isometric linework backdrop */}
        <svg
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 w-full h-[80%] pointer-events-none opacity-[0.45]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="auve-iso-grid"
              width="160"
              height="140"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M80 0 L160 40 L160 100 L80 140 L0 100 L0 40 Z"
                fill="none"
                stroke="#EAEAEF"
                strokeWidth="1.2"
              />
              <path
                d="M80 0 L80 140 M0 40 L80 80 L160 40"
                fill="none"
                stroke="#F2F2F5"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#auve-iso-grid)" />
        </svg>

        <div className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-10">
          {/* Top Centered Heading + Breadcrumb */}
          <div className="text-center mb-10 md:mb-14">
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="font-serif text-[clamp(2.5rem,5.4vw,4.25rem)] font-bold tracking-[-0.03em] leading-[1.08] lowercase text-[#111111]"
            >
              services
            </motion.h1>
            <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[12px] text-[#7A7A82]">
              <span>Home</span>
              <span aria-hidden="true">→</span>
              <span className="font-semibold text-[#111111]">Services</span>
            </div>
          </div>

          {/* Focal Centerpiece Layout echoing reference image */}
          <div className="relative max-w-[1060px] mx-auto">
            {/* Left Floating Stat Counter (Desktop) */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0, y: [0, -7, 0] }}
              transition={{
                opacity: { duration: 0.65, delay: 0.15 },
                x: { duration: 0.65, delay: 0.15 },
                y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="hidden lg:flex flex-col items-center text-center absolute left-2 top-1/2 -translate-y-1/2 z-20"
            >
              <div className="w-12 h-12 rounded-xl bg-[#111111] text-white flex items-center justify-center shadow-md mb-3">
                <PenTool className="w-5 h-5" />
              </div>
              <div className="font-serif text-[38px] font-bold leading-none text-[#111111] tabular-nums">
                40+
              </div>
              <div className="mt-1.5 text-[12px] text-[#5B5B62] font-medium">
                Brand &amp; UI Concepts
              </div>
            </motion.div>

            {/* Upper-Left Small Floating Thumbnail (Desktop) */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden md:block absolute left-[12%] lg:left-[18%] top-8 w-[88px] h-[88px] rounded-2xl overflow-hidden shadow-lg border-2 border-white bg-[#ECECEE] z-20"
            >
              <ProjectVisual theme="soleva" variant="compact" />
            </motion.div>

            {/* Upper-Right Black Icon Square (Desktop) */}
            <motion.div
              animate={{ y: [0, 10, 0], rotate: [2, -2, 2] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              className="hidden lg:flex absolute right-[13%] top-4 w-14 h-14 rounded-2xl bg-[#111111] text-white items-center justify-center shadow-xl z-20"
            >
              <Layers className="w-6 h-6" />
            </motion.div>

            {/* Mid-Right Floating Info Card (Desktop) */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
              transition={{
                opacity: { duration: 0.65, delay: 0.2 },
                x: { duration: 0.65, delay: 0.2 },
                y: { duration: 6.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
              }}
              className="hidden lg:flex items-center gap-3.5 absolute right-0 top-[46%] -translate-y-1/2 max-w-[245px] bg-white/95 backdrop-blur-xs rounded-2xl p-3 shadow-[0_16px_40px_-14px_rgba(17,17,17,0.16)] border border-black/[0.06] z-20"
            >
              <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-[#EFE7E3]">
                <img
                  src="/assets/aistudio/Carousel_12_6b74723b.jpg"
                  alt="Almost Valentine lifestyle apparel graphic"
                  className="w-full h-full object-cover object-[50%_28%]"
                />
              </div>
              <p className="text-[12.5px] leading-[1.4] font-medium text-[#111111]">
                A little bit of everything, thoughtfully designed.
              </p>
            </motion.div>

            {/* Central Rounded Visual Showcase + Overlapping Black Pill Bar */}
            <div className="relative max-w-[440px] mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: [0, -9, 0], scale: 1 }}
                transition={{
                  opacity: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                  scale: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
                  y: { duration: 6.8, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="w-full aspect-[4/3.9] rounded-[28px] overflow-hidden shadow-[0_24px_60px_-20px_rgba(17,17,17,0.18)] border border-black/[0.06] bg-[#EFE8DF]"
              >
                <ProjectVisual theme="ambers" variant="card" />
              </motion.div>
            </div>

            {/* Bottom Description */}
            <div className="max-w-[540px] mx-auto mt-10 space-y-4 px-2 sm:px-0 text-center md:text-left">
              <p className="font-serif text-[16px] sm:text-[17px] leading-[1.45] text-[#111111]">
                A little bit of everything, thoughtfully designed. Good ideas deserve thoughtful
                design.
              </p>
              <p className="text-[14px] sm:text-[14.5px] leading-[1.7] text-[#4E4E55]">
                From building a brand’s visual identity to designing digital experiences, I bring
                ideas together through strategy, creativity and a little attention to the details
                that make all the difference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Alternating Service Rows */}
      <section
        id="services-list"
        className="max-w-[1100px] mx-auto px-5 md:px-10 py-14 md:py-20 space-y-16 md:space-y-20"
      >
        {serviceRows.map((row) => (
          <Reveal key={row.title}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
              <div
                className={`md:col-span-6 ${row.align === 'right' ? 'md:order-2' : 'md:order-1'}`}
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-black/[0.06]">
                  <ServiceVisual type={row.type} />
                </div>
              </div>
              <div
                className={`md:col-span-6 space-y-4 text-center md:text-left ${
                  row.align === 'right' ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <h2 className="font-serif text-[clamp(1.65rem,2.8vw,2.15rem)] font-bold tracking-[-0.02em] text-[#111111]">
                  {row.title}
                </h2>
                <p className="text-[15px] leading-[1.68] text-[#4B4B52] max-w-md mx-auto md:mx-0">
                  {row.desc}
                </p>
                <div className="pt-2 flex justify-center md:justify-start">
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-2.5 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Service Guide</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Design Retainers */}
      <section className="max-w-[1160px] mx-auto px-5 md:px-10 py-16 md:py-20">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h2 className="font-serif text-[clamp(1.85rem,3vw,2.45rem)] font-bold tracking-[-0.02em] text-[#111111]">
            Design Retainers
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.65] text-[#4B4B52]">
            Ongoing creative support, tailored to the kind of work your brand needs.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 items-center">
          {retainers.map((plan) => (
            <Reveal key={plan.num}>
              <div
                className={`rounded-2xl p-8 md:p-10 flex flex-col justify-between text-center md:text-left transition-transform duration-300 hover:-translate-y-1 ${
                  plan.featured
                    ? 'bg-[#141416] text-white md:-mx-4 relative z-10 min-h-[380px] shadow-2xl'
                    : 'bg-[#F3F3F5] text-[#111111] min-h-[330px] border border-black/[0.05]'
                }`}
              >
                <div>
                  <span
                    className={`font-serif text-[26px] font-bold tabular-nums leading-none block mb-5 ${
                      plan.featured ? 'text-[#d81159]' : 'text-[#d81159]'
                    }`}
                  >
                    {plan.num}
                  </span>
                  <h3 className="font-serif text-[21px] sm:text-[22px] font-bold leading-[1.28] tracking-[-0.015em] mb-4">
                    {plan.title}
                  </h3>
                  <p
                    className={`text-[14px] leading-[1.68] ${
                      plan.featured ? 'text-white/85' : 'text-[#4B4B52]'
                    }`}
                  >
                    {plan.desc}
                  </p>
                </div>

                <p
                  className={`pt-8 mt-8 border-t text-[13px] italic ${
                    plan.featured
                      ? 'border-white/15 text-white/75'
                      : 'border-black/10 text-[#5B5B62]'
                  }`}
                >
                  {plan.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center space-y-5">
          <p className="font-serif text-[17px] md:text-[19px] text-[#111111]">
            Good design is an ongoing conversation. Let’s keep yours going.
          </p>
          <button
            type="button"
            onClick={() => onOpenInquiry('Monthly Design Retainer')}
            className="inline-flex items-center gap-2 px-8 py-3 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/25 active:scale-[0.98] whitespace-nowrap"
          >
            Discuss a Retainer
            <ArrowRight className="w-4 h-4" />
          </button>
        </Reveal>
      </section>

      <ProcessHorizontal onAction={() => onOpenInquiry()} />

      <CTASection
        title="Have a project in mind?"
        subtitle="Let’s create something meaningful together."
        buttonLabel="Start a Project"
        onAction={() => onOpenInquiry()}
      />
    </div>
  );
};
