import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Asterisk, ChevronLeft, ChevronRight, Mail, ShoppingBag, X } from 'lucide-react';
import { CASE_STUDIES, HOME_FEATURED_IDS, TESTIMONIALS } from '../data/studioData';
import type { RoutePage } from '../types';
import { ProjectVisual } from '../components/StudioVisuals';
import { MarqueeTicker, ParallaxLayer, Reveal, TextReveal } from '../components/SharedUI';

export const HomePage: React.FC<{
  onNavigate: (page: RoutePage) => void;
  onSelectProject: (id: string) => void;
  onOpenInquiry: (preset?: string) => void;
}> = ({ onNavigate, onSelectProject, onOpenInquiry }) => {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [testimonialPaused, setTestimonialPaused] = useState(false);
  const [heroMenuOpen, setHeroMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroBgY = useTransform(heroProgress, [0, 1], ['0%', '16%']);
  const heroBgScale = useTransform(heroProgress, [0, 1], [1.03, 1.1]);
  const heroContentY = useTransform(heroProgress, [0, 1], ['0%', '12%']);
  const heroContentOpacity = useTransform(heroProgress, [0, 0.85], [1, 0.25]);

  const heroNavItems: { label: string; page: RoutePage }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About AUVE', page: 'about' },
    { label: 'Portfolio', page: 'portfolio' },
    { label: 'Services', page: 'services' },
    { label: 'Shop', page: 'shop' },
    { label: 'Blogs', page: 'blogs' },
  ];

  useEffect(() => {
    if (testimonialPaused) return;
    const timer = window.setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [testimonialPaused]);

  const featuredProjects = HOME_FEATURED_IDS.map((id) =>
    CASE_STUDIES.find((c) => c.id === id)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  const services = [
    {
      num: '01',
      title: 'Brand Identity Design',
      description:
        'Giving businesses a visual identity of their own, from the first logo sketch to a complete brand world.',
      cta: 'Get Info',
      page: 'services' as RoutePage,
    },
    {
      num: '02',
      title: 'UI/UX & Product Design',
      description:
        'Turning ideas into digital experiences that feel intuitive, look considered, and make sense to the people using them.',
      cta: 'Get Info',
      page: 'services' as RoutePage,
    },
    {
      num: '03',
      title: 'Social Media Design',
      description:
        'Bringing your brand personality into the digital world through cohesive, creative, and thoughtfully designed content.',
      cta: 'Get Info',
      page: 'services' as RoutePage,
    },
  ];

  return (
    <div className="w-full bg-white text-[#111111]">
      {/* 01. Hero Section — Full-viewport edge-to-edge editorial hero with botanical background */}
      <section ref={heroRef} className="w-full px-0 pt-0 pb-0">
        <div className="relative w-full min-h-[100svh] sm:min-h-[calc(100svh-44px)] overflow-hidden flex flex-col justify-between bg-[#2A161D]">
          {/* Background Botanical Photography with scroll-linked parallax */}
          <motion.img
            src="/assets/aistudio/image_1926c801.png"
            alt="Coral backlit botanical leaves backdrop"
            style={{ y: heroBgY, scale: heroBgScale }}
            className="absolute inset-0 w-full h-full object-cover object-[50%_44%] will-change-transform select-none pointer-events-none"
          />

          {/* Soft directional scrim for crisp white typography readability */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1A0D12]/72 via-[#1A0D12]/38 to-[#1A0D12]/12 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C1D20]/62 via-transparent to-[#1B0C12]/34 pointer-events-none"
          />

          {/* Floating Hero Top Bar echoing reference */}
          <div className="relative z-20 flex items-center justify-between px-4 sm:px-7 md:px-10 xl:px-14 2xl:px-16 pt-4 sm:pt-6 xl:pt-8">
            {/* Left crisp white Menu trigger */}
            <button
              type="button"
              onClick={() => setHeroMenuOpen(true)}
              aria-label="Open navigation menu"
              className="group inline-flex items-center bg-white/95 hover:bg-white text-[#111111] rounded-lg xl:rounded-xl shadow-sm overflow-hidden transition-all active:scale-[0.98]"
            >
              <span className="w-8 h-8 sm:w-9 sm:h-9 xl:w-11 xl:h-11 2xl:w-12 2xl:h-12 flex items-center justify-center border-r border-black/10 text-[#111111] group-hover:text-[#d81159] transition-colors">
                <Asterisk className="w-4 h-4 xl:w-5 xl:h-5" strokeWidth={2.4} />
              </span>
              <span className="px-3.5 xl:px-5 text-[12.5px] xl:text-[15px] font-semibold tracking-[0.01em]">Menu</span>
            </button>

            {/* Center crisp white AUVÉ Wordmark */}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="AUVE Home"
              className="focus:outline-none transition-transform hover:scale-[1.04]"
            >
              <img
                src="/assets/aistudio/Auve_Logo_white_532681ac.png"
                alt="AUVÉ by Rabia"
                className="h-12 sm:h-14 md:h-[66px] lg:h-[76px] xl:h-[88px] 2xl:h-[100px] w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
              />
            </button>

            {/* Right crisp white utility icon buttons */}
            <div className="flex items-center gap-2 xl:gap-3">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                aria-label="Open Shop"
                className="w-8 h-8 sm:w-9 sm:h-9 xl:w-11 xl:h-11 2xl:w-12 2xl:h-12 rounded-lg xl:rounded-xl bg-white/95 hover:bg-white text-[#111111] hover:text-[#d81159] shadow-sm flex items-center justify-center transition-colors active:scale-[0.96]"
              >
                <ShoppingBag className="w-4 h-4 xl:w-5 xl:h-5" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry()}
                aria-label="Get in Touch"
                className="w-8 h-8 sm:w-9 sm:h-9 xl:w-11 xl:h-11 2xl:w-12 2xl:h-12 rounded-lg xl:rounded-xl bg-white/95 hover:bg-white text-[#111111] hover:text-[#d81159] shadow-sm flex items-center justify-center transition-colors active:scale-[0.96]"
              >
                <Mail className="w-4 h-4 xl:w-5 xl:h-5" strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Delicate Editorial Crosshair Frame over focal coral leaf (Desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1, y: [0, -7, 0] }}
            transition={{
              opacity: { duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] },
              scale: { duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] },
              y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            aria-hidden="true"
            className="hidden lg:block absolute right-[10%] xl:right-[11%] top-[30%] w-[21vw] h-[16vw] max-w-[380px] max-h-[290px] pointer-events-none z-10"
          >
            {/* Outer delicate crosshair extensions */}
            <span className="absolute -top-[45%] left-0 w-px h-[195%] bg-white/20" />
            <span className="absolute -top-[52%] right-0 w-px h-[205%] bg-white/20" />
            <span className="absolute top-0 -left-[28%] h-px w-[156%] bg-white/20" />
            <span className="absolute bottom-0 -left-[22%] h-px w-[148%] bg-white/20" />

            {/* Crisp rectangular frame with corner triangular markers */}
            <div className="relative w-full h-full border border-white/45">
              <span className="absolute top-0 right-0 w-0 h-0 border-t-[11px] xl:border-t-[14px] border-t-white/90 border-l-[11px] xl:border-l-[14px] border-l-transparent" />
              <span className="absolute bottom-0 left-0 w-0 h-0 border-b-[11px] xl:border-b-[14px] border-b-white/90 border-r-[11px] xl:border-r-[14px] border-r-transparent" />
            </div>

            <span className="absolute -bottom-6 xl:-bottom-7 left-2 text-[clamp(0.7rem,0.95vw,1rem)] font-medium tracking-[0.04em] text-white/85 whitespace-nowrap">
              crafted with intention
            </span>
          </motion.div>

          {/* Main Editorial Hero Content */}
          <motion.div
            style={{ y: heroContentY, opacity: heroContentOpacity }}
            className="relative z-20 px-6 sm:px-10 md:px-12 xl:px-16 2xl:px-20 pb-10 sm:pb-12 xl:pb-16 pt-12 flex flex-col justify-end will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[92vw] lg:max-w-[58vw] mx-auto lg:mx-0 text-center lg:text-left space-y-5 sm:space-y-6 xl:space-y-7"
            >
              {/* Top subtle studio eyebrow + founder row echoing reference */}
              <div className="space-y-3.5 xl:space-y-4">
                <p className="text-[clamp(0.75rem,1.25vw,1.18rem)] font-semibold uppercase tracking-[0.22em] text-white/85">
                  01 · AUVÉ · Independent Creative Studio
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6 xl:gap-8">
                  <div className="flex items-center gap-2.5 xl:gap-3.5">
                    <img
                      src="/assets/aistudio/WhatsApp_Image_2026-04-27_at_10.42.37_PM_e270826e.jpeg"
                      alt="Rabia, Founder of AUVÉ"
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 lg:w-10 lg:h-10 xl:w-12 xl:h-12 rounded-full object-cover object-[50%_22%] border border-white/60 shadow-sm shrink-0"
                    />
                    <div className="text-left leading-tight">
                      <p className="text-[clamp(0.72rem,0.95vw,1rem)] font-semibold text-white">Rabia</p>
                      <p className="text-[clamp(0.66rem,0.85vw,0.9rem)] text-white/75">Founder &amp; Designer</p>
                    </div>
                  </div>

                  <div className="hidden sm:block w-24 lg:w-32 xl:w-44 space-y-1.5 xl:space-y-2 text-left">
                    <p className="text-[clamp(0.66rem,0.88vw,0.92rem)] font-medium tracking-[0.04em] text-white/90 whitespace-nowrap">
                      Bookings · Jan 2027
                    </p>
                    <div className="h-[2px] xl:h-[3px] w-full rounded-full bg-white/30 overflow-hidden">
                      <div className="h-full w-3/4 rounded-full bg-white" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Hero Display Headline */}
              <h1 className="font-serif text-[clamp(2.45rem,8vw,79.08px)] md:text-[79.08px] max-w-[9.2em] mx-auto lg:mx-0 font-bold leading-[1.06] tracking-[-0.025em] text-white text-balance drop-shadow-[0_2px_18px_rgba(0,0,0,0.22)]">
                <TextReveal immediate delay={0.14}>
                  Independent Creative Studio &amp; Product House
                </TextReveal>
              </h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="text-[18.77px] leading-[1.6] text-white/90 max-w-[29em] mx-auto lg:mx-0"
              >
                An independent creative studio by Rabia, exploring the intersection of thoughtful
                design, original ideas, and digital products.
              </motion.p>

              {/* Dual Pill CTAs echoing reference */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="pt-2 xl:pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-3 xl:gap-4"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="group inline-flex items-center gap-2 px-7 py-3 xl:px-9 xl:py-4 text-[13px] xl:text-[16px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full shadow-[0_12px_30px_-8px_rgba(216,17,89,0.55)] transition-all active:scale-[0.98] whitespace-nowrap"
                >
                  <span>View My Work</span>
                  <ChevronRight className="w-4 h-4 xl:w-5 xl:h-5 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('auve-shop');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="group inline-flex items-center gap-2 px-7 py-3 xl:px-9 xl:py-4 text-[13px] xl:text-[16px] font-semibold text-white bg-white/12 hover:bg-white/22 backdrop-blur-md border border-white/45 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Explore Products</span>
                  <ChevronRight className="w-4 h-4 xl:w-5 xl:h-5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Hero Navigation Drawer */}
      <AnimatePresence>
        {heroMenuOpen && (
          <>
            <motion.div
              key="hero-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setHeroMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs"
            />
            <motion.aside
              key="hero-drawer-panel"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Site navigation"
              className="fixed top-0 left-0 bottom-0 z-50 w-[min(86vw,340px)] bg-white shadow-2xl flex flex-col justify-between p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-black/10">
                  <img
                    src="/assets/aistudio/Auve_Logo_89ace68b.png"
                    alt="AUVÉ by Rabia"
                    className="h-14 w-auto object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setHeroMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 rounded-full border border-black/12 flex items-center justify-center text-[#111111] hover:bg-[#d81159] hover:border-[#d81159] hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="mt-7 flex flex-col gap-1.5">
                  {heroNavItems.map((item) => (
                    <button
                      key={item.page}
                      type="button"
                      onClick={() => {
                        setHeroMenuOpen(false);
                        onNavigate(item.page);
                      }}
                      className={`text-left py-2.5 px-3 rounded-xl font-serif text-[20px] font-bold transition-colors ${
                        item.page === 'home'
                          ? 'text-[#d81159] bg-[#d81159]/[0.06]'
                          : 'text-[#111111] hover:text-[#d81159] hover:bg-black/[0.03]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-black/10 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setHeroMenuOpen(false);
                    onOpenInquiry();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#d81159] hover:bg-[#b80d4b] text-white text-[13px] font-semibold transition-colors"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-center text-[11px] uppercase tracking-[0.18em] text-[#66666E]">
                  Bookings open · Jan 2027
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* 03. Announcement Strip */}
      <MarqueeTicker />

      {/* 04. About AUVE — Portrait Card Left + Editorial Text Right matching reference */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-20 md:py-28">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-center">
            {/* Left Rounded Founder Portrait Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[440px] xl:max-w-[480px] aspect-[4/4.8] rounded-[28px] bg-[#141416] text-white shadow-[0_28px_65px_-20px_rgba(17,17,17,0.28)] overflow-hidden group">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-04-27_at_10.42.37_PM_e270826e.jpeg"
                  alt="Rabia, Founder and Designer at AUVÉ Studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_26%] scale-[1.04] transition-transform duration-700 group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25 pointer-events-none" />
                <div className="absolute top-6 inset-x-7 z-10 flex items-center justify-between text-[11.5px] uppercase tracking-[0.22em] text-white/85">
                  <span>The Founder</span>
                  <span>AUVE</span>
                </div>
                <div className="absolute bottom-6 inset-x-7 z-10 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-serif text-[28px] font-bold leading-tight text-white">Rabia</p>
                    <p className="text-[11.5px] tracking-[0.2em] uppercase text-[#ff70a0] mt-1 font-semibold">
                      Founder &amp; Designer
                    </p>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-white/75 pb-1">
                    Brand &amp; Product
                  </span>
                </div>
              </div>
            </div>

            {/* Right Text Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
                02 · About AUVE
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.4vw,3rem)] font-bold leading-[1.14] tracking-[-0.02em] text-[#111111] text-balance">
                <TextReveal>A little introduction.</TextReveal>
              </h2>
              <div className="space-y-4 text-[15.5px] md:text-[16.5px] leading-[1.74] text-[#45454C] max-w-[660px] mx-auto lg:mx-0 pt-1">
                <p>
                  AUVE is an independent creative studio founded by Rabia, built around a love for
                  design, visual storytelling, and the little details that make ideas special.
                </p>
                <p>
                  From building distinctive brand identities to creating digital products and
                  exploring new creative ideas, AUVE is a space where thoughtful design meets
                  independent creation.
                </p>
                <p>
                  Some projects begin with a client brief. Others begin with an idea of our own.
                  Every one of them is an opportunity to create something worth remembering.
                </p>
              </div>
              <div className="pt-3 flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-8 py-3 text-[13.5px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/25 whitespace-nowrap"
                >
                  Get to Know AUVE
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 03. What AUVE creates — Full-width Pastel Floral Background with 3 Glass Cards */}
      <section className="w-full px-0 py-0">
        <div className="relative w-full overflow-hidden py-16 md:py-24 px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20">
          {/* Uploaded Floral Background (Image 1) with gentle scroll parallax */}
          <ParallaxLayer offset={28}>
            <img
              src="/assets/aistudio/image_1a01e494.png"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center scale-[1.1] select-none"
            />
          </ParallaxLayer>
          {/* Soft milky wash so typography & cards remain super crisp */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-white/42 backdrop-blur-[2px] pointer-events-none"
          />

          <Reveal className="relative z-10 w-full">
            <div className="max-w-none mb-12 space-y-3.5 text-center md:text-left">
              <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#b80d4b] tabular-nums">
                03 · Services &amp; Capabilities
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] lg:whitespace-nowrap">
                <TextReveal>What AUVE creates.</TextReveal>
              </h2>
              <p className="text-[15.5px] md:text-[16.5px] leading-[1.68] text-[#2B2B31] pt-1 lg:whitespace-nowrap">
                Thoughtful design across commissioned client work and original studio creations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
              {services.map((service, i) => (
                <Reveal key={service.num} delay={i * 0.07}>
                  <div className="group h-full rounded-2xl border border-white/80 bg-white/88 backdrop-blur-md p-8 lg:p-10 flex flex-col justify-between text-center md:text-left shadow-[0_14px_38px_-18px_rgba(17,17,17,0.14)] transition-all duration-300 hover:bg-[#d81159] hover:border-[#d81159] hover:-translate-y-1 hover:shadow-[0_20px_44px_-16px_rgba(216,17,89,0.45)]">
                    <div>
                      <span className="font-serif text-[32px] font-bold text-[#d81159] group-hover:text-white transition-colors duration-300 leading-none tabular-nums block mb-6">
                        {service.num}
                      </span>
                      <h3 className="font-serif text-[21px] sm:text-[22px] font-bold leading-[1.28] text-[#111111] group-hover:text-white transition-colors duration-300 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-[14.5px] md:text-[15px] leading-[1.68] text-[#45454C] group-hover:text-white/90 transition-colors duration-300">
                        {service.description}
                      </p>
                    </div>
                    <div className="pt-8 flex justify-center md:justify-start">
                      <button
                        type="button"
                        onClick={() => onNavigate(service.page)}
                        className="inline-flex items-center justify-center px-7 py-2.5 text-[13px] font-semibold text-[#111111] border border-black/15 bg-white/80 rounded-full group-hover:bg-white group-hover:border-white group-hover:text-[#d81159] transition-colors duration-300 whitespace-nowrap"
                      >
                        Get Info
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 06. Out of the sketchbook, into the world — 2-Column Case Study Showcase */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end items-center justify-between gap-6 mb-12 text-center md:text-left">
            <div className="max-w-2xl space-y-3.5">
              <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
                04 · Out of the sketchbook, into the world.
              </p>
              <h2 className="font-serif text-[clamp(2.1rem,3.4vw,3rem)] font-bold leading-[1.14] tracking-[-0.02em] text-[#111111] text-balance">
                <TextReveal>A little look at what I’ve been creating.</TextReveal>
              </h2>
            </div>
            <p className="text-[15.5px] md:text-[16px] leading-[1.65] text-[#4E4E55] max-w-md">
              Every project has its own story. Here are a few identities and digital experiences
              I’ve had the pleasure of working on.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={(idx % 2) * 0.06}>
                <article
                  onClick={() => onSelectProject(project.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') onSelectProject(project.id);
                  }}
                  className="group h-full rounded-2xl overflow-hidden border border-black/10 bg-white flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_-20px_rgba(17,17,17,0.16)]"
                >
                  <div className="h-[260px] sm:h-[320px] lg:h-[360px] w-full overflow-hidden">
                    <ProjectVisual theme={project.visualTheme} variant="card" />
                  </div>
                  <div className="p-7 lg:p-8 flex-1 flex flex-col justify-between space-y-4 text-center md:text-left">
                    <div className="space-y-2.5">
                      <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#d81159]">
                        Project 0{idx + 1} · {project.scope}
                        {project.industry && project.scope !== project.industry
                          ? ` · ${project.industry}`
                          : ''}
                      </p>
                      <h3 className="font-serif text-[25px] lg:text-[27px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#111111]">
                        {project.title}
                      </h3>
                      <p className="text-[15px] leading-[1.6] text-[#4E4E55]">
                        {project.cardCaption}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#111111] underline underline-offset-4 decoration-black/25 group-hover:text-[#d81159] group-hover:decoration-[#d81159] transition-colors pt-1 w-fit mx-auto md:mx-0">
                      Read Full Case Study
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-2 px-8 py-3 text-[13.5px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/25 whitespace-nowrap"
            >
              Explore All Projects
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>
      </section>

      {/* 05. The AUVE Shop — Full-width dark box with uploaded purple/coral petals (Image 2) */}
      <section id="auve-shop" className="w-full px-0 py-0 scroll-mt-20">
        <Reveal>
          <div className="relative w-full bg-[#000000] text-white px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 md:py-24 overflow-hidden">
            {/* Uploaded Ruffled Petals Artwork (Image 2) with scroll parallax */}
            <ParallaxLayer offset={26}>
              <img
                src="/assets/aistudio/image_32349f0e.png"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover object-[78%_50%] scale-[1.12] opacity-95 select-none"
              />
            </ParallaxLayer>
            {/* Smooth horizontal dark fade for crisp copy readability */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20 lg:hidden"
            />

            <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#ff6699] tabular-nums">
                  05 · The AUVE Shop
                </p>
                <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white text-balance">
                  <TextReveal>Good ideas deserve to exist beyond the screen.</TextReveal>
                </h2>
                <p className="text-[15.5px] md:text-[16.5px] leading-[1.72] text-white/80 max-w-2xl mx-auto lg:mx-0">
                  A growing collection of digital products, creative resources, and thoughtfully made
                  tools — created by AUVE for curious minds and creative businesses.
                </p>
                <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('shop')}
                    className="inline-flex items-center justify-center px-8 py-3 text-[13.5px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/35 active:scale-[0.98] whitespace-nowrap"
                  >
                    Coming Soon
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4 lg:gap-5">
                {[
                  { label: 'Templates', note: 'Brand & social kits' },
                  { label: 'Toolkits', note: 'Creative systems' },
                  { label: 'Guides', note: 'Strategy notes' },
                  { label: 'Digital Drops', note: 'Original editions' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/18 bg-black/48 backdrop-blur-md p-6 flex flex-col justify-between items-center lg:items-start text-center lg:text-left min-h-[126px]"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff6699]" aria-hidden="true" />
                    <div>
                      <p className="font-serif text-[17.5px] font-semibold text-white">{item.label}</p>
                      <p className="text-[13px] text-white/75 mt-0.5">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 06. Client Notes — Interactive Slideshow matching reference image */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 md:py-24 overflow-hidden">
        <Reveal className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left">
          <div className="space-y-3.5">
            <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
              06 · Client Notes
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111]">
              <TextReveal>A few words from lovely people.</TextReveal>
            </h2>
            <p className="text-[15.5px] md:text-[16.5px] leading-[1.68] text-[#4E4E55] pt-1">
              The best part of creating something together? Hearing how it feels on the other side.
            </p>
          </div>

          <div className="flex items-center justify-center md:justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full border border-black/15 bg-white hover:border-[#d81159] hover:text-[#d81159] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4.5 h-4.5" />
            </button>
            <button
              type="button"
              onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full border border-black/15 bg-white hover:border-[#d81159] hover:text-[#d81159] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </Reveal>

        <div
          onMouseEnter={() => setTestimonialPaused(true)}
          onMouseLeave={() => setTestimonialPaused(false)}
          className="relative"
        >
          {/* Desktop / Tablet horizontal slideshow with peeking cards matching screenshot */}
          <div className="hidden md:block overflow-hidden">
            <motion.div
              animate={{ x: `${-testimonialIdx * 40}%` }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-stretch"
            >
              {[...TESTIMONIALS, ...TESTIMONIALS].map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="shrink-0 w-[40%] pr-6 flex"
                >
                  <div className="w-full rounded-2xl border border-black/[0.06] bg-white p-8 lg:p-10 flex flex-col justify-between gap-7 shadow-[0_12px_36px_-22px_rgba(17,17,17,0.12)]">
                    <p className="font-serif text-[18px] lg:text-[20px] leading-[1.54] text-[#1A1A1D]">
                      {item.quote}
                    </p>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#d81159]">
                      — {item.author}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Mobile centered single-card slideshow */}
          <div className="md:hidden overflow-hidden">
            <motion.div
              key={TESTIMONIALS[testimonialIdx].id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-black/[0.06] bg-white p-7 text-center flex flex-col justify-between gap-6 shadow-[0_12px_36px_-22px_rgba(17,17,17,0.12)] min-h-[260px]"
            >
              <p className="font-serif text-[16.5px] leading-[1.58] text-[#1A1A1D]">
                {TESTIMONIALS[testimonialIdx].quote}
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d81159]">
                — {TESTIMONIALS[testimonialIdx].author}
              </p>
            </motion.div>
          </div>

          {/* Slideshow indicator dots */}
          <div className="mt-7 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((item, idx) => {
              const active = idx === testimonialIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTestimonialIdx(idx)}
                  aria-label={`Show testimonial ${idx + 1} from ${item.author}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active ? 'w-7 bg-[#d81159]' : 'w-2 bg-black/15 hover:bg-black/30'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 07. Start a Conversation — Full-width compact Split CTA echoing Image 3 with Image 4 */}
      <section className="w-full bg-[#F7F6F3] py-4 sm:py-5 md:py-6">
        <div className="w-full px-3 sm:px-5 md:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              {/* Left Dark Card */}
              <div className="lg:col-span-4 rounded-[22px] sm:rounded-[26px] bg-[#141114] text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden min-h-[260px] sm:min-h-[280px] lg:min-h-[300px]">
                <div className="relative z-10 space-y-3 text-center lg:text-left">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#ff6699] tabular-nums">
                    07 · Start a Conversation
                  </p>
                  <h2 className="font-serif text-[clamp(1.6rem,2.4vw,2.15rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white text-balance">
                    <TextReveal>Have an idea? Let’s make something of it.</TextReveal>
                  </h2>
                  <p className="text-[13.5px] leading-[1.58] text-white/75 max-w-sm mx-auto lg:mx-0">
                    Maybe it’s a brand you’ve been dreaming about, a product you’ve been planning,
                    or an idea you’re ready to explore.
                  </p>
                </div>

                {/* Split White Pill + Brand Pink Arrow Circle Button */}
                <div className="relative z-10 pt-5 flex items-center justify-center lg:justify-start">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry()}
                    className="group inline-flex items-center gap-0 active:scale-[0.98] transition-transform"
                  >
                    <span className="h-10 px-6 rounded-full bg-white group-hover:bg-[#F6F0F5] text-[#111111] text-[12.5px] font-semibold inline-flex items-center whitespace-nowrap transition-colors">
                      Let’s Start a Project
                    </span>
                    <span className="w-10 h-10 rounded-full bg-[#d81159] group-hover:bg-[#b80d4b] text-white inline-flex items-center justify-center transition-colors shrink-0">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2.2} />
                    </span>
                  </button>
                </div>
              </div>

              {/* Right Large Rounded Image Holder (Image 4) */}
              <div className="lg:col-span-8 rounded-[22px] sm:rounded-[26px] overflow-hidden relative h-[240px] sm:h-[280px] lg:h-[300px] bg-[#0B0A10] group">
                <img
                  src="/assets/aistudio/image_effbcc25.png"
                  alt="Iridescent glowing botanical artwork"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
