import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/studioData';
import { ProjectVisual } from '../components/StudioVisuals';
import { CTASection, MarqueeTicker, Reveal, TextReveal } from '../components/SharedUI';

export const PortfolioPage: React.FC<{
  onSelectProject: (id: string) => void;
  onOpenInquiry: (preset?: string) => void;
}> = ({ onSelectProject, onOpenInquiry }) => {
  const featuredStack = [
    'almost-valentine',
    'soleva',
    'aelia',
  ]
    .map((id) => CASE_STUDIES.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const secondaryGrid = [
    'nazakat-jewels',
    'vorea',
    'ambers-studio',
  ]
    .map((id) => CASE_STUDIES.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="w-full">
      {/* Hero Split matching wireframe 1 */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-10 md:pt-16 pb-12 md:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 text-center lg:text-left"
          >
            <h1 className="font-serif text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#111111] text-balance">
              <TextReveal immediate delay={0.05}>Not just projects.</TextReveal>
              <TextReveal immediate delay={0.14}>Carefully crafted</TextReveal>
              <TextReveal immediate delay={0.23}>
                <span className="text-[#d81159]">brand identities.</span>
              </TextReveal>
            </h1>
          </motion.div>

          {/* Animated layered collage echoing wireframe 1 right side */}
          <div className="lg:col-span-7 relative h-[340px] sm:h-[400px] lg:h-[440px] flex items-center justify-center">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-2 left-4 sm:left-10 w-[40%] h-[42%] rounded-xl overflow-hidden bg-[#ECECEE] border border-black/[0.06] shadow-sm"
            >
              <ProjectVisual theme="ambers" variant="compact" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-2 right-2 sm:right-6 w-[48%] h-[88%] rounded-xl overflow-hidden bg-[#141414] border border-black/[0.06] shadow-md"
            >
              <ProjectVisual theme="nazakat" variant="compact" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute bottom-4 left-6 sm:left-12 w-[38%] h-[46%] rounded-xl overflow-hidden bg-[#E5ECE6] border border-black/[0.06] shadow-sm"
            >
              <ProjectVisual theme="aelia" variant="compact" />
            </motion.div>
            {/* Floating accent pill slabs */}
            <motion.div
              animate={{ x: [0, 6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-[22%] left-[28%] w-36 h-12 rounded-lg bg-[#9E9EA3]/90 backdrop-blur-xs shadow-lg flex items-center justify-center text-white text-[11px] font-semibold tracking-wider uppercase"
            >
              Typography
            </motion.div>
            <motion.div
              animate={{ x: [0, -6, 0] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-[22%] left-0 sm:left-2 w-40 h-11 rounded-lg bg-[#9E9EA3]/90 backdrop-blur-xs shadow-lg flex items-center justify-center text-white text-[11px] font-semibold tracking-wider uppercase"
            >
              Color Systems
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-2 right-0 w-28 h-28 rounded-xl bg-[#d81159] shadow-xl flex flex-col justify-between p-4 text-white"
            >
              <span className="text-[10px] font-mono opacity-80">2026</span>
              <span className="text-[14px] font-bold leading-tight">9 Case Studies</span>
            </motion.div>
          </div>
        </div>
      </section>

      <MarqueeTicker />

      {/* 3 Large Stacked Featured Case Studies */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 md:py-20 space-y-12">
        {featuredStack.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 0.06}>
            <article
              onClick={() => onSelectProject(project.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onSelectProject(project.id);
              }}
              className="group relative rounded-[24px] overflow-hidden bg-[#ECECEE] border border-black/[0.06] cursor-pointer transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="absolute top-5 right-5 z-20 px-4 py-1.5 rounded-full bg-[#d81159] text-white text-[12px] font-semibold shadow-sm">
                {project.status}
              </span>
              <div className="h-[300px] sm:h-[420px] lg:h-[500px] w-full overflow-hidden">
                <ProjectVisual theme={project.visualTheme} />
              </div>
              <div className="bg-[#141416] text-white px-6 sm:px-9 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                <div>
                  <h2 className="font-serif text-[21px] sm:text-[23px] font-bold text-white mb-1">{project.title}</h2>
                  <p className="text-[15px] text-white/80 max-w-2xl">{project.cardCaption}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-white group-hover:text-[#ff6699] transition-colors whitespace-nowrap shrink-0">
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  View Case Study
                </span>
              </div>
            </article>
          </Reveal>
        ))}

        {/* Editorial Italic Pull Quote */}
        <Reveal className="py-12 md:py-16 text-center max-w-[780px] mx-auto">
          <blockquote className="font-serif italic text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.35] text-[#111111] text-balance">
            “Every brand you see here started as a blank canvas. The difference is in how deeply it
            was understood.”
          </blockquote>
        </Reveal>

        {/* 3-Column Case Study Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {secondaryGrid.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <article
                onClick={() => onSelectProject(project.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onSelectProject(project.id);
                }}
                className="group rounded-[24px] overflow-hidden bg-[#ECECEE] border border-black/[0.06] cursor-pointer transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-[260px] sm:h-[300px] w-full overflow-hidden">
                  <ProjectVisual theme={project.visualTheme} variant="compact" />
                </div>
                <div className="bg-[#141416] text-white p-7 space-y-4 text-center md:text-left">
                  <div>
                    <h3 className="font-serif text-[20px] font-bold mb-1.5">{project.title}</h3>
                    <p className="text-[14.5px] text-white/80 leading-[1.58]">
                      {project.cardCaption}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-white group-hover:text-[#ff6699] transition-colors">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    View Case Study
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection
        variant="centered"
        title="If your brand deserves more than just design."
        subtitle=""
        buttonLabel="Let’s build it"
        onAction={() => onOpenInquiry('Brand Identity Design')}
      />
    </div>
  );
};
