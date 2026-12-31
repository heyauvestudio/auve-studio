import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { CASE_STUDIES } from '../data/studioData';
import type { CaseStudy } from '../types';
import { ProjectVisual } from '../components/StudioVisuals';
import { CTASection, Reveal } from '../components/SharedUI';

export const CaseStudyPage: React.FC<{
  project: CaseStudy;
  onSelectProject: (id: string) => void;
  onOpenInquiry: (preset?: string) => void;
}> = ({ project, onSelectProject, onOpenInquiry }) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const currentIdx = CASE_STUDIES.findIndex((p) => p.id === project.id);
  const nextProject = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <div className="w-full">
      {/* Hero Banner with Overlapping Dark Metadata Strip */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-8 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="w-full min-h-[400px] md:min-h-[480px] rounded-[28px] overflow-hidden bg-[#ECECEE] border border-black/[0.05] relative flex flex-col items-center justify-center text-center px-6 py-20">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <ProjectVisual theme={project.visualTheme} variant="hero" />
            </div>
            <div className="relative z-10">
              <h1 className="font-serif text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold tracking-[-0.025em] leading-[1.09] text-[#111111]">
                {project.title}
              </h1>
              <p className="mt-3 text-[17px] md:text-[21px] text-[#2D2D32] max-w-2xl mx-auto">
                {project.tagline}
              </p>
            </div>
          </div>

          {/* Dark floating info strip */}
          <div className="relative z-20 -mt-10 mx-auto max-w-[1200px] bg-[#2C2C30] text-white rounded-2xl px-6 py-5 shadow-lg grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-[14.5px] md:text-[15.5px] font-medium">
            <div>Industry — {project.industry}</div>
            <div>Scope — {project.scope}</div>
            <div>Timeline — {project.timeline}</div>
          </div>
        </motion.div>
      </section>

      {/* Pull Quote */}
      <section className="max-w-[780px] mx-auto px-5 py-14 text-center">
        <Reveal>
          <blockquote className="font-serif italic text-[clamp(1.7rem,3vw,2.35rem)] leading-[1.3] text-[#111111] text-balance">
            “{project.pullQuote}”
          </blockquote>
        </Reveal>
      </section>

      {/* The Challenge & The Approach */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <Reveal>
            <div className="h-full bg-[#18181A] text-white rounded-2xl p-8 md:p-11 text-center space-y-4">
              <h2 className="font-serif text-[23px] sm:text-[25px] font-bold">The Challenge</h2>
              <p className="text-[15.5px] leading-[1.7] text-white/85">{project.challenge}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full bg-[#18181A] text-white rounded-2xl p-8 md:p-11 text-center space-y-4">
              <h2 className="font-serif text-[23px] sm:text-[25px] font-bold">The Approach</h2>
              <p className="text-[15.5px] leading-[1.7] text-white/85">{project.approach}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Visual Identity */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-10">
        <Reveal>
          <h2 className="font-serif text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold text-center text-[#111111] mb-8">
            Visual Identity
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 rounded-xl overflow-hidden border border-black/[0.06]">
            <div className="h-[260px] md:h-[300px] bg-[#ECECEE] overflow-hidden">
              <ProjectVisual theme={project.visualTheme} variant="card" />
            </div>
            <div
              className="h-[260px] md:h-[300px] p-10 flex flex-col justify-between"
              style={{ backgroundColor: project.accentBg, color: project.accentFg }}
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] opacity-65">
                Primary Lockup · {project.year}
              </span>
              <div className="text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.03em] leading-none">
                {project.title}
              </div>
              <div className="flex items-center justify-between text-[12px] opacity-75">
                <span>{project.scope}</span>
                <span>AUVÉ Studio</span>
              </div>
            </div>
          </div>

          {/* 5 Circular Color Swatches (interactive click-to-copy) */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {project.palette.map((swatch) => (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => handleCopyHex(swatch.hex)}
                className="group flex flex-col items-center gap-2 focus:outline-none"
                title={`Copy ${swatch.hex}`}
              >
                <span
                  className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full border border-black/10 shadow-sm transition-transform duration-300 group-hover:scale-105 flex items-center justify-center"
                  style={{ backgroundColor: swatch.hex }}
                >
                  {copiedHex === swatch.hex && (
                    <span className="bg-black/75 text-white text-[10px] px-2 py-1 rounded-md inline-flex items-center gap-1">
                      <Check className="w-3 h-3" /> Copied
                    </span>
                  )}
                </span>
                <span className="text-[12px] font-medium text-[#111111]">{swatch.name}</span>
                <span className="text-[11px] font-mono text-[#666]">{swatch.hex}</span>
              </button>
            ))}
          </div>

          {/* Typography Block */}
          <div className="mt-14 pt-10 border-t border-black/10">
            <h3 className="font-serif italic text-[24px] font-medium text-center text-[#111111] mb-8">
              Typography
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-center md:text-left">
              <div className="md:col-span-5">
                <p className="text-[18px] font-medium text-[#111111]">
                  Font Name: <span className="font-semibold">{project.primaryFont.name}</span>
                </p>
                <p className="text-[14px] text-[#555] mt-2">{project.primaryFont.sampleNote}</p>
              </div>
              <div
                className={`md:col-span-7 md:text-right space-y-2 text-[20px] sm:text-[24px] text-[#111111] tracking-wide ${project.primaryFont.familyClass}`}
              >
                <p className="break-all sm:break-normal">abcdefghijklmnopqrstuvwxyz</p>
                <p className="tabular-nums">1234567890</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Applications Grid */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14">
        <Reveal>
          <h2 className="font-serif text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold text-center text-[#111111] mb-10">
            Applications
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {project.applications.map((app, idx) => {
              const isOddLast =
                project.applications.length % 2 === 1 && idx === project.applications.length - 1;
              return (
                <div
                  key={app.title}
                  className={`group rounded-xl overflow-hidden bg-[#ECECEE] border border-black/[0.05] ${
                    isOddLast ? 'md:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`${
                      isOddLast
                        ? 'h-[280px] sm:h-[360px] md:h-[420px]'
                        : 'h-[280px] sm:h-[320px]'
                    } overflow-hidden relative bg-[#ECECEE]`}
                  >
                    {app.image ? (
                      <img
                        src={app.image}
                        alt={`${project.title} — ${app.title}`}
                        referrerPolicy="no-referrer"
                        className={
                          app.imageClassName ||
                          'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]'
                        }
                      />
                    ) : (
                      <ProjectVisual theme={project.visualTheme} variant="app" appIndex={idx % 2} />
                    )}
                  </div>
                  <div className="bg-white px-5 py-4 border-t border-black/[0.05] text-center md:text-left">
                    <h4 className="text-[15px] font-semibold text-[#111111]">{app.title}</h4>
                    <p className="text-[13px] text-[#555] mt-0.5">{app.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {project.applications.length <= 4 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
              {[0, 1, 2, 3].map((idx) => {
                const app = project.applications[idx];
                if (app?.image) {
                  return (
                    <div
                      key={idx}
                      className="group relative aspect-square rounded-lg overflow-hidden bg-[#ECECEE] border border-black/[0.05]"
                    >
                      <img
                        src={app.image}
                        alt={`${project.title} — ${app.title}`}
                        referrerPolicy="no-referrer"
                        className={
                          app.imageClassName ||
                          'w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]'
                        }
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20 pointer-events-none" />
                      <div className="absolute inset-0 p-4 flex flex-col justify-between text-white pointer-events-none">
                        <span className="text-[10px] font-mono opacity-85">0{idx + 1}</span>
                        <span className="text-[12px] font-medium leading-snug">{app.title}</span>
                      </div>
                    </div>
                  );
                }
                return (
                  <div
                    key={idx}
                    className="aspect-square rounded-lg bg-[#ECECEE] border border-black/[0.05] p-4 flex flex-col justify-between"
                  >
                    <span className="text-[10px] font-mono text-[#666]">0{idx + 1}</span>
                    <span className="text-[12px] font-medium text-[#111111]">
                      {app?.title || 'Detail View'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </Reveal>
      </section>

      {/* Closing Quote + Next Project */}
      <section className="max-w-[820px] mx-auto px-5 py-12 text-center">
        <Reveal className="space-y-5">
          <p className="font-serif italic text-[clamp(1.5rem,2.6vw,2rem)] text-[#111111]">
            {project.closingQuote}
          </p>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            className="inline-flex items-center gap-2 text-[15px] font-medium text-[#111111] underline underline-offset-4 hover:text-[#d81159] transition-colors"
          >
            Next Project: {nextProject.title}
            <ArrowRight className="w-4 h-4" />
          </button>
        </Reveal>
      </section>

      <CTASection
        variant="band"
        title="Building something similar?"
        subtitle=""
        buttonLabel="Start a Project"
        onAction={() => onOpenInquiry(project.scope)}
      />
    </div>
  );
};
