import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Reveal, TextReveal } from '../components/SharedUI';

export const AboutPage: React.FC<{
  onOpenInquiry: (preset?: string) => void;
}> = ({ onOpenInquiry }) => {
  const creativeDirections = [
    {
      num: '01',
      title: 'Client Collaborations',
      description:
        'Working with businesses, founders, and ideas to create distinctive visual identities and meaningful digital experiences.',
      detail:
        'From brand strategy and identity design to packaging, social media, websites, and UI/UX, each collaboration takes a different shape.',
    },
    {
      num: '02',
      title: 'AUVE Originals',
      description:
        'A growing collection of ideas, products, and creative experiments developed independently at AUVE.',
      detail:
        'From digital resources and design tools to original concepts and new creative ventures, this is where curiosity gets room to become something tangible.',
    },
  ];

  return (
    <div className="w-full bg-white text-[#111111]">
      {/* Page Header & Hero Banner */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-14 md:pt-20 pb-12 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#d81159] mb-3"
        >
          About AUVE
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="font-serif text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold leading-[1.09] tracking-[-0.025em] text-[#111111] mb-10 text-balance"
        >
          <TextReveal immediate delay={0.08}>A little more about AUVE.</TextReveal>
        </motion.h1>

        {/* Hero Banner showcasing the uploaded AUVÉ logo over rotated burgundy petal backdrop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="relative w-full min-h-[280px] md:min-h-[360px] rounded-[28px] bg-[#1C0811] overflow-hidden flex flex-col items-center justify-center p-8 md:p-14 shadow-[0_24px_60px_-20px_rgba(216,17,89,0.35)]"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size]">
            <img
              src="/assets/aistudio/image_d17b29ff.png"
              alt=""
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 w-[100cqh] h-[100cqw] scale-[1.03] max-w-none object-cover object-center select-none"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/40 via-[#3a0a1f]/25 to-black/30 pointer-events-none"
          />
          <motion.img
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            src="/assets/aistudio/Auve_Logo_white_532681ac.png"
            alt="AUVÉ by Rabia"
            className="relative z-10 w-full max-w-[340px] sm:max-w-[460px] md:max-w-[500px] h-auto object-contain drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]"
          />
        </motion.div>

        <p className="mt-9 text-[16px] md:text-[19px] leading-[1.65] text-[#3B3B42] max-w-[740px] mx-auto text-balance">
          An independent creative studio by Rabia, where thoughtful design, original ideas, and
          creative exploration come together.
        </p>
      </section>

      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 md:py-20 space-y-24 md:space-y-32">
        {/* 01 — Introduction */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
              <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
                01 — Introduction
              </p>
              <h2 className="font-serif text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] text-balance">
                It started with a love for making things.
              </h2>
              <div className="space-y-4 text-[15.5px] md:text-[16.5px] leading-[1.74] text-[#45454C]">
                <p>
                  AUVE began with a simple fascination: the way design can turn an idea into
                  something people can see, recognise, and connect with.
                </p>
                <p>
                  Founded by Rabia, AUVE started as a small independent creative practice and has
                  grown into a space for building distinctive brand identities, exploring digital
                  experiences, and creating original products.
                </p>
                <p>
                  Some ideas come from working with businesses and founders. Others come from
                  curiosity, experimentation, and things I simply want to bring into the world.
                </p>
                <p>
                  Whatever the starting point, the intention remains the same: to create things with
                  thought, purpose, and their own character.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden aspect-[4/3] rounded-[24px] bg-[#0B0C10] border border-black/[0.06] p-8 md:p-10 flex flex-col justify-between text-white">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size]">
                  <img
                    src="/assets/aistudio/image_2e2f426c.png"
                    alt=""
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 w-[100cqh] h-[100cqw] scale-[1.03] max-w-none object-cover object-center select-none"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/48 to-black/52 pointer-events-none"
                />
                <div className="relative z-10 flex justify-between text-[11.5px] font-mono text-white/80">
                  <span>01 / Origin</span>
                  <span>Independent Practice</span>
                </div>
                <div className="relative z-10 my-auto text-center">
                  <p className="font-serif italic text-[clamp(1.5rem,2.6vw,2.15rem)] leading-[1.3] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
                    “Turning quiet ideas into things people can see, recognise, and connect with.”
                  </p>
                </div>
                <div className="relative z-10 flex justify-center">
                  <span className="w-12 h-[2px] bg-[#ff6699]" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 02 — Approach */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 lg:order-2 space-y-5 text-center lg:text-left">
              <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
                02 — Approach
              </p>
              <h2 className="font-serif text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] text-balance">
                There’s always a story behind good design.
              </h2>
              <div className="space-y-4 text-[15.5px] md:text-[16.5px] leading-[1.74] text-[#45454C]">
                <p>
                  I believe the most interesting part of any project happens before the actual
                  designing begins.
                </p>
                <p>
                  It’s in the conversations, the questions, the research, and those little details
                  that help uncover what makes an idea different.
                </p>
                <p>
                  Whether I’m working on a client’s vision or developing something of my own, I like
                  to understand the purpose behind it before deciding how it should look, feel, and
                  function.
                </p>
                <p>
                  From there, I explore creative directions that bring everything together in a way
                  that feels natural, considered, and distinctly its own.
                </p>
                <p className="font-medium text-[#111111]">
                  Because no two ideas are alike, and their design shouldn’t be either.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 lg:order-1">
              <div className="relative overflow-hidden aspect-[4/3] rounded-[24px] bg-[#0B0A0C] text-white p-8 md:p-10 flex flex-col justify-between">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size]">
                  <img
                    src="/assets/aistudio/image_a3ba6e97.png"
                    alt=""
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 w-[100cqh] h-[100cqw] scale-[1.03] max-w-none object-cover object-center select-none"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/40 to-black/50 pointer-events-none"
                />
                <div className="relative z-10 flex justify-between text-[11.5px] font-mono text-white/75">
                  <span>02 / Philosophy</span>
                  <span className="text-[#ff6699]">●</span>
                </div>
                <div className="relative z-10 grid grid-cols-2 gap-4 my-auto">
                  {[
                    { label: 'Conversations', note: 'Listening deeply first' },
                    { label: 'Questions', note: 'Finding what stands apart' },
                    { label: 'Research', note: 'Mapping context & audience' },
                    { label: 'Details', note: 'Crafting lasting character' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/22 bg-black/45 backdrop-blur-md p-4 text-center lg:text-left"
                    >
                      <div className="text-[13.5px] font-semibold text-white">{item.label}</div>
                      <div className="text-[12px] text-white/75 mt-1">{item.note}</div>
                    </div>
                  ))}
                </div>
                <div className="relative z-10 text-[11px] uppercase tracking-[0.2em] text-white/75 text-center lg:text-left">
                  Natural · Considered · Distinctly Yours
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 03 — What takes shape at AUVE */}
        <Reveal>
          <div className="max-w-3xl mx-auto md:mx-0 mb-12 space-y-4 text-center md:text-left">
            <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
              03 — What takes shape at AUVE
            </p>
            <h2 className="font-serif text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111] text-balance">
              A space for different kinds of creation.
            </h2>
            <p className="text-[15.5px] md:text-[16.5px] leading-[1.72] text-[#45454C]">
              My work moves between creating for others and creating something of my own.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {creativeDirections.map((item, i) => {
              const cardBackdrop =
                i === 0
                  ? { src: '/assets/aistudio/image_d17b29ff.png', rotate: '-rotate-90' }
                  : { src: '/assets/aistudio/image_2e2f426c.png', rotate: 'rotate-90' };
              return (
                <Reveal key={item.num} delay={i * 0.08}>
                  <div className="group relative h-full rounded-2xl overflow-hidden bg-[#120A10] text-white border border-black/10 p-8 md:p-10 flex flex-col justify-between text-center md:text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_-16px_rgba(216,17,89,0.42)]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 overflow-hidden [container-type:size] pointer-events-none"
                    >
                      <img
                        src={cardBackdrop.src}
                        alt=""
                        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100cqh] h-[100cqw] max-w-none ${cardBackdrop.rotate} object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]`}
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-black/58 group-hover:bg-[#d81159]/80 transition-colors duration-300 pointer-events-none"
                    />
                    <div className="relative z-10 space-y-4">
                      <span className="font-serif text-[30px] font-bold text-[#ff70a0] group-hover:text-white transition-colors duration-300 leading-none tabular-nums block">
                        {item.num}
                      </span>
                      <h3 className="font-serif text-[23px] sm:text-[25px] font-bold leading-[1.25] text-white">
                        {item.title}
                      </h3>
                      <p className="text-[15.5px] leading-[1.7] text-white/90">
                        {item.description}
                      </p>
                      <p className="text-[14.5px] leading-[1.68] text-white/75 group-hover:text-white/90 transition-colors duration-300">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Reveal>

        {/* 04 — Meet the Designer */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[440px] xl:max-w-[480px] aspect-[4/4.8] rounded-[28px] bg-[#141416] text-white shadow-[0_28px_65px_-20px_rgba(17,17,17,0.28)] overflow-hidden group">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-04-27_at_10.42.37_PM_e270826e.jpeg"
                  alt="Rabia, Founder and Designer at AUVÉ Studio"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[50%_26%] scale-[1.04] transition-transform duration-700 group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25 pointer-events-none" />
                <div className="absolute top-6 inset-x-7 z-10 flex justify-between text-[11.5px] uppercase tracking-[0.22em] text-white/85">
                  <span>Founder</span>
                  <span>AUVE</span>
                </div>
                <div className="absolute bottom-6 inset-x-7 z-10">
                  <p className="font-serif text-[28px] font-bold leading-tight text-white">Rabia</p>
                  <p className="text-[11.5px] uppercase tracking-[0.22em] text-[#ff70a0] mt-1 font-semibold">
                    Founder &amp; Designer
                  </p>
                  <p className="text-[12px] text-white/75 mt-2 pt-2 border-t border-white/15">
                    Usually 15 ideas open at once.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#d81159] tabular-nums">
                04 — Meet the Designer
              </p>
              <h2 className="font-serif text-[clamp(2.05rem,3.4vw,2.9rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#111111]">
                Oh, and I’m Rabia.
              </h2>
              <div className="space-y-4 text-[15.5px] md:text-[16.5px] leading-[1.74] text-[#45454C] max-w-[660px] mx-auto lg:mx-0">
                <p>
                  The person behind AUVE, the designer behind the screens, and usually the one with
                  about fifteen ideas open at once.
                </p>
                <p>
                  I’m an independent designer with a love for branding, visual storytelling, and
                  understanding why things look and work the way they do.
                </p>
                <p>
                  I enjoy moving between different creative worlds — one day exploring a brand’s
                  visual identity, another day designing a digital experience, or getting lost in
                  the details of an idea I can’t stop thinking about.
                </p>
                <p>
                  AUVE is where I bring all of that curiosity together. It’s personal, constantly
                  evolving, and a place where I get to create beyond the boundaries of a typical
                  design brief.
                </p>
                <p className="pt-2 font-serif italic text-[17px] text-[#111111]">
                  A little more about me: I started AUVE because I couldn’t stop thinking about
                  brands. Turns out, I still can’t.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* 05 — Final CTA */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-6 pb-20 md:pb-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-[#180710] px-6 sm:px-12 py-14 md:py-18 text-center space-y-5">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size]">
              <img
                src="/assets/aistudio/image_d17b29ff.png"
                alt=""
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 w-[100cqh] h-[100cqw] scale-[1.03] max-w-none object-cover object-center select-none"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/48 to-black/52 pointer-events-none"
            />
            <div className="relative z-10 space-y-5">
              <p className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#ff70a0] tabular-nums">
                05 — Start a Conversation
              </p>
              <h2 className="font-serif text-[clamp(2.05rem,3.6vw,3.1rem)] font-bold leading-[1.14] tracking-[-0.02em] text-white max-w-2xl mx-auto text-balance">
                Have a little something in mind?
              </h2>
              <p className="text-[15.5px] md:text-[16.5px] leading-[1.7] text-white/85 max-w-2xl mx-auto pt-1">
                A new business, a creative collaboration, a product idea, or something you’ve been
                wanting to bring to life? Whether it’s a project, a partnership, or simply an
                interesting idea, I’d love to hear about it.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => onOpenInquiry()}
                  className="inline-flex items-center gap-2 px-8 py-3 text-[13.5px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-all hover:shadow-lg hover:shadow-[#d81159]/35 active:scale-[0.98] whitespace-nowrap"
                >
                  Let’s Talk
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
};
