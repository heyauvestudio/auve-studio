import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, RefreshCw, Unlink, X } from 'lucide-react';
import { BLOG_POSTS } from '../data/studioData';
import type { BlogPost, RoutePage } from '../types';
import { BlogVisual } from '../components/StudioVisuals';
import { CTASection, Reveal } from '../components/SharedUI';

const MEDIUM_STORAGE_KEY = 'auve_medium_handle';

interface MediumArticle {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  url: string;
  thumbnail?: string;
}

function normalizeMediumHandle(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  const urlMatch = trimmed.match(/medium\.com\/@([^/?#]+)/i);
  if (urlMatch?.[1]) return urlMatch[1];
  return trimmed.replace(/^@/, '').replace(/[^a-zA-Z0-9._-]/g, '');
}

function stripHtml(html: string): string {
  return html
    .replace(/<figure[\s\S]*?<\/figure>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&rsquo;/gi, '’')
    .replace(/&lsquo;/gi, '‘')
    .replace(/&mdash;/gi, '—')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractFirstImage(html: string): string | undefined {
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match?.[1];
}

function formatArticleDate(raw: string): string {
  const d = new Date(raw.replace(' ', 'T'));
  if (Number.isNaN(d.getTime())) return raw;
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function estimateReadTime(html: string): string {
  const words = stripHtml(html).split(/\s+/).filter(Boolean).length;
  const mins = Math.max(2, Math.round(words / 200));
  return `${mins} min read`;
}

export const BlogsPage: React.FC<{
  onNavigate: (page: RoutePage) => void;
}> = ({ onNavigate }) => {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [handleInput, setHandleInput] = useState<string>(() => {
    try {
      return window.localStorage.getItem(MEDIUM_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [connectedHandle, setConnectedHandle] = useState<string>(() => {
    try {
      return window.localStorage.getItem(MEDIUM_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [mediumArticles, setMediumArticles] = useState<MediumArticle[]>([]);
  const [loadingFeed, setLoadingFeed] = useState(false);
  const [feedError, setFeedError] = useState('');

  const fetchMediumFeed = useCallback(async (rawHandle: string) => {
    const clean = normalizeMediumHandle(rawHandle);
    if (!clean) {
      setFeedError('Please enter a Medium username (e.g. @yourhandle) or profile URL.');
      return;
    }

    setLoadingFeed(true);
    setFeedError('');

    try {
      const rssUrl = encodeURIComponent(`https://medium.com/feed/@${clean}`);
      const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`);
      if (!res.ok) {
        throw new Error('Could not reach Medium right now.');
      }
      const data = await res.json();
      if (data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) {
        throw new Error(`No public Medium articles found for @${clean}.`);
      }

      const parsed: MediumArticle[] = data.items.map(
        (
          item: {
            guid?: string;
            link?: string;
            title?: string;
            description?: string;
            content?: string;
            thumbnail?: string;
            pubDate?: string;
            categories?: string[];
          },
          idx: number
        ) => {
          const bodyHtml = item.content || item.description || '';
          const plain = stripHtml(bodyHtml);
          const thumb =
            item.thumbnail && /^https?:\/\//i.test(item.thumbnail)
              ? item.thumbnail
              : extractFirstImage(bodyHtml);
          const primaryCategory =
            item.categories && item.categories.length > 0
              ? item.categories[0].replace(/-/g, ' ')
              : 'Medium Essay';

          return {
            id: item.guid || item.link || `medium-${idx}`,
            title: stripHtml(item.title || 'Untitled Article'),
            excerpt: plain.length > 165 ? `${plain.slice(0, 165).trim()}…` : plain,
            category: primaryCategory,
            date: formatArticleDate(item.pubDate || ''),
            readTime: estimateReadTime(bodyHtml),
            url: item.link || `https://medium.com/@${clean}`,
            thumbnail: thumb,
          };
        }
      );

      setMediumArticles(parsed);
      setConnectedHandle(clean);
      setHandleInput(`@${clean}`);
      try {
        window.localStorage.setItem(MEDIUM_STORAGE_KEY, clean);
      } catch {
        // ignore storage errors
      }
    } catch (err) {
      setFeedError(
        err instanceof Error
          ? err.message
          : 'Unable to sync Medium articles. Please check the username and try again.'
      );
      setMediumArticles([]);
    } finally {
      setLoadingFeed(false);
    }
  }, []);

  useEffect(() => {
    if (connectedHandle) {
      fetchMediumFeed(connectedHandle);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchMediumFeed(handleInput);
  };

  const handleDisconnect = () => {
    setConnectedHandle('');
    setHandleInput('');
    setMediumArticles([]);
    setFeedError('');
    try {
      window.localStorage.removeItem(MEDIUM_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const showingMedium = Boolean(connectedHandle && mediumArticles.length > 0);
  const patterns: BlogPost['visualPattern'][] = ['studio', 'pricing', 'business', 'taste', 'ai', 'auve'];

  return (
    <div className="w-full">
      {/* Centered Hero */}
      <section className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-14 md:pt-20 pb-12 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#d81159] mb-3"
        >
          Insights &amp; Essays
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="font-serif text-[clamp(2.35rem,4.4vw,3.65rem)] font-bold tracking-[-0.025em] leading-[1.12] text-[#111111] max-w-4xl mx-auto text-balance"
        >
          Insights on Branding, Design &amp; Creative Thinking
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-4 text-[16px] md:text-[18.5px] leading-[1.65] text-[#3B3B42] max-w-[640px] mx-auto"
        >
          Articles I’ve written on Medium about branding, design strategy, and the creative process.
        </motion.p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              document.getElementById('articles-grid')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3 text-[13.5px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-colors"
          >
            Read Here
          </button>
          {connectedHandle && (
            <a
              href={`https://medium.com/@${connectedHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 text-[13px] font-semibold text-[#111111] bg-white hover:bg-[#F5F5F7] border border-black/15 rounded-full transition-colors"
            >
              <span>@{connectedHandle} on Medium</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </section>

      {/* Medium Connection Strip — visible only to the owner in studio preview/dev, hidden once published */}
      {import.meta.env.DEV && (
        <section className="max-w-[920px] mx-auto px-5 md:px-10 pb-12">
          <Reveal>
            <div className="rounded-2xl bg-[#FAF8F5] border border-black/[0.06] p-5 sm:p-6">
              {showingMedium ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0">
                      <BookOpen className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#111111]">
                        Connected to Medium{' '}
                        <span className="text-[#d81159]">@{connectedHandle}</span>
                      </p>
                      <p className="text-[12px] text-[#66666E]">
                        Showing {mediumArticles.length} published article
                        {mediumArticles.length === 1 ? '' : 's'} synced live from your feed.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => fetchMediumFeed(connectedHandle)}
                      disabled={loadingFeed}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-black/15 text-[12px] font-semibold text-[#111111] hover:border-[#d81159] hover:text-[#d81159] transition-colors disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loadingFeed ? 'animate-spin' : ''}`} />
                      <span>Refresh</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDisconnect}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-black/15 text-[12px] font-semibold text-[#55555C] hover:border-black hover:text-[#111111] transition-colors"
                    >
                      <Unlink className="w-3.5 h-3.5" />
                      <span>Disconnect</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleConnectSubmit}
                  className="flex flex-col md:flex-row md:items-center gap-4"
                >
                  <div className="flex items-center gap-3 md:min-w-[230px]">
                    <div className="w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0">
                      <BookOpen className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold text-[#111111]">Connect Medium</p>
                      <p className="text-[11.5px] text-[#66666E]">
                        Sync your published stories live
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="text"
                      value={handleInput}
                      onChange={(e) => setHandleInput(e.target.value)}
                      placeholder="@yourusername or medium.com/@yourusername"
                      aria-label="Medium username or profile URL"
                      className="flex-1 bg-white border border-black/15 focus:border-[#d81159] rounded-full px-4 py-2.5 text-[13px] text-[#111111] placeholder:text-[#8E8E96] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={loadingFeed}
                      className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-[#d81159] text-white text-[13px] font-semibold transition-colors whitespace-nowrap disabled:opacity-60"
                    >
                      {loadingFeed ? 'Syncing…' : 'Connect'}
                    </button>
                  </div>
                </form>
              )}

              {feedError && (
                <p className="mt-3 text-[12.5px] font-medium text-[#d81159]" role="alert">
                  {feedError}
                </p>
              )}
            </div>
          </Reveal>
        </section>
      )}

      {/* Insights Card Grid styled after shared reference */}
      <section
        id="articles-grid"
        className="w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 pb-14"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {showingMedium
            ? mediumArticles.map((article, i) => (
                <Reveal key={article.id} delay={(i % 3) * 0.06} className="h-full">
                  <article className="group h-full flex flex-col justify-between bg-white rounded-[28px] p-3 border border-black/[0.06] shadow-[0_24px_60px_-24px_rgba(17,17,17,0.16)] hover:shadow-[0_28px_70px_-22px_rgba(17,17,17,0.22)] transition-all duration-300 hover:-translate-y-1">
                    <div>
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block relative aspect-[4/2.85] w-full rounded-[20px] overflow-hidden bg-[#ECECEE]"
                      >
                        <span className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-[#111111]/85 backdrop-blur-xs text-white text-[10.5px] font-semibold tracking-[0.02em]">
                          Medium
                        </span>
                        {article.thumbnail ? (
                          <img
                            src={article.thumbnail}
                            alt={article.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                        ) : (
                          <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.04]">
                            <BlogVisual pattern={patterns[i % patterns.length]} />
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5"
                        >
                          {mediumArticles.slice(0, 6).map((_, dotIdx) => (
                            <span
                              key={dotIdx}
                              className={`rounded-full transition-all ${
                                dotIdx === i % 6
                                  ? 'w-2 h-2 bg-white shadow-xs'
                                  : 'w-1.5 h-1.5 bg-white/45'
                              }`}
                            />
                          ))}
                        </div>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/30 to-transparent"
                        />
                      </a>

                      <div className="px-2.5 pt-4 pb-3 space-y-2 text-center md:text-left">
                        <div className="flex flex-col items-center md:flex-row md:items-start justify-between gap-2 md:gap-3">
                          <h2 className="font-serif text-[17.5px] sm:text-[18px] font-bold leading-[1.3] tracking-[-0.015em] text-[#111111] line-clamp-2">
                            {article.title}
                          </h2>
                          <span className="shrink-0 mt-0.5 px-2.5 py-1 rounded-full bg-[#F1F1F3] text-[#111111] text-[11px] font-semibold whitespace-nowrap">
                            {article.readTime.replace(' read', '')}
                          </span>
                        </div>

                        <div className="flex items-center justify-center md:justify-start gap-2 text-[11.5px] text-[#66666E]">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#d81159]" />
                          <span className="font-medium text-[#3F3F46] capitalize truncate max-w-[160px]">
                            {article.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{article.date}</span>
                        </div>

                        <p className="pt-1 text-[13px] leading-[1.6] text-[#787880] line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-1 pt-3 pb-1">
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 rounded-[16px] bg-[#111111] group-hover:bg-[#d81159] text-white text-[13.5px] font-semibold tracking-[0.01em] transition-colors duration-300 flex items-center justify-center gap-1.5"
                      >
                        <span>Read on Medium</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))
            : BLOG_POSTS.map((post, i) => (
                <Reveal key={post.id} delay={(i % 3) * 0.06} className="h-full">
                  <article
                    onClick={() => setActivePost(post)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setActivePost(post);
                    }}
                    className="group h-full flex flex-col justify-between bg-white rounded-[28px] p-3 border border-black/[0.06] shadow-[0_24px_60px_-24px_rgba(17,17,17,0.16)] hover:shadow-[0_28px_70px_-22px_rgba(17,17,17,0.22)] transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                  >
                    <div>
                      <div className="relative aspect-[4/2.85] w-full rounded-[20px] overflow-hidden bg-[#ECECEE]">
                        {post.mostRead && (
                          <span className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-[#d81159] text-white text-[10.5px] font-semibold tracking-[0.02em] shadow-sm">
                            Most Read
                          </span>
                        )}
                        <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.04]">
                          <BlogVisual pattern={post.visualPattern} />
                        </div>
                        <div
                          aria-hidden="true"
                          className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5"
                        >
                          {BLOG_POSTS.map((_, dotIdx) => (
                            <span
                              key={dotIdx}
                              className={`rounded-full transition-all ${
                                dotIdx === i
                                  ? 'w-2 h-2 bg-white shadow-xs'
                                  : 'w-1.5 h-1.5 bg-white/45'
                              }`}
                            />
                          ))}
                        </div>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/30 to-transparent"
                        />
                      </div>

                      <div className="px-2.5 pt-4 pb-3 space-y-2 text-center md:text-left">
                        <div className="flex flex-col items-center md:flex-row md:items-start justify-between gap-2 md:gap-3">
                          <h2 className="font-serif text-[17.5px] sm:text-[18px] font-bold leading-[1.3] tracking-[-0.015em] text-[#111111] line-clamp-2">
                            {post.title}
                          </h2>
                          <span className="shrink-0 mt-0.5 px-2.5 py-1 rounded-full bg-[#F1F1F3] text-[#111111] text-[11px] font-semibold whitespace-nowrap">
                            {post.readTime.replace(' read', '')}
                          </span>
                        </div>

                        <div className="flex items-center justify-center md:justify-start gap-2 text-[11.5px] text-[#66666E]">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#d81159]" />
                          <span className="font-medium text-[#3F3F46]">{post.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{post.date}</span>
                        </div>

                        <p className="pt-1 text-[13px] leading-[1.6] text-[#787880] line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-1 pt-3 pb-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActivePost(post);
                        }}
                        className="w-full py-3.5 rounded-[16px] bg-[#111111] group-hover:bg-[#d81159] text-white text-[13.5px] font-semibold tracking-[0.01em] transition-colors duration-300"
                      >
                        Read Article
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
        </div>
      </section>

      <CTASection
        variant="centered"
        title="Want thoughtful design for your brand?"
        subtitle=""
        buttonLabel="Explore Services"
        onAction={() => onNavigate('services')}
      />

      {/* Editorial Reader Modal (for built-in articles) */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
            onClick={() => setActivePost(null)}
          >
            <motion.article
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[680px] max-h-[88vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-black/10"
            >
              <div className="relative h-48 overflow-hidden">
                <BlogVisual pattern={activePost.visualPattern} />
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/95 text-[#111111] shadow-md flex items-center justify-center hover:bg-[#d81159] hover:text-white transition-colors"
                  aria-label="Close article"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-7 md:p-10 space-y-5">
                <div className="text-[12px] text-[#666]">
                  {activePost.category} · {activePost.date} · {activePost.readTime}
                </div>
                <h2 className="font-serif text-[clamp(1.5rem,3vw,2.1rem)] font-bold leading-[1.2] text-[#111111]">
                  {activePost.title}
                </h2>
                <p className="font-serif italic text-[20px] leading-[1.4] text-[#444]">
                  {activePost.subtitle}
                </p>
                <div className="h-[1px] bg-black/10 my-4" />
                <div className="space-y-4 text-[16px] leading-[1.75] text-[#222226]">
                  {activePost.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                <div className="mt-6 p-5 rounded-xl bg-[#F4F4F6] text-[#111111]">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#d81159]">
                    Key Takeaway
                  </span>
                  <p className="mt-1.5 text-[15px] font-medium">{activePost.keyTakeaway}</p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-black/10">
                  <span className="text-[13px] text-[#666]">Written by Rabia · AUVÉ</span>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePost(null);
                      onNavigate('services');
                    }}
                    className="px-6 py-2 text-[13px] font-semibold text-white bg-[#d81159] hover:bg-[#b80d4b] rounded-full transition-colors"
                  >
                    Explore Services
                  </button>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
