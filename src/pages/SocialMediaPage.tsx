import React from 'react';
import { motion } from 'framer-motion';
import {
  SOCIAL_FAQS,
  SOCIAL_INDIVIDUAL_SERVICES,
  SOCIAL_MONTHLY_PLANS,
} from '../data/studioData';
import { CTASection, FaqAccordion, MarqueeTicker, ProcessHorizontal, Reveal } from '../components/SharedUI';
import { ServiceVisual } from '../components/StudioVisuals';

export const SocialMediaPage: React.FC<{
  onOpenInquiry: (preset?: string) => void;
}> = ({ onOpenInquiry }) => {
  const perfectFor = [
    'Businesses building their social media presence',
    'Brands that need consistent visual content',
    'Founders who want professional-looking posts',
    'Brands launching campaigns or promotions',
  ];

  const deliverables = [
    'High-resolution designs',
    'Consistent visual style aligned with your brand',
    'Social-media optimized formats',
    'Editable templates (when applicable)',
  ];


  return (
    <div className="w-full">
      {/* Centered Hero with kinetic magenta & black dots (wireframe 5) */}
      <section className="relative max-w-[1160px] mx-auto px-5 md:px-10 pt-10 md:pt-14 pb-16 text-center overflow-hidden">
        <div className="relative max-w-[680px] mx-auto h-[290px] sm:h-[340px] flex items-center justify-center mb-6">
          {/* Kinetic floating dots echoing wireframe 5 */}
          <motion.span
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-8 sm:left-16 top-8 w-11 h-11 rounded-full bg-[#d81159]"
          />
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-0 sm:left-4 top-1/2 w-10 h-10 rounded-full bg-[#111111]"
          />
          <motion.span
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-16 sm:left-28 bottom-6 w-7 h-7 rounded-full bg-[#d81159]"
          />
          <motion.span
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="absolute right-10 sm:right-16 top-10 w-10 h-10 rounded-full bg-[#d81159]"
          />
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute right-2 sm:right-4 top-1/2 w-9 h-9 rounded-full bg-[#111111]"
          />
          <motion.span
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            className="absolute right-16 sm:right-24 bottom-8 w-8 h-8 rounded-full bg-[#d81159]"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 w-[230px] sm:w-[270px] h-[270px] sm:h-[310px] rounded-2xl overflow-hidden bg-[#ECECEE] border border-black/10 shadow-xl"
          >
            <ServiceVisual type="social" />
          </motion.div>
        </div>

        <h1 className="text-[clamp(1.9rem,3.6vw,2.65rem)] font-medium tracking-[0.04em] uppercase text-[#111111] mb-6">
          Social Media Management
        </h1>

        <div className="max-w-[780px] mx-auto bg-[#141416] text-white rounded-xl px-6 sm:px-10 py-7 shadow-lg">
          <p className="text-[clamp(1.1rem,2.1vw,1.45rem)] font-semibold leading-[1.4]">
            Designing cohesive social content that builds visual clarity, consistency, and instant
            brand recognition.
          </p>
        </div>

        <div className="mt-7">
          <button
            type="button"
            onClick={() => onOpenInquiry('Social Media Management')}
            className="px-8 py-3 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-md transition-colors"
          >
            Start a Project
          </button>
        </div>
      </section>

      {/* Light Problem Band */}
      <section className="w-full bg-[#ECECEE] py-14 md:py-18 px-5 text-center">
        <Reveal className="max-w-[660px] mx-auto space-y-4">
          <h2 className="text-[18px] md:text-[20px] font-semibold text-[#111111]">
            Struggling to maintain a consistent social media presence?
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.7] text-[#3B3B42]">
            Many businesses post regularly on social media but struggle to maintain a clear visual
            identity. Posts may look inconsistent, designs vary from one post to another, and the
            overall feed lacks structure. Without a consistent design approach, even valuable
            content can fail to capture attention or build recognition for the brand.
          </p>
        </Reveal>
      </section>

      {/* How AUVÉ Helps */}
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
            AUVÉ designs social media content that aligns with your brand identity and communicates
            your message clearly. From post designs to carousel layouts and simple motion graphics,
            the goal is to create visual content that feels cohesive and professional across
            platforms.
          </p>
        </Reveal>
      </section>

      {/* Perfect For */}
      <section className="max-w-[1120px] mx-auto px-5 md:px-10 py-8">
        <Reveal>
          <h2 className="text-[clamp(1.65rem,2.6vw,2rem)] font-bold text-center text-[#111111] mb-10">
            This Service Is Perfect For
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {perfectFor.map((label, i) => (
              <div key={label} className="text-center space-y-3">
                <div className="aspect-[4/3.4] rounded-xl bg-[#ECECEE] border border-black/[0.04] flex items-center justify-center">
                  <span className="font-mono text-[26px] font-medium text-[#111111]/25 tabular-nums">
                    0{i + 1}
                  </span>
                </div>
                <p className="text-[14px] text-[#2B2B30] leading-[1.45]">{label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Individual Design Services */}
      <section className="max-w-[1100px] mx-auto px-5 md:px-10 py-14 md:py-18">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,3vw,2.15rem)] font-bold text-center text-[#111111] mb-12">
            Individual Design Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-6">
              <div className="rounded-xl overflow-hidden bg-[#ECECEE] border border-black/[0.06]">
                <div className="h-[300px]">
                  <ServiceVisual type="social" />
                </div>
                <div className="p-5 flex justify-center bg-[#ECECEE]">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('Social Media Management')}
                    className="px-8 py-2.5 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-md transition-colors"
                  >
                    Book Service
                  </button>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 divide-y divide-black/15">
              {SOCIAL_INDIVIDUAL_SERVICES.map((svc) => (
                <div key={svc.id} className="py-5">
                  <h3 className="text-[17px] font-semibold text-[#111111]">{svc.title}</h3>
                  <p className="mt-1 text-[14px] text-[#4B4B52]">{svc.description}</p>
                  <p className="mt-1.5 text-[13px] italic font-medium text-[#d81159] tabular-nums">
                    {svc.price}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Monthly Design Support */}
      <section className="max-w-[1100px] mx-auto px-5 md:px-10 py-10 md:py-16">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,3vw,2.15rem)] font-bold text-center text-[#111111] mb-12">
            Monthly Design Support
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-6">
              <div className="rounded-xl overflow-hidden bg-[#141416] text-white p-8 min-h-[290px] flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/55">
                    Monthly Retainer
                  </span>
                  <h3 className="font-serif italic text-[30px] leading-tight mt-3">
                    Consistent feeds without the last-minute scramble.
                  </h3>
                </div>
                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('Monthly Design Retainer')}
                    className="px-8 py-2.5 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-md transition-colors"
                  >
                    Book Service
                  </button>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 divide-y divide-black/15">
              {SOCIAL_MONTHLY_PLANS.map((plan) => (
                <div key={plan.id} className="py-5">
                  <h3 className="text-[18px] font-semibold text-[#111111]">{plan.title}</h3>
                  <p className="mt-1 text-[14px] text-[#4B4B52]">{plan.description}</p>
                  <p className="mt-1.5 text-[13px] italic font-medium text-[#d81159] tabular-nums">
                    {plan.price}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Deliverables 2x2 */}
      <section className="max-w-[920px] mx-auto px-5 py-12 text-center">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,3vw,2.1rem)] font-bold text-[#111111] mb-8">
            Deliverables
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {deliverables.map((d) => (
              <div
                key={d}
                className="bg-[#ECECEE] rounded-lg py-5 px-6 text-[15px] font-medium text-[#111111]"
              >
                {d}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <ProcessHorizontal onAction={() => onOpenInquiry('Social Media Design')} />

      {/* FAQ */}
      <section className="max-w-[1040px] mx-auto px-5 md:px-10 py-16">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,3vw,2.2rem)] font-bold text-center text-[#111111] mb-10">
            FAQ
          </h2>
          <FaqAccordion items={SOCIAL_FAQS} />
        </Reveal>
      </section>

      <CTASection
        title="Need consistent social media design?"
        subtitle="Let’s create visual content that keeps your brand looking professional online."
        buttonLabel="Start a Project"
        onAction={() => onOpenInquiry('Social Media Management')}
      />

      <MarqueeTicker />
    </div>
  );
};
