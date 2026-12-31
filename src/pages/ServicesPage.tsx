import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { CTASection, ParallaxLayer, ProcessHorizontal, Reveal, TextReveal } from '../components/SharedUI';

export const ServicesPage: React.FC<{
  onOpenInquiry: (preset?: string) => void;
}> = ({ onOpenInquiry }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const serviceRows = [
    {
      num: '01',
      label: 'Brand Identity',
      id: 'service-brand',
      title: 'Brand Identity Design',
      desc: 'Creating distinctive brand identities that communicate clearly and stand out visually.',
      backdrop: '/assets/aistudio/image_8bd8821a.png',
      backdropMode: 'center' as const,
      href: '/assets/aistudio/1__1__030f97a8.pdf',
      filename: 'AUVE-Brand-Identity-Service-Guide-2027.pdf',
      align: 'left' as const,
    },
    {
      num: '02',
      label: 'UI/UX Design',
      id: 'service-uiux',
      title: 'UI/UX Design',
      desc: 'Designing modern digital experiences for websites, apps, and digital products.',
      backdrop: '/assets/aistudio/image_c92d9f0a.png',
      backdropMode: 'rotated' as const,
      href: '/assets/aistudio/auve-ui-ux-design_a7d2bb5e.pdf',
      filename: 'AUVE-UI-UX-Design-Service-Guide.pdf',
      align: 'right' as const,
    },
    {
      num: '03',
      label: 'Social Media',
      id: 'service-social',
      title: 'Social Media Management',
      desc: 'Crafting cohesive visual content that keeps your brand consistent, sharp, and unmistakable across feeds.',
      backdrop: '/assets/aistudio/image_61df7066.png',
      backdropMode: 'center' as const,
      href: '/guides/auve-social-media-guide.pdf',
      filename: 'auve-social-media-guide.pdf',
      align: 'left' as const,
    },
  ];

  const capabilityChips = [
    { label: 'Brand Identity', target: 'service-brand' },
    { label: 'UI/UX Design', target: 'service-uiux' },
    { label: 'Social Media', target: 'service-social' },
    { label: 'Retainers', target: 'design-retainers' },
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
      {/* Split-Screen Editorial Hero inspired by uploaded reference layout */}
      <section className="relative w-full overflow-hidden bg-white pt-6 md:pt-8 pb-10 md:pb-16">
        <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20">
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-stretch min-h-[540px] lg:min-h-[620px]">
            {/* Left Clean White Editorial Panel */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-white lg:pr-12 xl:pr-16 py-6 md:py-10 lg:py-12 relative z-10">
              <div className="space-y-6 md:space-y-7">
                {/* Eyebrow line + text */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="flex items-center gap-4"
                >
                  <span className="h-[2px] w-10 bg-[#111111] shrink-0" aria-hidden="true" />
                  <span className="text-[12.5px] font-medium tracking-[0.02em] text-[#4E4E55]">
                    AUVÉ Creative Services
                  </span>
                </motion.div>

                {/* Oversized editorial headline + inline circular avatar & arrow button */}
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.06 }}
                  className="font-serif text-[clamp(2.55rem,4.7vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#111111]"
                >
                  <TextReveal immediate delay={0.08}>Thoughtful</TextReveal>
                  <TextReveal immediate delay={0.16}>Design for</TextReveal>
                  <TextReveal immediate delay={0.24}>
                    <span className="inline-flex items-center flex-wrap gap-x-3 gap-y-2 align-middle">
                      <span>Modern Brands</span>
                      <span className="inline-flex items-center -space-x-2 align-middle">
                        <img
                          src="/assets/aistudio/WhatsApp_Image_2026-04-27_at_10.42.37_PM_e270826e.jpeg"
                          alt="Rabia, founder of AUVÉ"
                          className="w-10 h-10 md:w-11 md:h-11 rounded-full object-cover object-top border-2 border-white shadow-sm"
                        />
                        <button
                          type="button"
                          onClick={() => onOpenInquiry()}
                          aria-label="Start a project with AUVÉ"
                          className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-[#F3F3F5] hover:bg-[#d81159] hover:text-white text-[#111111] border-2 border-white flex items-center justify-center shadow-sm transition-colors"
                        >
                          <ArrowDownRight className="w-4 h-4" />
                        </button>
                      </span>
                    </span>
                  </TextReveal>
                </motion.h1>

                {/* Hairline divider + Intro Copy + CTA + Scroll circle */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.14 }}
                  className="pt-5 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-end justify-between gap-6"
                >
                  <div className="space-y-5 max-w-[380px]">
                    <p className="text-[13.5px] md:text-[14.5px] leading-[1.65] text-[#55555C]">
                      From building a brand’s visual identity to designing digital experiences, we
                      bring ideas together through strategy, creativity, and sharp attention to
                      detail.
                    </p>
                    <button
                      type="button"
                      onClick={() => scrollToSection('services-list')}
                      className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#d81159] hover:bg-[#b80d4b] text-white text-[12px] font-semibold uppercase tracking-[0.1em] transition-all hover:shadow-lg hover:shadow-[#d81159]/25 active:scale-[0.98] whitespace-nowrap"
                    >
                      Explore Services
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToSection('services-list')}
                    aria-label="Scroll to services"
                    className="w-[68px] h-[68px] shrink-0 rounded-full border border-black/10 hover:border-[#d81159]/40 bg-white flex flex-col items-center justify-center gap-0.5 text-[#111111] hover:text-[#d81159] transition-colors shadow-[0_8px_24px_-12px_rgba(17,17,17,0.16)]"
                  >
                    <span className="text-[10.5px] font-medium">Scroll</span>
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              </div>

              {/* Bottom Core Capabilities Pill Tags */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="pt-10 lg:pt-14 space-y-3.5 lg:max-w-[245px] xl:max-w-[300px]"
              >
                <p className="font-serif text-[20px] font-bold tracking-[-0.015em] text-[#111111]">
                  Core capabilities
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {capabilityChips.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => scrollToSection(chip.target)}
                      className="px-4 py-1.5 rounded-full border border-black/10 hover:border-[#d81159] hover:text-[#d81159] bg-white text-[12px] font-medium text-[#3A3A40] transition-colors whitespace-nowrap"
                    >
                      {chip.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => scrollToSection('services-list')}
                    aria-label="Browse all services"
                    className="w-8 h-8 rounded-full border border-black/10 hover:border-[#d81159] hover:bg-[#d81159] hover:text-white flex items-center justify-center text-[#111111] transition-colors"
                  >
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Right Soft Pastel + Fluted Glass Artwork Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative min-h-[420px] sm:min-h-[480px] lg:min-h-full rounded-[28px] overflow-hidden bg-[#E5E8EC] flex flex-col justify-between p-6 sm:p-8 lg:p-10"
            >
              {/* Soft abstract pastel backdrop echoing Image 1 */}
              <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-[#EAECEF] via-[#E4E7EE] to-[#DDE2E7]" />
                <img
                  src="/assets/aistudio/image_1a01e494.png"
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-80 mix-blend-normal"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/38 via-transparent to-white/25" />
                {/* Soft pastel orbs behind the glass */}
                <div className="absolute -top-12 -right-10 w-64 h-64 rounded-full bg-[#FF78B4]/55 blur-3xl" />
                <div className="absolute bottom-8 left-[22%] w-56 h-56 rounded-full bg-[#A88BFF]/45 blur-3xl" />
                <div className="absolute bottom-0 right-[12%] w-48 h-48 rounded-full bg-[#FF9A4D]/55 blur-3xl" />
                {/* Iconic vertical fluted glass refraction pane */}
                <div
                  className="hidden sm:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[56%] h-[68%] rounded-full backdrop-blur-[5px] border border-white/25"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, rgba(255,255,255,0.28) 0px, rgba(255,255,255,0.06) 4px, rgba(20,16,32,0.12) 8px, rgba(255,255,255,0.18) 11px)',
                  }}
                />
              </div>

              {/* Top-Right Translucent Glass Card */}
              <div className="relative z-10 flex justify-end">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full max-w-[235px] rounded-2xl bg-white/28 backdrop-blur-md border border-white/45 p-4 text-white shadow-[0_14px_32px_-16px_rgba(17,17,17,0.3)] space-y-3.5"
                >
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/55" />
                    <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                  </div>
                  <p className="text-[12.5px] leading-[1.45] font-medium text-white drop-shadow-xs">
                    Good ideas deserve thoughtful, unmistakable design.
                  </p>
                  <div className="flex items-center gap-2">
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-04-27_at_10.42.37_PM_e270826e.jpeg"
                      alt="Rabia"
                      className="w-6 h-6 rounded-full object-cover object-top border border-white/70"
                    />
                    <span className="text-[11px] font-medium text-white/95">@auve_studio</span>
                  </div>
                  <div className="pt-1 flex items-center justify-between border-t border-white/25">
                    <span className="text-[11.5px] font-medium text-white/95">Book a call</span>
                    <button
                      type="button"
                      onClick={() => onOpenInquiry()}
                      aria-label="Book a consultation call"
                      className="w-8 h-8 rounded-full bg-white text-[#111111] hover:bg-[#d81159] hover:text-white flex items-center justify-center transition-colors shadow-xs"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Bottom Stats Overlay on Right Visual */}
              <div className="relative z-10 lg:pl-[175px] xl:pl-[185px] pt-12 space-y-3 text-white">
                <p className="text-[11.5px] leading-[1.45] text-white/90 max-w-[250px] drop-shadow-xs">
                  Independent creative studio delivering brand, web, and social systems with care.
                </p>
                <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
                  <div className="flex items-end gap-2.5">
                    <span className="font-serif text-[22px] sm:text-[25px] font-bold leading-none drop-shadow-xs">
                      Brand
                      <br />
                      Concepts
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToSection('services-list')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-[#111111] text-[12px] font-semibold hover:bg-[#d81159] hover:text-white transition-colors shadow-sm"
                    >
                      <span>40+</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="flex items-end gap-2.5">
                    <span className="font-serif text-[22px] sm:text-[25px] font-bold leading-none drop-shadow-xs">
                      Client
                      <br />
                      Projects
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToSection('design-retainers')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-[#111111] text-[12px] font-semibold hover:bg-[#d81159] hover:text-white transition-colors shadow-sm"
                    >
                      <span>15+</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating White Bridge Card spanning left → right (echoing Image 1) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="lg:absolute lg:bottom-8 lg:left-[28%] xl:left-[29%] lg:w-[345px] xl:w-[390px] z-20 rounded-2xl bg-white p-3.5 sm:p-4 shadow-[0_22px_50px_-18px_rgba(17,17,17,0.18)] border border-black/[0.06] flex items-center gap-4"
            >
              <div className="w-[88px] h-[88px] sm:w-[98px] sm:h-[98px] shrink-0 rounded-xl overflow-hidden bg-[#141118]">
                <img
                  src="/assets/aistudio/image_8bd8821a.png"
                  alt="AUVÉ design studio preview"
                  className="w-full h-full object-cover object-[50%_46%]"
                />
              </div>
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-[15px] sm:text-[16px] font-bold text-[#111111] leading-snug truncate">
                    A little bit of everything
                  </h2>
                  <button
                    type="button"
                    onClick={() => scrollToSection('services-list')}
                    aria-label="Explore service guides"
                    className="w-7 h-7 shrink-0 rounded-full border border-black/10 hover:border-[#d81159] hover:bg-[#d81159] hover:text-white flex items-center justify-center text-[#111111] transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[12px] leading-[1.55] text-[#55555C]">
                  Brand identity, UI/UX design, and social direction built thoughtfully from
                  concept to launch.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Alternating Service Rows with uploaded artwork backdrops */}
      <section
        id="services-list"
        className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 md:py-20 space-y-18 md:space-y-24"
      >
        {serviceRows.map((row) => (
          <Reveal key={row.title}>
            <div
              id={row.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center scroll-mt-24"
            >
              <div
                className={`md:col-span-6 ${row.align === 'right' ? 'md:order-2' : 'md:order-1'}`}
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-black/[0.06] bg-[#0B0A0F] shadow-[0_20px_50px_-24px_rgba(17,17,17,0.28)] group">
                  <ParallaxLayer offset={18}>
                    {row.backdropMode === 'rotated' ? (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 overflow-hidden [container-type:size] pointer-events-none"
                      >
                        <img
                          src={row.backdrop}
                          alt=""
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100cqh] h-[100cqw] scale-[1.12] max-w-none rotate-90 object-cover object-center transition-transform duration-700 group-hover:scale-[1.16]"
                        />
                      </div>
                    ) : (
                      <img
                        src={row.backdrop}
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-cover object-[50%_46%] scale-[1.1] transition-transform duration-700 group-hover:scale-[1.14]"
                      />
                    )}
                  </ParallaxLayer>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/58 via-black/10 to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.22em] text-white/75 mb-1">
                        {row.num} · AUVÉ Service
                      </span>
                      <span className="font-serif text-[20px] sm:text-[22px] font-bold leading-tight drop-shadow-xs">
                        {row.label}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={`md:col-span-6 space-y-5 text-center md:text-left ${
                  row.align === 'right' ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <h2 className="font-serif text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold tracking-[-0.02em] leading-[1.15] text-[#111111]">
                  <TextReveal>{row.title}</TextReveal>
                </h2>
                <p className="text-[15.5px] md:text-[16.5px] leading-[1.7] text-[#4B4B52] max-w-lg mx-auto md:mx-0">
                  {row.desc}
                </p>
                <div className="pt-2 flex justify-center md:justify-start">
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-3 text-[13.5px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-colors whitespace-nowrap"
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
      <section
        id="design-retainers"
        className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 md:py-22 scroll-mt-24"
      >
        <Reveal className="text-center max-w-2xl mx-auto mb-12 space-y-3.5">
          <h2 className="font-serif text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold tracking-[-0.02em] text-[#111111]">
            <TextReveal>Design Retainers</TextReveal>
          </h2>
          <p className="text-[15.5px] md:text-[16.5px] leading-[1.68] text-[#4B4B52]">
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
          <p className="font-serif text-[18px] md:text-[20px] text-[#111111]">
            Good design is an ongoing conversation. Let’s keep yours going.
          </p>
          <button
            type="button"
            onClick={() => onOpenInquiry('Monthly Design Retainer')}
            className="inline-flex items-center gap-2 px-8 py-3 text-[13.5px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/25 active:scale-[0.98] whitespace-nowrap"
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
        backdropImage="/assets/aistudio/image_9fab1da3.png"
        backdropClassName="absolute top-1/2 left-[66%] -translate-x-1/2 -translate-y-1/2 w-[100cqh] h-[136cqw] max-w-none -rotate-90 object-cover object-center"
      />
    </div>
  );
};
