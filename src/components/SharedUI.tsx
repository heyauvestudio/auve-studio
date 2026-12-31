import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Compass, Instagram, Lightbulb, Menu, PenTool, Plus, Send, X } from 'lucide-react';
import type { RoutePage } from '../types';

export const MARQUEE_PHRASE =
  'BOOKINGS OPEN FOR JANUARY 2027';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#d81159] z-50 pointer-events-none"
    />
  );
};

export const PageTransitionLoader: React.FC<{
  loading: boolean;
  label: string;
}> = ({ loading, label }) => (
  <AnimatePresence>
    {loading && (
      <motion.div
        key="auve-page-loader"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-md flex flex-col items-center justify-center gap-6 pointer-events-auto"
        aria-live="polite"
        aria-label={`Loading ${label}`}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.05, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center justify-center"
        >
          <img
            src="/assets/aistudio/Auve_Logo_89ace68b.png"
            alt="AUVÉ by Rabia"
            className="h-24 sm:h-28 w-auto object-contain"
          />
        </motion.div>

        <div className="flex flex-col items-center gap-2.5">
          <div className="w-36 h-[2px] rounded-full bg-black/10 overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full bg-[#d81159]"
            />
          </div>
          <span className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#55555C]">
            {label}
          </span>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

export const Reveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}> = ({ children, delay = 0, className = '', y = 30 }) => (
  <motion.div
    initial={{ opacity: 0, y, scale: 0.978 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export const TextReveal: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}> = ({ children, delay = 0, className = '', immediate = false }) => (
  <span className={`block overflow-hidden ${className}`}>
    {immediate ? (
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    ) : (
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    )}
  </span>
);

export const ParallaxLayer: React.FC<{
  children: React.ReactNode;
  className?: string;
  offset?: number;
}> = ({ children, className = '', offset = 36 }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <motion.div style={{ y }} className="w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

export const BackBar: React.FC<{
  label: string;
  onBack: () => void;
}> = ({ label, onBack }) => (
  <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-6 pb-1">
    <button
      type="button"
      onClick={onBack}
      aria-label={`Go back to ${label}`}
      className="group inline-flex items-center gap-2.5 text-[12.5px] font-medium tracking-[0.02em] text-[#55555C] hover:text-[#111111] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d81159]/40 rounded-full pr-2"
    >
      <span className="w-7 h-7 rounded-full border border-black/12 bg-white flex items-center justify-center text-[#111111] transition-all duration-200 group-hover:border-[#d81159] group-hover:bg-[#d81159] group-hover:text-white group-hover:-translate-x-0.5">
        <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
      </span>
      <span className="whitespace-nowrap">
        Back to <span className="text-[#111111] group-hover:text-[#d81159] transition-colors">{label}</span>
      </span>
    </button>
  </div>
);

export const Header: React.FC<{
  currentPage: RoutePage;
  onNavigate: (page: RoutePage) => void;
  onOpenInquiry: (preset?: string) => void;
}> = ({ currentPage, onNavigate, onOpenInquiry }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; page: RoutePage }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About AUVE', page: 'about' },
    { label: 'Portfolio', page: 'portfolio' },
    { label: 'Services', page: 'services' },
    { label: 'Shop', page: 'shop' },
  ];

  const isNavActive = (page: RoutePage) => {
    if (page === 'portfolio' && currentPage === 'case-study') return true;
    return currentPage === page;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-black/[0.08]">
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 h-[84px] flex items-center justify-between gap-8">
        {/* Zone 1: Uploaded AUVÉ black logo on light header */}
        <button
          type="button"
          onClick={() => {
            onNavigate('home');
            setMobileOpen(false);
          }}
          className="inline-flex items-center focus:outline-none shrink-0 transition-transform hover:scale-[1.03] active:scale-[0.98]"
          aria-label="AUVE Home"
        >
          <img
            src="/assets/aistudio/Auve_Logo_89ace68b.png"
            alt="AUVÉ by Rabia"
            className="h-14 sm:h-16 md:h-[68px] w-auto object-contain"
          />
        </button>

        {/* Zone 2: Clean centered single-line typography nav links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-8"
        >
          {navItems.map((item) => {
            const active = isNavActive(item.page);
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className={`relative text-[14.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active ? 'text-[#d81159]' : 'text-[#111111] hover:text-[#d81159]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="auve-nav-underline"
                    className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] bg-[#d81159]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Rounded-full #d81159 CTA button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenInquiry()}
            className={`hidden sm:inline-flex items-center justify-center px-7 py-2.5 text-[13.5px] font-semibold text-white rounded-full transition-colors whitespace-nowrap shrink-0 active:scale-[0.98] ${
              currentPage === 'contact'
                ? 'bg-[#111111] ring-2 ring-[#d81159]/40'
                : 'bg-[#d81159] hover:bg-[#b80d4b]'
            }`}
          >
            Get in Touch
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 text-[#111111] rounded-md border border-black/15"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden bg-white border-b border-black/10"
          >
            <div className="px-5 py-5 flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => {
                    onNavigate(item.page);
                    setMobileOpen(false);
                  }}
                  className={`text-center py-2 text-[15px] font-medium border-b border-black/[0.06] ${
                    isNavActive(item.page) ? 'text-[#d81159]' : 'text-[#111111]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenInquiry();
                }}
                className="mt-2 w-full py-3 text-[14px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-md transition-colors"
              >
                Get in touch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export const MarqueeTicker: React.FC<{ text?: string }> = ({ text = MARQUEE_PHRASE }) => {
  const repeated = Array.from({ length: 6 });
  return (
    <div
      className="w-full bg-[#0C0C0E] text-white py-3.5 overflow-hidden select-none"
      aria-label={text}
    >
      <div className="animate-auve-marquee flex items-center gap-10">
        {[...repeated, ...repeated].map((_, i) => (
          <span key={i} className="inline-flex items-center gap-10 whitespace-nowrap">
            <span className="text-[13px] md:text-[14px] font-medium tracking-[0.02em] text-white/95">
              {text}
            </span>
            <span className="text-[#d81159] text-[18px] leading-none" aria-hidden="true">
              ✳
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};

export const CTASection: React.FC<{
  title: string;
  subtitle: string;
  buttonLabel: string;
  onAction: () => void;
  variant?: 'card' | 'centered' | 'band';
  backdropImage?: string;
  backdropClassName?: string;
}> = ({
  title,
  subtitle,
  buttonLabel,
  onAction,
  variant = 'card',
  backdropImage,
  backdropClassName,
}) => {
  if (variant === 'centered') {
    return (
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 md:py-22 text-center">
        <Reveal>
          <p className="font-serif text-[clamp(1.35rem,2.4vw,1.9rem)] font-bold text-[#111111] mb-6 text-balance">
            {title}
          </p>
          <button
            type="button"
            onClick={onAction}
            className="inline-flex items-center justify-center px-8 py-3 text-[13.5px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/25 active:scale-[0.98] whitespace-nowrap"
          >
            {buttonLabel}
          </button>
        </Reveal>
      </section>
    );
  }

  if (variant === 'band') {
    return (
      <section className="w-full bg-[#F5F4F2] py-14 md:py-18 text-center px-5 sm:px-8 md:px-12">
        <Reveal>
          <p className="font-serif text-[clamp(1.35rem,2.4vw,1.9rem)] font-bold text-[#111111] mb-5">{title}</p>
          <button
            type="button"
            onClick={onAction}
            className="inline-flex items-center justify-center px-8 py-3 text-[13.5px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-colors whitespace-nowrap"
          >
            {buttonLabel}
          </button>
        </Reveal>
      </section>
    );
  }

  const hasBackdrop = Boolean(backdropImage);

  return (
    <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 md:py-20">
      <Reveal>
        <div
          className={`relative overflow-hidden rounded-[28px] p-8 md:p-12 lg:p-14 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center ${
            hasBackdrop ? 'bg-[#140B12] text-white' : 'bg-[#F2F1EF]'
          }`}
        >
          {hasBackdrop && (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-0 overflow-hidden [container-type:size] pointer-events-none"
              >
                <img
                  src={backdropImage}
                  alt=""
                  className={
                    backdropClassName ||
                    'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100cqh] h-[100cqw] max-w-none -rotate-90 object-cover object-center'
                  }
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-black/68 via-black/44 to-black/24 pointer-events-none"
              />
            </>
          )}

          <div className="relative z-10 md:col-span-6 space-y-4 text-center md:text-left">
            <h2
              className={`font-serif text-[clamp(1.95rem,3.2vw,2.75rem)] font-bold tracking-[-0.02em] leading-[1.15] text-balance ${
                hasBackdrop ? 'text-white' : 'text-[#111111]'
              }`}
            >
              {title}
            </h2>
            <p
              className={`text-[15.5px] md:text-[16.5px] max-w-lg mx-auto md:mx-0 leading-[1.68] ${
                hasBackdrop ? 'text-white/88' : 'text-[#4B4B52]'
              }`}
            >
              {subtitle}
            </p>
            <div className="pt-2 flex justify-center md:justify-start">
              <button
                type="button"
                onClick={onAction}
                className="inline-flex items-center gap-2 px-8 py-3 text-[13.5px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/30 active:scale-[0.98] whitespace-nowrap"
              >
                {buttonLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="relative z-10 md:col-span-6">
            <div
              className={`rounded-2xl p-8 md:p-10 min-h-[220px] flex flex-col justify-between ${
                hasBackdrop
                  ? 'bg-white/94 backdrop-blur-md border border-white/60 shadow-2xl shadow-black/20'
                  : 'bg-white border border-black/[0.05]'
              }`}
            >
              <div className="flex items-center justify-between text-[12px] text-[#666]">
                <span>AUVÉ Studio</span>
                <span className="font-mono">2027 Availability</span>
              </div>
              <div className="my-6">
                <p className="font-serif italic text-[24px] md:text-[28px] leading-[1.25] text-[#111111]">
                  “Every strong brand starts with one clear conversation.”
                </p>
              </div>
              <div className="flex items-center justify-between text-[12.5px] text-[#555] border-t border-black/10 pt-3">
                <span>Direct with Rabia</span>
                <span className="text-[#d81159] font-semibold">Open for Jan 2027</span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export const Footer: React.FC<{
  onNavigate: (page: RoutePage) => void;
  onOpenInquiry: () => void;
  onExploreProducts?: () => void;
}> = ({ onNavigate, onExploreProducts }) => {
  return (
    <footer className="w-full bg-[#0B0B0D] text-white relative overflow-hidden">
      <div className="relative z-10 w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-8 sm:pt-9 pb-5">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-7 md:gap-10 text-center md:text-left">
          {/* Left: Tagline + Contact */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3.5 flex flex-col items-center md:items-start"
          >
            <h2 className="font-serif text-[clamp(1.45rem,2.4vw,2rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white max-w-[300px]">
              <TextReveal>Thoughtful design that grows your brand.</TextReveal>
            </h2>
            <div className="space-y-0.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                Contact
              </p>
              <a
                href="mailto:heyauvestudio@gmail.com"
                className="block text-[14.5px] font-semibold text-white hover:text-white/80 underline-offset-4 hover:underline transition-colors break-all"
              >
                heyauvestudio@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Right: Navigation Pills + Socials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center md:items-end gap-4"
          >
            <div className="flex flex-col items-center md:items-end gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
                Navigation
              </span>
              <div className="flex flex-wrap justify-center md:justify-end gap-1.5">
                {[
                  { label: 'Home', action: () => onNavigate('home') },
                  { label: 'Portfolio', action: () => onNavigate('portfolio') },
                  { label: 'Services', action: () => onNavigate('services') },
                  { label: 'Blogs', action: () => onNavigate('blogs') },
                  { label: 'About AUVE', action: () => onNavigate('about') },
                  {
                    label: 'Shop',
                    action: () => {
                      if (onExploreProducts) {
                        onExploreProducts();
                      } else {
                        onNavigate('shop');
                      }
                    },
                  },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.action}
                    className="px-4 py-1.5 rounded-full border border-white/35 text-[12px] font-medium text-white hover:bg-white hover:text-[#111111] hover:border-white transition-all hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
                Follow Us
              </span>
              <a
                href="https://www.instagram.com/auve_studio/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AUVÉ on Instagram"
                className="w-8 h-8 rounded-full bg-white text-[#111111] hover:bg-[#d81159] hover:text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.behance.net/auvestudiobyrabia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AUVÉ on Behance"
                className="w-8 h-8 rounded-full bg-white text-[#111111] hover:bg-[#d81159] hover:text-white flex items-center justify-center text-[10.5px] font-bold tracking-tight transition-all hover:-translate-y-0.5"
              >
                Bē
              </a>
            </div>
          </motion.div>
        </div>

        {/* Slim Bottom Bar: Larger Logo + Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 pt-4 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3"
        >
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="AUVE Home"
              className="inline-flex items-center focus:outline-none transition-transform hover:scale-[1.04]"
            >
              <img
                src="/assets/aistudio/Auve_Logo_white_532681ac.png"
                alt="AUVÉ by Rabia"
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </button>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">
              © 2026 AUVÉ. All rights reserved.
            </p>
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">
            Independent Studio · By Rabia
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export const FaqAccordion: React.FC<{
  items: { question: string; answer: string }[];
}> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-[820px] mx-auto divide-y divide-black/15 border-t border-b border-black/15">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 text-left group"
              aria-expanded={isOpen}
            >
              <span className="text-[17px] md:text-[19px] font-medium text-[#111111] group-hover:text-[#d81159] transition-colors">
                {item.question}
              </span>
              <span
                className={`shrink-0 w-7 h-7 flex items-center justify-center rounded-full text-[#111111] transition-transform duration-300 ${
                  isOpen ? 'rotate-45 text-[#d81159]' : ''
                }`}
              >
                <Plus className="w-5 h-5" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 pr-10 text-[15px] leading-[1.65] text-[#4B4B52]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

export const ProcessHorizontal: React.FC<{ onAction?: () => void }> = ({ onAction }) => {
  const steps = [
    {
      num: '1',
      title: 'Discovery',
      desc: 'Understanding your brand, goals, audience, and what makes your idea distinct.',
      icon: Compass,
      iconPos: { left: '12.5%', top: '64.5%' },
      textPos: { left: '2%', top: '12%' },
      align: 'top' as const,
    },
    {
      num: '2',
      title: 'Strategy',
      desc: 'Defining the visual direction, positioning, and creative concept before designing.',
      icon: Lightbulb,
      iconPos: { left: '37.5%', top: '28.5%' },
      textPos: { left: '26.5%', top: '54%' },
      align: 'bottom' as const,
    },
    {
      num: '3',
      title: 'Design',
      desc: 'Crafting the identity system or digital interface with clarity and attention to detail.',
      icon: PenTool,
      iconPos: { left: '62.5%', top: '64.5%' },
      textPos: { left: '51.5%', top: '12%' },
      align: 'top' as const,
    },
    {
      num: '4',
      title: 'Delivery',
      desc: 'Refining every touchpoint and handing over final master files ready for launch.',
      icon: Send,
      iconPos: { left: '87.5%', top: '28.5%' },
      textPos: { left: '76.5%', top: '54%' },
      align: 'bottom' as const,
    },
  ];

  return (
    <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 md:py-24">
      <Reveal>
        <div className="rounded-[28px] bg-white border border-black/[0.06] shadow-[0_24px_70px_-36px_rgba(17,17,17,0.14)] px-6 sm:px-10 lg:px-14 py-14 md:py-18 overflow-hidden">
          {/* Header block echoing reference image */}
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-10 space-y-4">
            <span className="inline-flex items-center px-4 py-1 rounded-full border border-[#d81159]/50 text-[#d81159] text-[12px] font-semibold tracking-[0.04em]">
              How It Works
            </span>
            <h2 className="font-serif text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] text-balance">
              Our simple 4-step process
            </h2>
            <p className="text-[15.5px] md:text-[16.5px] leading-[1.68] text-[#55555C] max-w-xl mx-auto">
              No complicated process, no surprises. Here is exactly what happens when we start
              working together.
            </p>
            {onAction && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onAction}
                  className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#d81159] hover:bg-[#b80d4b] text-white text-[13.5px] font-semibold shadow-lg shadow-[#d81159]/25 transition-all active:scale-[0.98] whitespace-nowrap"
                >
                  Start a Project
                </button>
              </div>
            )}
          </div>

          {/* Desktop Wavy Pink Curve Process */}
          <div className="hidden lg:block relative w-full aspect-[1200/380] mt-4">
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 380"
              className="absolute inset-0 w-full h-full pointer-events-none"
              fill="none"
            >
              <motion.path
                d="M 18 214 C 65 228, 102 245, 150 245 C 260 245, 340 108, 450 108 C 560 108, 640 245, 750 245 C 860 245, 940 108, 1050 108 C 1105 108, 1142 122, 1180 144"
                stroke="#d81159"
                strokeWidth="3.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.3 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>

            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <React.Fragment key={step.num}>
                  {/* Floating White Rounded-Square Icon Card on the curve */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.15 + idx * 0.14,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ left: step.iconPos.left, top: step.iconPos.top }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 w-[56px] h-[56px] rounded-2xl bg-white border border-[#d81159]/12 shadow-[0_14px_34px_-10px_rgba(216,17,89,0.28)] flex items-center justify-center text-[#d81159]"
                  >
                    <Icon className="w-6 h-6" strokeWidth={1.8} />
                  </motion.div>

                  {/* Text block with oversized subtle gray numeral behind heading */}
                  <motion.div
                    initial={{ opacity: 0, y: step.align === 'top' ? -12 : 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.2 + idx * 0.14,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ left: step.textPos.left, top: step.textPos.top }}
                    className="absolute w-[22.5%] z-10 pr-2"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute -top-9 right-2 font-sans text-[88px] font-bold leading-none text-black/[0.06] tabular-nums"
                    >
                      {step.num}
                    </span>
                    <div className="relative z-10">
                      <h3 className="font-serif text-[17px] font-bold text-[#111111] leading-[1.3] mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-[12.5px] leading-[1.6] text-[#55555C]">{step.desc}</p>
                    </div>
                  </motion.div>
                </React.Fragment>
              );
            })}
          </div>

          {/* Mobile & Tablet Vertical Pink Timeline */}
          <div className="lg:hidden relative mt-6 pl-9 space-y-8 before:content-[''] before:absolute before:left-[23px] before:top-4 before:bottom-4 before:w-[2.5px] before:bg-[#d81159]/85 before:rounded-full">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="relative flex items-start gap-4">
                  <div className="absolute -left-9 top-0.5 w-12 h-12 rounded-xl bg-white border border-[#d81159]/15 shadow-[0_10px_24px_-8px_rgba(216,17,89,0.28)] flex items-center justify-center text-[#d81159]">
                    <Icon className="w-5 h-5" strokeWidth={1.8} />
                  </div>
                  <div className="relative pl-6 pt-0.5 flex-1">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute -top-3 right-0 font-sans text-[56px] font-bold leading-none text-black/[0.06] tabular-nums"
                    >
                      {step.num}
                    </span>
                    <h3 className="font-serif text-[17px] font-bold text-[#111111] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.6] text-[#55555C]">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export const InquiryModal: React.FC<{
  open: boolean;
  presetService?: string;
  onClose: () => void;
}> = ({ open, presetService, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(presetService || 'Brand Identity Design');
  const [budget, setBudget] = useState('₹18,000 – ₹35,000');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  React.useEffect(() => {
    if (presetService) setService(presetService);
  }, [presetService]);

  const handleClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[540px] bg-white rounded-2xl p-6 md:p-8 shadow-2xl border border-black/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-[24px] font-semibold tracking-[-0.02em] text-[#111111]">
                  Start a project with AUVÉ
                </h3>
                <p className="text-[14px] text-[#55555C] mt-1">
                  Now booking slots for April 2026. Share a few details below.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="p-2 rounded-full hover:bg-black/5 text-[#111111]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#d81159] text-white flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-[20px] font-semibold text-[#111111]">
                  Inquiry received, {name}.
                </h4>
                <p className="text-[14px] text-[#55555C] max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out regarding <strong>{service}</strong>. Rabia typically
                  replies within 24–48 business hours at <strong>{email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-2 px-7 py-2.5 text-[13px] font-semibold text-white bg-[#111111] hover:bg-[#2a2a2d] rounded-md transition-colors"
                >
                  Back to Studio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-[12px] font-medium text-[#111111]">Your name</span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Riya Sharma"
                      className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] rounded-md border border-black/15 focus:border-[#d81159] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[12px] font-medium text-[#111111]">Email address</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] rounded-md border border-black/15 focus:border-[#d81159] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-[12px] font-medium text-[#111111]">Service interest</span>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] rounded-md border border-black/15 bg-white focus:border-[#d81159] focus:outline-none"
                    >
                      <option>Brand Identity Design</option>
                      <option>Brand Starter</option>
                      <option>Brand Identity + Social Kit</option>
                      <option>Singular Brand Collateral</option>
                      <option>UI/UX Design</option>
                      <option>Social Media Management</option>
                      <option>Monthly Design Retainer</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-[12px] font-medium text-[#111111]">Estimated budget</span>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] rounded-md border border-black/15 bg-white focus:border-[#d81159] focus:outline-none"
                    >
                      <option>Under ₹15,000</option>
                      <option>₹18,000 – ₹35,000</option>
                      <option>₹35,000 – ₹75,000</option>
                      <option>₹75,000+</option>
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="text-[12px] font-medium text-[#111111]">
                    Tell us about your project
                  </span>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What are you building, and what timeline are you aiming for?"
                    className="mt-1.5 w-full px-3.5 py-2.5 text-[14px] rounded-md border border-black/15 focus:border-[#d81159] focus:outline-none resize-none"
                  />
                </label>

                {error && <p className="text-[13px] text-[#d81159] font-medium">{error}</p>}

                <div className="pt-2 flex items-center justify-between gap-4">
                  <span className="text-[12px] text-[#666]">heyauvestudio@gmail.com</span>
                  <button
                    type="submit"
                    className="px-7 py-2.5 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-md transition-colors whitespace-nowrap"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
