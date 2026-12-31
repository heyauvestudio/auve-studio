import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Check, Instagram, Loader2, Mail, Sparkles } from 'lucide-react';
import type { RoutePage } from '../types';
import { ParallaxLayer, Reveal, TextReveal } from '../components/SharedUI';

const SERVICE_OPTIONS = [
  'Brand Identity Design',
  'UI/UX & Product Design',
  'Social Media Design',
  'Design Retainer',
  'Something else',
] as const;

type ServiceOption = (typeof SERVICE_OPTIONS)[number];

const EXISTING_OPTIONS = [
  "Yes, it's already established.",
  "No, it's a new idea.",
  'I need a redesign or refresh.',
];

const BUDGET_OPTIONS = [
  'Under ₹15,000',
  '₹15,000 – ₹30,000',
  '₹30,000 – ₹60,000',
  '₹60,000+',
  "I'm open to discussing it.",
];

const TIMELINE_OPTIONS = [
  'As soon as possible',
  'Within 2 weeks',
  'Within a month',
  "I'm still exploring.",
];

const SOURCE_OPTIONS = [
  'Instagram',
  'LinkedIn',
  'Behance',
  'Google Search',
  'Referral',
  'Other',
];

function mapPresetToService(preset?: string): ServiceOption[] {
  if (!preset) return ['Brand Identity Design'];
  const p = preset.toLowerCase();
  if (p.includes('ui') || p.includes('ux') || p.includes('product') || p.includes('web') || p.includes('mobile')) {
    return ['UI/UX & Product Design'];
  }
  if (p.includes('retainer')) return ['Design Retainer'];
  if (p.includes('social') && p.includes('brand')) {
    return ['Brand Identity Design', 'Social Media Design'];
  }
  if (p.includes('social') || p.includes('instagram') || p.includes('carousel') || p.includes('story')) {
    return ['Social Media Design'];
  }
  if (p.includes('brand')) return ['Brand Identity Design'];
  return ['Something else'];
}

export const ContactPage: React.FC<{
  presetService?: string;
  onNavigate: (page: RoutePage) => void;
}> = ({ presetService, onNavigate }) => {
  // 01. About you
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [business, setBusiness] = useState('');
  const [location, setLocation] = useState('');

  // 02. What are we creating? (multi-select)
  const [selectedServices, setSelectedServices] = useState<ServiceOption[]>(() =>
    mapPresetToService(presetService)
  );
  const [projectDesc, setProjectDesc] = useState('');
  const [existingStatus, setExistingStatus] = useState('');

  // Conditional follow-ups (shown dynamically per selected service)
  const [brandGuidelines, setBrandGuidelines] = useState('');
  const [uiPlatforms, setUiPlatforms] = useState('');
  const [socialPlatforms, setSocialPlatforms] = useState('');
  const [retainerType, setRetainerType] = useState('');

  // 03. Project details
  const [budget, setBudget] = useState('');
  const [startWhen, setStartWhen] = useState('');
  const [launchDate, setLaunchDate] = useState('');

  // 04. Vision
  const [extraNotes, setExtraNotes] = useState('');
  const [foundVia, setFoundVia] = useState('');

  const [website, setWebsite] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showMailtoFallback, setShowMailtoFallback] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (presetService) {
      setSelectedServices(mapPresetToService(presetService));
    }
  }, [presetService]);

  const toggleService = (opt: ServiceOption) => {
    setSelectedServices((prev) =>
      prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev, opt]
    );
  };

  const buildMailtoHref = () => {
    const subjectLine = `New AUVÉ Inquiry — ${name.trim()} (${selectedServices[0] || 'Project'})`;
    const bodyLines = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      business.trim() ? `Business / Brand: ${business.trim()}` : '',
      location.trim() ? `Location: ${location.trim()}` : '',
      selectedServices.length > 0 ? `Services: ${selectedServices.join(', ')}` : '',
      existingStatus ? `Current Stage: ${existingStatus}` : '',
      brandGuidelines.trim() ? `Brand Guidelines: ${brandGuidelines.trim()}` : '',
      uiPlatforms.trim() ? `UI/UX Platforms: ${uiPlatforms.trim()}` : '',
      socialPlatforms.trim() ? `Social Platforms: ${socialPlatforms.trim()}` : '',
      retainerType.trim() ? `Retainer Interest: ${retainerType.trim()}` : '',
      budget ? `Estimated Budget: ${budget}` : '',
      startWhen ? `Start Timeline: ${startWhen}` : '',
      launchDate.trim() ? `Target Launch: ${launchDate.trim()}` : '',
      foundVia ? `Found Via: ${foundVia}` : '',
      extraNotes.trim() ? `Additional Notes: ${extraNotes.trim()}` : '',
      '',
      'Project Overview:',
      projectDesc.trim(),
    ].filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''));
    return `mailto:heyauvestudio@gmail.com?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setShowMailtoFallback(false);

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!projectDesc.trim()) {
      setError('Please tell me a little about your project.');
      return;
    }
    if (!budget) {
      setError('Please select an estimated budget range.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          business: business.trim(),
          location: location.trim(),
          selectedServices,
          projectDesc: projectDesc.trim(),
          existingStatus,
          brandGuidelines: brandGuidelines.trim(),
          uiPlatforms: uiPlatforms.trim(),
          socialPlatforms: socialPlatforms.trim(),
          retainerType: retainerType.trim(),
          budget,
          startWhen,
          launchDate: launchDate.trim(),
          extraNotes: extraNotes.trim(),
          foundVia,
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        configured?: boolean;
      };

      if (!response.ok || !data.ok) {
        const fallbackMessage =
          response.status === 404
            ? 'The contact form server is not active on this preview link (404). Open the live Development preview or publish the app, or send your inquiry directly via email below.'
            : `Could not send your inquiry right now (response ${response.status}). You can send it directly via email below.`;
        setError(data.error || fallbackMessage);
        setShowMailtoFallback(true);
        return;
      }

      setSubmitted(true);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    } catch {
      setError(
        'Could not reach the mail server right now. You can send your inquiry directly via email below.'
      );
      setShowMailtoFallback(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setBusiness('');
    setLocation('');
    setSelectedServices(['Brand Identity Design']);
    setProjectDesc('');
    setExistingStatus('');
    setBrandGuidelines('');
    setUiPlatforms('');
    setSocialPlatforms('');
    setRetainerType('');
    setBudget('');
    setStartWhen('');
    setLaunchDate('');
    setExtraNotes('');
    setFoundVia('');
    setWebsite('');
    setShowMailtoFallback(false);
    setError('');
  };

  let savedMedium: string | null = null;
  try {
    savedMedium =
      typeof window !== 'undefined' ? window.localStorage.getItem('auve_medium_handle') : null;
  } catch {
    savedMedium = null;
  }
  const mediumHref = savedMedium
    ? `https://medium.com/@${savedMedium.replace(/^@/, '')}`
    : 'https://medium.com';

  return (
    <div className="w-full bg-white text-[#111111]">
      {/* Top Dark Sculpted Hero Banner echoing reference */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-5 sm:pt-7">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] bg-[#0B0B0D] text-white px-7 sm:px-12 md:px-16 pt-16 sm:pt-20 pb-12 sm:pb-16 min-h-[220px] sm:min-h-[260px] flex flex-col justify-end"
        >
          {/* Uploaded blue/peach floral backdrop rotated to fill wide banner with scroll parallax */}
          <ParallaxLayer offset={22}>
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden [container-type:size] pointer-events-none"
            >
              <img
                src="/assets/aistudio/image_b907a616.png"
                alt=""
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100cqh] h-[100cqw] scale-[1.12] max-w-none rotate-90 object-cover object-center"
              />
            </div>
          </ParallaxLayer>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/78 via-black/48 to-black/32"
          />

          <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 text-center sm:text-left">
            <div>
              <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.24em] text-[#ff6699] mb-3">
                Project Inquiry
              </p>
              <h1 className="font-serif text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.025em]">
                <TextReveal immediate delay={0.1}>
                  Get In <span className="italic font-normal">Touch</span>
                </TextReveal>
              </h1>
            </div>
            <p className="text-[15px] sm:text-[16px] text-white/75 max-w-md leading-[1.6]">
              Now welcoming select brand identity, UI/UX, and social media projects for 2027.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Main Split Form Section on Soft Warm Surface echoing reference */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 mt-6">
        <div className="rounded-[28px] bg-[#FAF8F5] border border-black/[0.05] px-6 sm:px-10 md:px-14 lg:px-16 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Intro Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-[104px] space-y-6 text-center lg:text-left">
              <Reveal>
                <span className="inline-flex items-center justify-center lg:justify-start gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d81159] mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  Project Inquiry
                </span>
                <h2 className="font-serif text-[clamp(1.9rem,3vw,2.55rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] text-balance">
                  Let’s talk about <span className="italic font-normal">your idea.</span>
                </h2>
                <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#4E4E55]">
                  Every good project starts somewhere. Tell me a little about yours, and I’ll get
                  back to you with the next steps.
                </p>

                {/* Honest studio note echoing reference proof strip */}
                <div className="mt-8 pt-6 border-t border-black/10 space-y-4">
                  <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                    <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0 bg-[#141416]">
                      <img
                        src="/assets/aistudio/WhatsApp_Image_2026-04-27_at_10.42.37_PM_e270826e.jpeg"
                        alt="Rabia, Founder of AUVÉ"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-[50%_22%]"
                      />
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-[#111111]">
                        Direct conversation with Rabia
                      </p>
                      <p className="text-[12px] text-[#66666E]">
                        Usually replies within 24–48 business hours
                      </p>
                    </div>
                  </div>
                  <p className="text-[12px] leading-[1.6] text-[#6E6E75]">
                    No need to attach large files yet — we can share moodboards, references, and
                    documents after our first hello.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right Clean Underline Form */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="bg-white rounded-[24px] p-8 sm:p-12 border border-black/[0.06] shadow-[0_20px_50px_-24px_rgba(17,17,17,0.12)] text-center space-y-5"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#d81159] text-white flex items-center justify-center mx-auto shadow-lg shadow-[#d81159]/25">
                      <Check className="w-7 h-7" strokeWidth={2.5} />
                    </div>
                    <h3 className="font-serif text-[clamp(1.6rem,3vw,2.1rem)] font-bold text-[#111111]">
                      Thanks for considering AUVE. I’ll be in touch soon!
                    </h3>
                    <p className="text-[14.5px] leading-[1.7] text-[#4E4E55] max-w-md mx-auto">
                      Your inquiry regarding{' '}
                      <strong className="text-[#111111]">
                        {selectedServices.length > 0
                          ? selectedServices.join(', ')
                          : 'your project'}
                      </strong>{' '}
                      has been sent directly to my Gmail inbox. I’ll reply at{' '}
                      <strong className="text-[#111111]">{email}</strong> with next steps.
                    </p>
                    <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('home')}
                        className="px-7 py-3 rounded-full bg-[#d81159] hover:bg-[#b80d4b] text-white text-[13px] font-semibold transition-colors"
                      >
                        Back to Home
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-7 py-3 rounded-full bg-white hover:bg-[#F4F4F5] text-[#111111] border border-black/15 text-[13px] font-semibold transition-colors"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-12"
                  >
                    {/* Hidden spam honeypot */}
                    <div aria-hidden="true" className="hidden">
                      <label>
                        Leave this blank
                        <input
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                        />
                      </label>
                    </div>

                    {/* 01. A little about you */}
                    <div className="space-y-6">
                      <h3 className="font-serif text-[18px] sm:text-[19px] font-bold text-[#111111] flex items-center gap-2.5">
                        <span className="text-[#d81159] tabular-nums">01.</span>
                        <span>A little about you</span>
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                        <label className="block">
                          <span className="text-[12px] font-semibold text-[#2C2C32]">
                            Your name <span className="text-[#d81159]">*</span>
                          </span>
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your full name"
                            className="mt-2 w-full bg-transparent border-b border-black/20 focus:border-[#d81159] py-2.5 text-[14.5px] text-[#111111] placeholder:text-[#8E8E96] focus:outline-none transition-colors"
                          />
                        </label>

                        <label className="block">
                          <span className="text-[12px] font-semibold text-[#2C2C32]">
                            Email address <span className="text-[#d81159]">*</span>
                          </span>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@brand.com"
                            className="mt-2 w-full bg-transparent border-b border-black/20 focus:border-[#d81159] py-2.5 text-[14.5px] text-[#111111] placeholder:text-[#8E8E96] focus:outline-none transition-colors"
                          />
                        </label>

                        <label className="block">
                          <span className="text-[12px] font-semibold text-[#2C2C32]">
                            Business / Brand name
                          </span>
                          <input
                            type="text"
                            value={business}
                            onChange={(e) => setBusiness(e.target.value)}
                            placeholder="Optional"
                            className="mt-2 w-full bg-transparent border-b border-black/20 focus:border-[#d81159] py-2.5 text-[14.5px] text-[#111111] placeholder:text-[#8E8E96] focus:outline-none transition-colors"
                          />
                        </label>

                        <label className="block">
                          <span className="text-[12px] font-semibold text-[#2C2C32]">
                            Where are you based?
                          </span>
                          <input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="City / Country (optional)"
                            className="mt-2 w-full bg-transparent border-b border-black/20 focus:border-[#d81159] py-2.5 text-[14.5px] text-[#111111] placeholder:text-[#8E8E96] focus:outline-none transition-colors"
                          />
                        </label>
                      </div>
                    </div>

                    {/* 02. What are we creating? */}
                    <div className="space-y-6 pt-2 border-t border-black/10">
                      <h3 className="font-serif text-[18px] sm:text-[19px] font-bold text-[#111111] flex items-center gap-2.5 pt-4">
                        <span className="text-[#d81159] tabular-nums">02.</span>
                        <span>What are we creating?</span>
                      </h3>

                      <div className="space-y-3">
                        <p className="text-[12px] font-semibold text-[#2C2C32]">
                          Select the service(s) you’re interested in — pick as many as you need.
                        </p>
                        <div className="flex flex-wrap gap-2.5">
                          {SERVICE_OPTIONS.map((opt) => {
                            const active = selectedServices.includes(opt);
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => toggleService(opt)}
                                aria-pressed={active}
                                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium border transition-all ${
                                  active
                                    ? 'bg-[#d81159] border-[#d81159] text-white shadow-sm shadow-[#d81159]/25'
                                    : 'bg-white border-black/15 text-[#111111] hover:border-[#d81159]/60'
                                }`}
                              >
                                <span
                                  className={`w-3.5 h-3.5 rounded-[4px] border flex items-center justify-center ${
                                    active
                                      ? 'border-white bg-white/20'
                                      : 'border-black/25'
                                  }`}
                                >
                                  {active && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                                </span>
                                <span>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Conditional follow-up questions based on selected services */}
                      <AnimatePresence initial={false}>
                        {selectedServices.includes('Brand Identity Design') && (
                          <motion.label
                            key="cond-brand"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="block overflow-hidden"
                          >
                            <div className="bg-white/80 rounded-2xl border border-[#d81159]/20 p-4 sm:p-5">
                              <span className="text-[12px] font-semibold text-[#d81159]">
                                Branding follow-up (optional)
                              </span>
                              <p className="text-[12.5px] text-[#3B3B42] mt-0.5 mb-2">
                                Do you already have a logo, color palette, or brand guidelines?
                              </p>
                              <input
                                type="text"
                                value={brandGuidelines}
                                onChange={(e) => setBrandGuidelines(e.target.value)}
                                placeholder="e.g., Starting completely fresh, or refreshing an old logo"
                                className="w-full bg-transparent border-b border-black/15 focus:border-[#d81159] py-2 text-[14px] text-[#111111] placeholder:text-[#9A9AA2] focus:outline-none"
                              />
                            </div>
                          </motion.label>
                        )}

                        {selectedServices.includes('UI/UX & Product Design') && (
                          <motion.label
                            key="cond-uiux"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="block overflow-hidden"
                          >
                            <div className="bg-white/80 rounded-2xl border border-[#d81159]/20 p-4 sm:p-5">
                              <span className="text-[12px] font-semibold text-[#d81159]">
                                UI/UX follow-up (optional)
                              </span>
                              <p className="text-[12.5px] text-[#3B3B42] mt-0.5 mb-2">
                                Which platform(s) and roughly how many screens do you need?
                              </p>
                              <input
                                type="text"
                                value={uiPlatforms}
                                onChange={(e) => setUiPlatforms(e.target.value)}
                                placeholder="e.g., Mobile app (iOS/Android), 8–12 screens, or marketing website"
                                className="w-full bg-transparent border-b border-black/15 focus:border-[#d81159] py-2 text-[14px] text-[#111111] placeholder:text-[#9A9AA2] focus:outline-none"
                              />
                            </div>
                          </motion.label>
                        )}

                        {selectedServices.includes('Social Media Design') && (
                          <motion.label
                            key="cond-social"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="block overflow-hidden"
                          >
                            <div className="bg-white/80 rounded-2xl border border-[#d81159]/20 p-4 sm:p-5">
                              <span className="text-[12px] font-semibold text-[#d81159]">
                                Social media follow-up (optional)
                              </span>
                              <p className="text-[12.5px] text-[#3B3B42] mt-0.5 mb-2">
                                Which platforms are you active on, and roughly how many posts per month?
                              </p>
                              <input
                                type="text"
                                value={socialPlatforms}
                                onChange={(e) => setSocialPlatforms(e.target.value)}
                                placeholder="e.g., Instagram & LinkedIn, 12–15 posts/month"
                                className="w-full bg-transparent border-b border-black/15 focus:border-[#d81159] py-2 text-[14px] text-[#111111] placeholder:text-[#9A9AA2] focus:outline-none"
                              />
                            </div>
                          </motion.label>
                        )}

                        {selectedServices.includes('Design Retainer') && (
                          <motion.div
                            key="cond-retainer"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="bg-white/80 rounded-2xl border border-[#d81159]/20 p-4 sm:p-5 space-y-2.5">
                              <span className="text-[12px] font-semibold text-[#d81159] block">
                                Retainer focus (optional)
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {['Social Media Retainer', 'Brand Design Retainer', 'Product Design Retainer'].map(
                                  (rt) => (
                                    <button
                                      key={rt}
                                      type="button"
                                      onClick={() =>
                                        setRetainerType((prev) => (prev === rt ? '' : rt))
                                      }
                                      className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium border transition-colors ${
                                        retainerType === rt
                                          ? 'bg-[#111111] border-[#111111] text-white'
                                          : 'bg-white border-black/15 text-[#333] hover:border-[#111111]'
                                      }`}
                                    >
                                      {rt}
                                    </button>
                                  )
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <label className="block">
                        <span className="text-[12px] font-semibold text-[#2C2C32]">
                          Tell me a little about your project{' '}
                          <span className="text-[#d81159]">*</span>
                        </span>
                        <textarea
                          rows={3}
                          value={projectDesc}
                          onChange={(e) => setProjectDesc(e.target.value)}
                          placeholder="What are you building, who is it for, and what feels most exciting about it?"
                          className="mt-2 w-full bg-transparent border-b border-black/20 focus:border-[#d81159] py-2.5 text-[14.5px] text-[#111111] placeholder:text-[#8E8E96] focus:outline-none resize-none transition-colors"
                        />
                      </label>

                      <div className="space-y-2.5">
                        <span className="text-[12px] font-semibold text-[#2C2C32] block">
                          Do you already have an existing brand or product?
                        </span>
                        <div className="flex flex-wrap gap-2.5">
                          {EXISTING_OPTIONS.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setExistingStatus((prev) => (prev === opt ? '' : opt))}
                              className={`px-4 py-2 rounded-full text-[12.5px] font-medium border transition-colors ${
                                existingStatus === opt
                                  ? 'bg-[#111111] border-[#111111] text-white'
                                  : 'bg-white border-black/15 text-[#333] hover:border-[#111111]'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* 03. Project details */}
                    <div className="space-y-6 pt-2 border-t border-black/10">
                      <h3 className="font-serif text-[18px] sm:text-[19px] font-bold text-[#111111] flex items-center gap-2.5 pt-4">
                        <span className="text-[#d81159] tabular-nums">03.</span>
                        <span>Project details</span>
                      </h3>

                      <div className="space-y-2.5">
                        <span className="text-[12px] font-semibold text-[#2C2C32] block">
                          What’s your estimated budget? <span className="text-[#d81159]">*</span>
                        </span>
                        <div className="flex flex-wrap gap-2.5">
                          {BUDGET_OPTIONS.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setBudget(opt)}
                              className={`px-4 py-2 rounded-full text-[12.5px] font-medium border transition-colors tabular-nums ${
                                budget === opt
                                  ? 'bg-[#d81159] border-[#d81159] text-white'
                                  : 'bg-white border-black/15 text-[#111111] hover:border-[#d81159]/60'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                        <label className="block">
                          <span className="text-[12px] font-semibold text-[#2C2C32]">
                            When would you like to get started?
                          </span>
                          <select
                            value={startWhen}
                            onChange={(e) => setStartWhen(e.target.value)}
                            className="mt-2 w-full bg-transparent border-b border-black/20 focus:border-[#d81159] py-2.5 text-[14.5px] text-[#111111] focus:outline-none transition-colors"
                          >
                            <option value="">Choose a timeline (optional)</option>
                            {TIMELINE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="block">
                          <span className="text-[12px] font-semibold text-[#2C2C32]">
                            Preferred launch or completion date
                          </span>
                          <input
                            type="text"
                            value={launchDate}
                            onChange={(e) => setLaunchDate(e.target.value)}
                            placeholder="e.g., March 2027 (optional)"
                            className="mt-2 w-full bg-transparent border-b border-black/20 focus:border-[#d81159] py-2.5 text-[14.5px] text-[#111111] placeholder:text-[#8E8E96] focus:outline-none transition-colors"
                          />
                        </label>
                      </div>
                    </div>

                    {/* 04. A little more about your vision */}
                    <div className="space-y-6 pt-2 border-t border-black/10">
                      <h3 className="font-serif text-[18px] sm:text-[19px] font-bold text-[#111111] flex items-center gap-2.5 pt-4">
                        <span className="text-[#d81159] tabular-nums">04.</span>
                        <span>A little more about your vision</span>
                      </h3>

                      <label className="block">
                        <span className="text-[12px] font-semibold text-[#2C2C32]">
                          Is there anything specific you’d like me to know?
                        </span>
                        <textarea
                          rows={2}
                          value={extraNotes}
                          onChange={(e) => setExtraNotes(e.target.value)}
                          placeholder="Tone, inspiration, goals, or any questions you have (optional)"
                          className="mt-2 w-full bg-transparent border-b border-black/20 focus:border-[#d81159] py-2.5 text-[14.5px] text-[#111111] placeholder:text-[#8E8E96] focus:outline-none resize-none transition-colors"
                        />
                      </label>

                      <div className="space-y-2.5">
                        <span className="text-[12px] font-semibold text-[#2C2C32] block">
                          How did you find AUVE?
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {SOURCE_OPTIONS.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setFoundVia((prev) => (prev === opt ? '' : opt))}
                              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium border transition-colors ${
                                foundVia === opt
                                  ? 'bg-[#111111] border-[#111111] text-white'
                                  : 'bg-white border-black/15 text-[#444] hover:border-[#111111]'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {error && (
                      <div
                        className="rounded-xl border border-[#d81159]/25 bg-[#d81159]/[0.04] px-4 py-3.5 space-y-2.5"
                        role="alert"
                      >
                        <p className="text-[13px] font-semibold text-[#b80d4b]">{error}</p>
                        {showMailtoFallback && (
                          <a
                            href={buildMailtoHref()}
                            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#111111] underline underline-offset-4 hover:text-[#d81159] transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Open prefilled email to heyauvestudio@gmail.com</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 px-9 py-3.5 rounded-full bg-[#d81159] hover:bg-[#b80d4b] disabled:opacity-70 disabled:cursor-not-allowed text-white text-[13.5px] font-semibold shadow-lg shadow-[#d81159]/25 transition-all active:scale-[0.98] whitespace-nowrap"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Sending Inquiry…</span>
                          </>
                        ) : (
                          <>
                            <span>Send My Inquiry</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                      <span className="text-[12px] text-[#77777E]">
                        Direct to <strong className="text-[#111111]">heyauvestudio@gmail.com</strong>
                      </span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Need More Help? 3-Card Row echoing reference */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 md:py-24">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3.5">
            <h2 className="font-serif text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold text-[#111111]">
              <TextReveal>
                Need More <span className="italic font-normal">Help?</span>
              </TextReveal>
            </h2>
            <p className="text-[15.5px] md:text-[16.5px] text-[#5B5B62]">
              Reach out anytime — I’m always happy to chat through a quick question or early idea.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href="mailto:heyauvestudio@gmail.com"
              className="group rounded-[22px] bg-[#FAF8F5] hover:bg-[#111111] border border-black/[0.05] p-8 flex flex-col justify-between min-h-[210px] transition-colors duration-300"
            >
              <div>
                <div className="w-11 h-11 rounded-full bg-[#d81159] text-white flex items-center justify-center mb-5">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-[20px] font-bold text-[#111111] group-hover:text-white transition-colors">
                  Email
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5B5B62] group-hover:text-white/75 transition-colors">
                  Questions about timelines, retainers, or custom scopes? Drop a note directly.
                </p>
              </div>
              <span className="mt-6 text-[13.5px] font-semibold text-[#111111] group-hover:text-[#ff70a0] transition-colors break-all">
                heyauvestudio@gmail.com
              </span>
            </a>

            <a
              href="https://www.instagram.com/auve_studio/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="group text-left rounded-[22px] bg-[#FAF8F5] hover:bg-[#111111] border border-black/[0.05] p-8 flex flex-col justify-between min-h-[210px] transition-colors duration-300"
            >
              <div>
                <div className="w-11 h-11 rounded-full bg-[#d81159] text-white flex items-center justify-center mb-5">
                  <Instagram className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-[20px] font-bold text-[#111111] group-hover:text-white transition-colors">
                  Instagram
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5B5B62] group-hover:text-white/75 transition-colors">
                  Behind-the-scenes sketches, work-in-progress peeks, and brand design stories.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#111111] group-hover:text-[#ff70a0] transition-colors">
                @auve_studio
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>

            <a
              href={mediumHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[22px] bg-[#FAF8F5] hover:bg-[#111111] border border-black/[0.05] p-8 flex flex-col justify-between min-h-[210px] transition-colors duration-300"
            >
              <div>
                <div className="w-11 h-11 rounded-full bg-[#d81159] text-white flex items-center justify-center mb-5">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-[20px] font-bold text-[#111111] group-hover:text-white transition-colors">
                  Medium
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5B5B62] group-hover:text-white/75 transition-colors">
                  Read Rabia’s essays on branding, design strategy, and creative studio life.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#111111] group-hover:text-[#ff70a0] transition-colors">
                {savedMedium ? `@${savedMedium.replace(/^@/, '')}` : 'Visit Medium Insights'}
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* Bold Signature Slab above Footer with rotated floral artwork */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pb-14">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] bg-[#0B0B0D] text-white p-8 sm:p-12 md:p-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <ParallaxLayer offset={22}>
              <div
                aria-hidden="true"
                className="absolute inset-0 overflow-hidden [container-type:size] pointer-events-none"
              >
                <img
                  src="/assets/aistudio/image_b907a616.png"
                  alt=""
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100cqh] h-[100cqw] scale-[1.12] max-w-none -rotate-90 object-cover object-center"
                />
              </div>
            </ParallaxLayer>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/74 via-black/48 to-black/60"
            />

            <div className="relative z-10 md:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.26em] text-white/80 font-semibold mb-3">
                By Rabia · Independent Creative Studio
              </p>
              <div className="font-serif text-[clamp(3.6rem,9vw,7rem)] font-bold leading-[0.88] tracking-[-0.04em]">
                <TextReveal>AUVÉ.</TextReveal>
              </div>
            </div>
            <div className="relative z-10 md:col-span-5 divide-y divide-white/25 text-[14px] font-medium">
              {[
                { label: 'Portfolio', action: () => onNavigate('portfolio') },
                { label: 'Services', action: () => onNavigate('services') },
                { label: 'Insights', action: () => onNavigate('blogs') },
                { label: 'About AUVE', action: () => onNavigate('about') },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={link.action}
                  className="w-full py-3.5 flex items-center justify-between text-white hover:text-[#ff70a0] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
