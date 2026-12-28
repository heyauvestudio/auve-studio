import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { RoutePage } from '../types';
import { Reveal } from '../components/SharedUI';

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
      <section className="max-w-[1200px] mx-auto px-5 md:px-10 pt-10 md:pt-14 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[28px] bg-[#0C0C0E] text-white px-7 sm:px-12 md:px-16 py-20 md:py-28 text-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[360px] rounded-full opacity-25 blur-3xl bg-[#d81159]"
          />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#ff6699]">
              <Sparkles className="w-3.5 h-3.5" />
              The AUVE Shop · Coming Soon
            </span>

            <h1 className="font-serif text-[clamp(2.35rem,5vw,3.9rem)] font-bold leading-[1.08] tracking-[-0.025em] text-balance">
              Good ideas deserve to exist beyond the screen.
            </h1>

            <p className="text-[15.5px] md:text-[17px] leading-[1.7] text-white/75 max-w-xl mx-auto">
              A growing collection of digital products, creative resources, and thoughtfully made
              tools — created by AUVE for curious minds and creative businesses.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenInquiry('Something else')}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#d81159] hover:bg-[#b80d4b] text-white text-[13px] font-semibold shadow-lg shadow-[#d81159]/30 transition-all active:scale-[0.98] whitespace-nowrap"
              >
                <span>Join Early Access</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/20 hover:border-white/50 text-white text-[13px] font-semibold transition-colors whitespace-nowrap"
              >
                View Selected Work
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* What's Taking Shape */}
      <section className="max-w-[1160px] mx-auto px-5 md:px-10 py-10 md:py-16 pb-20 md:pb-28">
        <Reveal className="max-w-xl mx-auto md:mx-0 mb-12 space-y-3 text-center md:text-left">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d81159]">
            Taking Shape Now
          </p>
          <h2 className="font-serif text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111]">
            What’s arriving first.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {upcomingCategories.map((item, i) => (
            <Reveal key={item.num} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-black/10 bg-[#FAF8F5] p-7 flex flex-col justify-between items-center md:items-start text-center md:text-left space-y-6">
                <span className="font-serif text-[26px] font-bold text-[#d81159] tabular-nums leading-none">
                  {item.num}
                </span>
                <div className="space-y-2">
                  <h3 className="font-serif text-[18px] font-bold text-[#111111]">{item.title}</h3>
                  <p className="text-[13.5px] leading-[1.65] text-[#55555C]">{item.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};
