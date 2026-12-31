import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { RoutePage } from '../types';
import { ParallaxLayer, Reveal, TextReveal } from '../components/SharedUI';

export const ShopPage: React.FC<{
  onNavigate: (page: RoutePage) => void;
  onOpenInquiry: (preset?: string) => void;
}> = ({ onNavigate, onOpenInquiry }) => {
  const upcomingCategories = [
    {
      num: '01',
      title: 'Templates & Kits',
      desc: 'Thoughtfully structured brand, pitch, and social systems built to adapt cleanly to your own voice.',
    },
    {
      num: '02',
      title: 'Creative Toolkits',
      desc: 'Practical design frameworks, typography pairings, and visual direction helpers from our studio shelf.',
    },
    {
      num: '03',
      title: 'Guides & Notes',
      desc: 'Short, honest digital booklets on building recognizable brands and cohesive creative worlds.',
    },
    {
      num: '04',
      title: 'Original Drops',
      desc: 'Independent creative experiments and limited-edition digital resources made beyond client briefs.',
    },
  ];

  return (
    <div className="w-full bg-white text-[#111111]">
      {/* Dark Sculptural Coming Soon Hero */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-8 md:pt-12 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] bg-[#0C0C0E] text-white px-7 sm:px-12 md:px-16 py-20 md:py-28 text-center"
        >
          <ParallaxLayer offset={24}>
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden [container-type:size] pointer-events-none"
            >
              <img
                src="/assets/aistudio/image_686d95c5.png"
                alt=""
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100cqh] h-[100cqw] scale-[1.12] max-w-none -rotate-90 object-cover object-center"
              />
            </div>
          </ParallaxLayer>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/48 to-black/52"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[380px] rounded-full opacity-20 blur-3xl bg-[#d81159]"
          />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.24em] text-[#ff6699]">
              <Sparkles className="w-3.5 h-3.5" />
              The AUVE Shop · Coming Soon
            </span>

            <h1 className="font-serif text-[clamp(2.4rem,4.8vw,4.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-balance">
              <TextReveal immediate delay={0.1}>
                Good ideas deserve to exist beyond the screen.
              </TextReveal>
            </h1>

            <p className="text-[16px] md:text-[18.5px] leading-[1.68] text-white/75 max-w-2xl mx-auto">
              A growing collection of digital products, creative resources, and thoughtfully made
              tools — created by AUVE for curious minds and creative businesses.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenInquiry('Something else')}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#d81159] hover:bg-[#b80d4b] text-white text-[13.5px] font-semibold shadow-lg shadow-[#d81159]/30 transition-all active:scale-[0.98] whitespace-nowrap"
              >
                <span>Join Early Access</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center justify-center px-7 py-3 rounded-full border border-white/25 hover:border-white/55 text-white text-[13.5px] font-semibold transition-colors whitespace-nowrap"
              >
                View Selected Work
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* What's Taking Shape */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-10 md:py-16 pb-20 md:pb-28">
        <Reveal className="max-w-2xl mx-auto md:mx-0 mb-12 space-y-3.5 text-center md:text-left">
          <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#d81159]">
            Taking Shape Now
          </p>
          <h2 className="font-serif text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111]">
            <TextReveal>What’s arriving first.</TextReveal>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {upcomingCategories.map((item, i) => (
            <Reveal key={item.num} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-black/10 bg-[#FAF8F5] p-8 flex flex-col justify-between items-center md:items-start text-center md:text-left space-y-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#d81159]/35 hover:shadow-[0_18px_40px_-20px_rgba(17,17,17,0.16)]">
                <span className="font-serif text-[28px] font-bold text-[#d81159] tabular-nums leading-none">
                  {item.num}
                </span>
                <div className="space-y-2.5">
                  <h3 className="font-serif text-[20px] sm:text-[21px] font-bold text-[#111111]">{item.title}</h3>
                  <p className="text-[14.5px] leading-[1.68] text-[#55555C]">{item.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};
