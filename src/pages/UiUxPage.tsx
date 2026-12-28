import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UIUX_FAQS, UIUX_SERVICES } from '../data/studioData';
import { CTASection, FaqAccordion, MarqueeTicker, ProcessHorizontal, Reveal } from '../components/SharedUI';
import { ServiceVisual } from '../components/StudioVisuals';

export const UiUxPage: React.FC<{
  onOpenInquiry: (preset?: string) => void;
}> = ({ onOpenInquiry }) => {
  const [selectedService, setSelectedService] = useState(UIUX_SERVICES[0].id);
  const currentService =
    UIUX_SERVICES.find((s) => s.id === selectedService) || UIUX_SERVICES[0];

  const perfectFor = [
    'Startups building a new digital product',
    'Businesses redesigning an existing website',
    'Companies launching a mobile application',
    'Founders improving the usability of their platform',
  ];

  const deliverables = [
    'Wireframes',
    'High-fidelity UI designs',
    'Design system / style guide',
    'Figma design files',
    'Prototype for interaction preview',
  ];


  return (
    <div className="w-full">
      {/* Split Hero with overlapping tilted screens (wireframe 4) */}
      <section className="max-w-[1160px] mx-auto px-5 md:px-10 pt-12 md:pt-16 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-5"
          >
            <h1 className="text-[clamp(2.35rem,4.2vw,3.3rem)] font-medium tracking-[-0.03em] text-[#111111]">
              UI / UX Design
            </h1>
            <p className="text-[18px] leading-[1.55] text-[#2B2B30] max-w-md">
              Designing intuitive digital experiences that combine usability, clarity, and
              thoughtful visual design.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenInquiry('UI/UX Design')}
                className="px-8 py-3 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-md transition-colors"
              >
                Start a Project
              </button>
            </div>
          </motion.div>

          <div className="lg:col-span-7 relative h-[340px] sm:h-[400px] flex items-center justify-center">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute right-10 sm:right-20 top-4 w-[180px] sm:w-[215px] h-[300px] sm:h-[360px] rounded-2xl bg-[#18181A] shadow-2xl rotate-[8deg] p-5 text-white flex flex-col justify-between"
            >
              <div className="flex justify-between text-[10px] text-white/50">
                <span>9:41</span>
                <span className="text-[#d81159]">●</span>
              </div>
              <div className="space-y-2.5">
                <div className="h-3 w-2/3 bg-white/85 rounded-xs" />
                <div className="h-20 bg-white/10 rounded-lg" />
                <div className="h-2 w-full bg-white/20 rounded-full" />
                <div className="h-2 w-4/5 bg-white/20 rounded-full" />
              </div>
              <div className="h-8 bg-[#d81159] rounded-md flex items-center justify-center text-[11px] font-semibold">
                Explore App
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 -translate-x-10 sm:-translate-x-14 w-[185px] sm:w-[220px] h-[305px] sm:h-[365px] rounded-2xl bg-[#F4F4F6] border border-black/10 shadow-xl -rotate-[4deg] p-5 flex flex-col justify-between"
            >
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-semibold text-[#111]">Studio UI</span>
                <span className="w-5 h-5 rounded-full bg-[#d81159]/15" />
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-white rounded-lg shadow-xs space-y-1.5">
                  <div className="h-2 w-1/2 bg-[#111] rounded-full" />
                  <div className="h-1.5 w-4/5 bg-black/15 rounded-full" />
                </div>
                <div className="p-3 bg-white rounded-lg shadow-xs space-y-1.5">
                  <div className="h-2 w-2/5 bg-[#d81159] rounded-full" />
                  <div className="h-1.5 w-full bg-black/15 rounded-full" />
                </div>
                <div className="p-3 bg-white rounded-lg shadow-xs h-16" />
              </div>
              <div className="flex justify-between text-[10px] text-[#666]">
                <span>Home</span>
                <span className="text-[#d81159] font-semibold">Flow</span>
                <span>Profile</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Light Problem Band */}
      <section className="w-full bg-[#ECECEE] py-14 md:py-18 px-5 text-center">
        <Reveal className="max-w-[660px] mx-auto space-y-4">
          <h2 className="text-[18px] md:text-[20px] font-semibold text-[#111111]">
            Is your product easy to use?
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.7] text-[#3B3B42]">
            Many digital products struggle with interfaces that feel confusing or visually
            inconsistent. Users may find it difficult to navigate the product, understand actions,
            or complete simple tasks. Without thoughtful UX structure and clear visual hierarchy,
            even powerful products can feel frustrating to use.
          </p>
        </Reveal>
      </section>

      {/* How AUVÉ Helps flanked by peeking panels */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-28 h-48 rounded-r-xl bg-[#ECECEE]"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-28 h-48 rounded-l-xl bg-[#ECECEE]"
        />
        <Reveal className="max-w-[540px] mx-auto px-5 text-center space-y-4">
          <h2 className="text-[clamp(1.75rem,3vw,2.2rem)] font-bold text-[#111111]">
            How AUVÉ Helps
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.7] text-[#3B3B42]">
            AUVÉ designs digital interfaces that focus on both usability and visual clarity. Each
            project balances user experience principles with modern interface design to create
            products that feel intuitive and visually refined. From wireframes to polished UI
            screens, the goal is to create interfaces that users can navigate effortlessly.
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
                <div className="aspect-[4/3.4] rounded-xl bg-[#ECECEE] border border-black/[0.04] flex items-center justify-center p-6">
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

      {/* Interactive UI/UX Services List */}
      <section className="max-w-[1100px] mx-auto px-5 md:px-10 py-16 md:py-20">
        <Reveal className="text-center max-w-lg mx-auto mb-12">
          <h2 className="text-[clamp(1.75rem,3vw,2.2rem)] font-bold text-[#111111]">
            UI / UX Design Services
          </h2>
          <p className="mt-2 text-[15px] text-[#4B4B52]">
            Flexible design services for websites, applications, and digital platforms.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-6">
            <div className="rounded-xl overflow-hidden bg-[#ECECEE] border border-black/[0.06] flex flex-col">
              <div className="h-[290px] sm:h-[330px]">
                <ServiceVisual type="uiux" focusLabel={currentService.title} />
              </div>
              <div className="p-5 bg-[#ECECEE] border-t border-black/[0.06] flex flex-col items-center gap-2">
                <p className="text-[13px] text-[#4B4B52] text-center max-w-sm">
                  {currentService.detail}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenInquiry(currentService.title)}
                  className="mt-2 px-8 py-2.5 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-md transition-colors"
                >
                  Book Service
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 divide-y divide-black/15">
            {UIUX_SERVICES.map((svc) => {
              const active = svc.id === selectedService;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setSelectedService(svc.id)}
                  className={`w-full text-left py-6 transition-colors group ${
                    active ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3
                      className={`text-[18px] font-semibold ${
                        active ? 'text-[#d81159]' : 'text-[#111111] group-hover:text-[#d81159]'
                      }`}
                    >
                      {svc.title}
                    </h3>
                    {active && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#d81159] shrink-0" />
                    )}
                  </div>
                  <p className="mt-1.5 text-[14px] text-[#4B4B52]">{svc.description}</p>
                </button>
              );
            })}
            <p className="pt-6 text-[13px] italic text-[#555] leading-relaxed">
              UI/UX projects are typically priced based on the number of screens and project
              complexity. Projects generally start from ₹25,000.
            </p>
          </div>
        </div>
      </section>

      {/* Deliverables Stacked Rows */}
      <section className="max-w-[740px] mx-auto px-5 py-12 text-center">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,3vw,2.1rem)] font-bold text-[#111111] mb-8">
            Deliverables
          </h2>
          <div className="space-y-3">
            {deliverables.map((d) => (
              <div
                key={d}
                className="bg-[#ECECEE] rounded-lg py-4 px-6 text-[15px] font-medium text-[#111111]"
              >
                {d}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <ProcessHorizontal onAction={() => onOpenInquiry('UI/UX & Product Design')} />

      {/* FAQ */}
      <section className="max-w-[1040px] mx-auto px-5 md:px-10 py-16">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,3vw,2.2rem)] font-bold text-center text-[#111111] mb-10">
            FAQ
          </h2>
          <FaqAccordion items={UIUX_FAQS} />
        </Reveal>
      </section>

      <CTASection
        title="Ready to design your product interface?"
        subtitle="Let’s create a digital experience that feels intuitive, elegant, and built for users."
        buttonLabel="Start a Project"
        onAction={() => onOpenInquiry('UI/UX Design')}
      />

      <MarqueeTicker />
    </div>
  );
};
