import React from 'react';
import { motion } from 'framer-motion';
import { BRAND_FAQS, BRAND_PACKAGES } from '../data/studioData';
import {
  CTASection,
  FaqAccordion,
  MarqueeTicker,
  ProcessHorizontal,
  Reveal,
} from '../components/SharedUI';
import { ProjectVisual } from '../components/StudioVisuals';

export const BrandIdentityPage: React.FC<{
  onOpenInquiry: (preset?: string) => void;
}> = ({ onOpenInquiry }) => {
  const deliverables = [
    'Primary logo',
    'Secondary logo variations',
    'Icon mark',
    'Color palette',
    'Typography system',
    'Brand guideline PDF',
    'Final files in multiple formats',
  ];

  const timeline = [
    { week: 'Week 1', task: 'Discovery and brand research' },
    { week: 'Week 2', task: 'Concept development' },
    { week: 'Week 3', task: 'Design refinement' },
    { week: 'Week 4', task: 'Final delivery and brand assets' },
  ];

  const perfectFor = [
    { title: 'Early-stage founders', theme: 'nazakat' as const },
    { title: 'Brands refreshing their look', theme: 'ambers' as const },
    { title: 'Product & lifestyle launches', theme: 'almost' as const },
    { title: 'Studios ready to scale', theme: 'herbelle' as const },
  ];

  return (
    <div className="w-full">
      {/* Centered Hero with 4-card fanned visual board (wireframe 6) */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-10 pt-10 md:pt-14 pb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[clamp(2rem,3.6vw,2.75rem)] font-medium tracking-[0.04em] uppercase text-[#111111] mb-10"
        >
          Brand Identity Design
        </motion.h1>

        {/* Animated Fan of 4 Identity Boards */}
        <div className="relative h-[240px] sm:h-[310px] max-w-[920px] mx-auto flex items-center justify-center group mb-10">
          {[
            { theme: 'nazakat' as const, rot: -10, x: -24, z: 10 },
            { theme: 'almost' as const, rot: -3, x: -8, z: 20 },
            { theme: 'aelia' as const, rot: 3, x: 8, z: 30 },
            { theme: 'ambers' as const, rot: 10, x: 24, z: 15 },
          ].map((card, i) => (
            <motion.div
              key={card.theme}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: card.rot }}
              whileHover={{ y: -14, rotate: card.rot * 0.4, scale: 1.04, zIndex: 40 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="w-[140px] sm:w-[215px] -mx-7 sm:-mx-5 aspect-[3/3.6] rounded-xl overflow-hidden shadow-lg border border-black/10 bg-[#ECECEE] shrink-0 relative"
              style={{
                zIndex: card.z,
              }}
            >
              <ProjectVisual theme={card.theme} variant="compact" />
            </motion.div>
          ))}
        </div>

        <p className="text-[18px] md:text-[22px] leading-[1.45] text-[#111111] max-w-[640px] mx-auto text-balance">
          Building thoughtful and distinctive brand identities that help businesses communicate
          clearly and stand out.
        </p>

        <div className="mt-7">
          <button
            type="button"
            onClick={() => onOpenInquiry('Brand Identity Design')}
            className="px-8 py-3 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-md transition-all hover:shadow-lg hover:shadow-[#d81159]/25"
          >
            Start a Project
          </button>
        </div>
      </section>

      {/* Light Problem Statement Band */}
      <section className="w-full bg-[#ECECEE] py-14 md:py-18 px-5 text-center">
        <Reveal className="max-w-[660px] mx-auto space-y-4">
          <h2 className="text-[18px] md:text-[20px] font-semibold text-[#111111]">
            Is your brand communicating the right message?
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.7] text-[#3B3B42]">
            Many businesses start with a logo but struggle to build a cohesive brand identity.
            Colors change across platforms, typography lacks consistency, and the brand begins to
            feel scattered rather than intentional. Without a strong visual system, even great
            businesses can appear unpolished or difficult to recognize.
          </p>
        </Reveal>
      </section>

      {/* How AUVÉ Helps with angled accents */}
      <section className="relative max-w-[1100px] mx-auto px-5 py-16 md:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden md:block absolute -left-8 top-12 w-40 h-9 rounded-full bg-[#D1D1D6] -rotate-12"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-10 bottom-12 w-40 h-9 rounded-full bg-[#B4B4BC] rotate-12"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute -right-8 top-12 w-40 h-9 rounded-full bg-[#B4B4BC] rotate-12"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute right-10 bottom-12 w-40 h-9 rounded-full bg-[#D1D1D6] -rotate-12"
        />

        <Reveal className="relative z-10 max-w-[540px] mx-auto text-center space-y-4">
          <h2 className="text-[clamp(1.75rem,3vw,2.2rem)] font-bold text-[#111111]">
            How AUVÉ Helps
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.7] text-[#3B3B42]">
            We turn scattered visuals into one cohesive identity system. From primary logo marks
            and balanced color palettes to typography hierarchies and brand guidelines, every
            touchpoint works together so your audience recognizes you instantly.
          </p>
        </Reveal>
      </section>

      {/* This Service Is Perfect For */}
      <section className="max-w-[1120px] mx-auto px-5 md:px-10 py-10">
        <Reveal>
          <h2 className="text-[clamp(1.65rem,2.6vw,2rem)] font-bold text-center text-[#111111] mb-10">
            This Service Is Perfect For
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {perfectFor.map((card) => (
              <div key={card.title} className="text-center space-y-3">
                <div className="aspect-[4/3.5] rounded-xl overflow-hidden bg-[#ECECEE] border border-black/[0.05]">
                  <ProjectVisual theme={card.theme} variant="compact" />
                </div>
                <p className="text-[14px] font-medium text-[#222226]">{card.title}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Brand Identity Packages 2x2 Grid */}
      <section className="max-w-[1040px] mx-auto px-5 md:px-10 py-16 md:py-20">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,3vw,2.2rem)] font-bold text-center text-[#111111] mb-12">
            Brand Identity Packages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BRAND_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className="rounded-xl overflow-hidden border border-black/[0.08] bg-white flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-24 bg-[#ECECEE] px-6 flex items-end pb-4">
                  <span className="text-[11px] font-mono text-[#555] uppercase tracking-wider">
                    AUVÉ Package
                  </span>
                </div>
                <div className="p-7 bg-[#18181A] text-white flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[20px] font-semibold">{pkg.name}</h3>
                    <p className="mt-2 text-[14px] leading-[1.55] text-white/80">
                      {pkg.description}
                    </p>
                    <div className="mt-5">
                      <span className="text-[12px] font-semibold uppercase tracking-wider text-white/60">
                        Includes
                      </span>
                      <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-[13px] text-white/90">
                        {pkg.includes.map((inc) => (
                          <li key={inc} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#d81159] shrink-0" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-7 pt-5 border-t border-white/10 space-y-4">
                    <p className="text-[14px] font-semibold tabular-nums text-white">{pkg.price}</p>
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(pkg.name)}
                      className="px-6 py-2.5 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-md transition-colors"
                    >
                      {pkg.cta}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Deliverables & Typical Project Timeline */}
      <section className="max-w-[1040px] mx-auto px-5 md:px-10 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal>
            <h2 className="text-[26px] font-bold text-center text-[#111111] mb-6">Deliverables</h2>
            <div className="bg-[#ECECEE] rounded-xl p-8 space-y-3.5 text-center">
              {deliverables.map((d) => (
                <div key={d} className="text-[15px] text-[#222226] py-1">
                  {d}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-[26px] font-bold text-center text-[#111111] mb-6">
              Typical Project Timeline
            </h2>
            <div className="bg-[#ECECEE] rounded-xl p-8 space-y-5 text-center flex flex-col justify-center h-[calc(100%-56px)]">
              {timeline.map((t) => (
                <div key={t.week}>
                  <div className="text-[13px] font-semibold text-[#d81159]">{t.week}</div>
                  <div className="text-[15px] text-[#222226] mt-0.5">{t.task}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <ProcessHorizontal onAction={() => onOpenInquiry('Brand Identity Design')} />

      <section className="max-w-[1040px] mx-auto px-5 md:px-10 py-14">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,3vw,2.2rem)] font-bold text-center text-[#111111] mb-10">
            FAQ
          </h2>
          <FaqAccordion items={BRAND_FAQS} />
        </Reveal>
      </section>

      <CTASection
        title="Ready to build your brand identity?"
        subtitle="Let’s create a brand that feels intentional, distinctive, and built to grow with your business."
        buttonLabel="Start a Project"
        onAction={() => onOpenInquiry('Brand Identity Design')}
      />

      <MarqueeTicker />
    </div>
  );
};
