import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { CASE_STUDIES, HOME_FEATURED_IDS, TESTIMONIALS } from '../data/studioData';
import type { RoutePage } from '../types';
import { ProjectVisual } from '../components/StudioVisuals';
import { MarqueeTicker, Reveal } from '../components/SharedUI';

export const HomePage: React.FC<{
  onNavigate: (page: RoutePage) => void;
  onSelectProject: (id: string) => void;
  onOpenInquiry: (preset?: string) => void;
}> = ({ onNavigate, onSelectProject, onOpenInquiry }) => {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [testimonialPaused, setTestimonialPaused] = useState(false);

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
      {/* 02. Hero Section — Split Editorial Layout matching reference image */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-10 pt-14 md:pt-20 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5 text-center lg:text-left"
          >
            <p className="text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
              01 · AUVE
            </p>
            <h1 className="font-serif text-[clamp(2.45rem,4.5vw,3.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#111111] text-balance">
              Independent Creative Studio &amp; Product House
            </h1>
            <p className="text-[16px] md:text-[17px] leading-[1.65] text-[#4E4E55] max-w-[490px] mx-auto lg:mx-0 pt-1">
              An independent creative studio by Rabia, exploring the intersection of thoughtful
              design, original ideas, and digital products.
            </p>
            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center justify-center px-7 py-3 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/25 active:scale-[0.98] whitespace-nowrap"
              >
                View My Work
              </button>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('auve-shop');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center justify-center px-7 py-3 text-[13px] font-semibold text-[#111111] bg-white hover:bg-[#F7F7F8] border border-black/15 rounded-full transition-colors whitespace-nowrap"
              >
                Explore Products
              </button>
            </div>
          </motion.div>

          {/* Right Column — Soft-shadow rounded showcase card matching reference image */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[460px] aspect-[4/4.6] rounded-[28px] bg-gradient-to-br from-[#F4F2EE] via-[#FAF9F7] to-[#ECEAE6] p-8 sm:p-10 shadow-[0_28px_70px_-18px_rgba(17,17,17,0.18)] border border-black/[0.04] flex flex-col justify-between overflow-hidden group">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#555]">
                <span>Studio Notice</span>
                <span className="text-[#d81159] font-semibold">2027</span>
              </div>

              {/* Crisp editorial held-poster aesthetic echoing reference hero — black card */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-[#111111] text-white rounded-xl shadow-[0_18px_44px_-12px_rgba(0,0,0,0.42)] border border-white/[0.08] px-7 py-10 text-center -rotate-2 transition-transform duration-500 group-hover:rotate-0"
              >
                <div className="mb-4 flex justify-center">
                  <img
                    src="/assets/aistudio/Auve_Logo_white_532681ac.png"
                    alt="AUVÉ by Rabia"
                    className="h-20 sm:h-24 w-auto object-contain"
                  />
                </div>
                <p className="font-serif text-[26px] sm:text-[31px] leading-[1.12] font-bold text-white tracking-[-0.02em]">
                  Now welcoming select projects for <span className="text-[#d81159]">2027.</span>
                </p>
                <div className="mt-5 h-[1px] w-12 bg-white/20 mx-auto" />
                <p className="mt-3 text-[10px] uppercase tracking-[0.26em] text-white/70">
                  Creative Studio · Product House
                </p>
              </motion.div>

              <div className="flex items-center justify-between text-[11px] text-[#666]">
                <span>Independent Creative Studio</span>
                <span className="font-medium text-[#111111]">By Rabia</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 03. Announcement Strip */}
      <MarqueeTicker />

      {/* 04. About AUVE — Portrait Card Left + Editorial Text Right matching reference */}
      <section className="max-w-[1160px] mx-auto px-5 md:px-10 py-20 md:py-28">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Rounded Founder Portrait Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[390px] aspect-[4/4.8] rounded-[28px] bg-[#141416] text-white shadow-[0_28px_65px_-20px_rgba(17,17,17,0.28)] overflow-hidden group">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-04-27_at_10.42.37_PM_e270826e.jpeg"
                  alt="Rabia, Founder and Designer at AUVÉ Studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_26%] scale-[1.04] transition-transform duration-700 group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25 pointer-events-none" />
                <div className="absolute top-6 inset-x-7 z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-white/85">
                  <span>The Founder</span>
                  <span>AUVE</span>
                </div>
                <div className="absolute bottom-6 inset-x-7 z-10 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-serif text-[26px] font-bold leading-tight text-white">Rabia</p>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#ff70a0] mt-1 font-semibold">
                      Founder &amp; Designer
                    </p>
                  </div>
                  <span className="text-[10.5px] uppercase tracking-[0.16em] text-white/75 pb-1">
                    Brand &amp; Product
                  </span>
                </div>
              </div>
            </div>

            {/* Right Text Column */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
                02 · About AUVE
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] text-balance">
                A little introduction.
              </h2>
              <div className="space-y-4 text-[15px] md:text-[16px] leading-[1.72] text-[#45454C] max-w-[580px] mx-auto lg:mx-0 pt-1">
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
                  className="inline-flex items-center gap-2 px-7 py-3 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/25 whitespace-nowrap"
                >
                  Get to Know AUVE
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 03. What AUVE creates — 3 Numbered Bordered Cards turning pink on hover */}
      <section className="max-w-[1160px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <Reveal>
          <div className="max-w-none mb-12 space-y-3 text-center md:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
              03 · Services &amp; Capabilities
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.2vw,2.65rem)] font-bold leading-[1.18] tracking-[-0.02em] text-[#111111] lg:whitespace-nowrap">
              What AUVE creates.
            </h2>
            <p className="text-[14.5px] md:text-[15.5px] leading-[1.68] text-[#4E4E55] pt-1 lg:whitespace-nowrap">
              Thoughtful design across commissioned client work and original studio creations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <Reveal key={service.num} delay={i * 0.07}>
                <div className="group h-full rounded-2xl border border-black/10 bg-white p-8 flex flex-col justify-between text-center md:text-left transition-all duration-300 hover:bg-[#d81159] hover:border-[#d81159] hover:-translate-y-1 hover:shadow-[0_20px_44px_-16px_rgba(216,17,89,0.4)]">
                  <div>
                    <span className="font-serif text-[30px] font-bold text-[#d81159] group-hover:text-white transition-colors duration-300 leading-none tabular-nums block mb-6">
                      {service.num}
                    </span>
                    <h3 className="font-serif text-[19px] font-bold leading-[1.3] text-[#111111] group-hover:text-white transition-colors duration-300 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.68] text-[#4E4E55] group-hover:text-white/90 transition-colors duration-300">
                      {service.description}
                    </p>
                  </div>
                  <div className="pt-8 flex justify-center md:justify-start">
                    <button
                      type="button"
                      onClick={() => onNavigate(service.page)}
                      className="inline-flex items-center justify-center px-6 py-2.5 text-[12px] font-semibold text-[#111111] border border-black/15 rounded-full group-hover:bg-white group-hover:border-white group-hover:text-[#d81159] transition-colors duration-300 whitespace-nowrap"
                    >
                      Get Info
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 06. Out of the sketchbook, into the world — 2-Column Case Study Showcase */}
      <section className="max-w-[1160px] mx-auto px-5 md:px-10 py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end items-center justify-between gap-6 mb-12 text-center md:text-left">
            <div className="max-w-xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
                04 · Out of the sketchbook, into the world.
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] text-balance">
                A little look at what I’ve been creating.
              </h2>
            </div>
            <p className="text-[15px] leading-[1.6] text-[#4E4E55] max-w-sm">
              Every project has its own story. Here are a few identities and digital experiences
              I’ve had the pleasure of working on.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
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
                  <div className="h-[250px] sm:h-[290px] w-full overflow-hidden">
                    <ProjectVisual theme={project.visualTheme} variant="card" />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between space-y-4 text-center md:text-left">
                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d81159]">
                        Project 0{idx + 1} · {project.scope}
                        {project.industry && project.scope !== project.industry
                          ? ` · ${project.industry}`
                          : ''}
                      </p>
                      <h3 className="font-serif text-[25px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#111111]">
                        {project.title}
                      </h3>
                      <p className="text-[14.5px] leading-[1.55] text-[#4E4E55]">
                        {project.cardCaption}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#111111] underline underline-offset-4 decoration-black/25 group-hover:text-[#d81159] group-hover:decoration-[#d81159] transition-colors pt-1 w-fit mx-auto md:mx-0">
                      Read Full Case Study
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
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
              className="inline-flex items-center gap-2 px-8 py-3 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/25 whitespace-nowrap"
            >
              Explore All Projects
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>
      </section>

      {/* 05. The AUVE Shop */}
      <section id="auve-shop" className="max-w-[1160px] mx-auto px-5 md:px-10 py-16 md:py-24 scroll-mt-20">
        <Reveal>
          <div className="rounded-[28px] bg-[#0C0C0E] text-white px-7 sm:px-12 md:px-16 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center overflow-hidden relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 w-[360px] h-[360px] rounded-full opacity-25 blur-3xl bg-[#d81159]"
            />
            <div className="relative z-10 lg:col-span-7 space-y-5 text-center lg:text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff6699] tabular-nums">
                05 · The AUVE Shop
              </p>
              <h2 className="font-serif text-[clamp(1.95rem,3.4vw,2.85rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white text-balance">
                Good ideas deserve to exist beyond the screen.
              </h2>
              <p className="text-[15px] md:text-[16px] leading-[1.7] text-white/75 max-w-xl mx-auto lg:mx-0">
                A growing collection of digital products, creative resources, and thoughtfully made
                tools — created by AUVE for curious minds and creative businesses.
              </p>
              <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="inline-flex items-center justify-center px-8 py-3 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/30 active:scale-[0.98] whitespace-nowrap"
                >
                  Coming Soon
                </button>
              </div>
            </div>

            <div className="relative z-10 lg:col-span-5 grid grid-cols-2 gap-4">
              {[
                { label: 'Templates', note: 'Brand & social kits' },
                { label: 'Toolkits', note: 'Creative systems' },
                { label: 'Guides', note: 'Strategy notes' },
                { label: 'Digital Drops', note: 'Original editions' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xs p-5 flex flex-col justify-between items-center lg:items-start text-center lg:text-left min-h-[112px]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#d81159]" aria-hidden="true" />
                  <div>
                    <p className="font-serif text-[16px] font-semibold text-white">{item.label}</p>
                    <p className="text-[12px] text-white/55 mt-0.5">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 06. Client Notes — Interactive Slideshow matching reference image */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-10 py-16 md:py-24 overflow-hidden">
        <Reveal className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left">
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
              06 · Client Notes
            </p>
            <h2 className="font-serif text-[clamp(1.9rem,3.2vw,2.65rem)] font-bold leading-[1.18] tracking-[-0.02em] text-[#111111]">
              A few words from lovely people.
            </h2>
            <p className="text-[14.5px] md:text-[15.5px] leading-[1.68] text-[#4E4E55] pt-1">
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
              className="w-10 h-10 rounded-full border border-black/15 bg-white hover:border-[#d81159] hover:text-[#d81159] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-black/15 bg-white hover:border-[#d81159] hover:text-[#d81159] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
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
                  <div className="w-full rounded-2xl border border-black/[0.06] bg-white p-8 lg:p-9 flex flex-col justify-between gap-7 shadow-[0_12px_36px_-22px_rgba(17,17,17,0.12)]">
                    <p className="font-serif text-[17px] lg:text-[18.5px] leading-[1.52] text-[#1A1A1D]">
                      {item.quote}
                    </p>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d81159]">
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

      {/* 07. Start a Conversation — Blush Rose Rounded Banner */}
      <section className="max-w-[1160px] mx-auto px-5 md:px-10 pt-8 pb-20 md:pb-28">
        <Reveal>
          <div className="rounded-[28px] bg-gradient-to-br from-[#FDEBF1] via-[#FCF0F4] to-[#F8DFE9] px-6 sm:px-12 py-16 md:py-22 text-center space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
              07 · Start a Conversation
            </p>
            <h2 className="font-serif text-[clamp(2.15rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#111111] max-w-2xl mx-auto text-balance">
              Have an idea? Let’s make something of it.
            </h2>
            <p className="text-[15.5px] md:text-[16.5px] leading-[1.65] text-[#45454C] max-w-xl mx-auto pt-1">
              Maybe it’s a brand you’ve been dreaming about, a product you’ve been planning, or
              simply an idea you’re ready to explore. Whatever it is, I’d love to hear about it.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenInquiry()}
                className="inline-flex items-center gap-2 px-8 py-3.5 text-[13.5px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/25 active:scale-[0.98] whitespace-nowrap"
              >
                Let’s Start a Project
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
