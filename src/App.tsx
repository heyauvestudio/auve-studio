import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { CASE_STUDIES } from './data/studioData';
import type { RoutePage } from './types';
import { BackBar, Footer, Header, PageTransitionLoader, ScrollProgressBar } from './components/SharedUI';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ServicesPage } from './pages/ServicesPage';
import { BlogsPage } from './pages/BlogsPage';
import { ShopPage } from './pages/ShopPage';
import { ContactPage } from './pages/ContactPage';

interface HistoryEntry {
  page: RoutePage;
  projectId?: string;
  preset?: string;
  label: string;
}

const PAGE_LABELS: Record<RoutePage, string> = {
  home: 'Home',
  about: 'About AUVE',
  portfolio: 'Portfolio',
  'case-study': 'Case Study',
  services: 'Services',
  blogs: 'Blogs',
  shop: 'Shop',
  contact: 'Get in Touch',
};

// Pages switch via in-app state while the URL stays "/", so each view is
// reported to Vercel Analytics under a virtual path instead.
function getAnalyticsRoute(page: RoutePage, projectId: string): { route: string; path: string } {
  if (page === 'home') return { route: '/', path: '/' };
  if (page === 'case-study') {
    return { route: '/case-study/[id]', path: `/case-study/${encodeURIComponent(projectId)}` };
  }
  return { route: `/${page}`, path: `/${page}` };
}

function getFallbackEntry(currentPage: RoutePage): HistoryEntry {
  if (currentPage === 'case-study') {
    return { page: 'portfolio', label: PAGE_LABELS.portfolio };
  }
  return { page: 'home', label: PAGE_LABELS.home };
}

function getEntryLabel(targetPage: RoutePage, projectId?: string, overrideLabel?: string): string {
  if (overrideLabel) return overrideLabel;
  if (targetPage === 'case-study' && projectId) {
    const project = CASE_STUDIES.find((c) => c.id === projectId);
    if (project) return project.title;
  }
  return PAGE_LABELS[targetPage];
}

export default function App() {
  const [page, setPage] = useState<RoutePage>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(CASE_STUDIES[0].id);
  const [presetService, setPresetService] = useState<string | undefined>(undefined);
  const [historyStack, setHistoryStack] = useState<HistoryEntry[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [loaderLabel, setLoaderLabel] = useState('AUVÉ Studio');
  const [showStickyHeader, setShowStickyHeader] = useState(false);
  const swapTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);
  const currentRef = useRef<HistoryEntry>({
    page: 'home',
    projectId: CASE_STUDIES[0].id,
    preset: undefined,
    label: PAGE_LABELS.home,
  });
  const historyRef = useRef<HistoryEntry[]>([]);

  useEffect(() => {
    if (page !== 'home') {
      setShowStickyHeader(true);
      return;
    }
    const handleScroll = () => {
      setShowStickyHeader(window.scrollY > 480);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [page]);

  const clearTimers = useCallback(() => {
    if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
    if (doneTimerRef.current) window.clearTimeout(doneTimerRef.current);
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const navigateWithLoader = useCallback(
    (
      nextPage: RoutePage,
      opts?: { projectId?: string; preset?: string; label?: string; isBack?: boolean; fromPopState?: boolean }
    ) => {
      const current = currentRef.current;
      const nextProjectId = opts?.projectId ?? current.projectId;

      if (
        !opts?.isBack &&
        nextPage === current.page &&
        (!opts?.projectId || opts.projectId === current.projectId) &&
        !opts?.preset
      ) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const nextLabel = getEntryLabel(nextPage, nextProjectId, opts?.label);

      if (!opts?.isBack) {
        const updatedStack = [...historyRef.current, current];
        historyRef.current = updatedStack;
        setHistoryStack(updatedStack);
        if (!opts?.fromPopState) {
          try {
            window.history.pushState({ auveDepth: updatedStack.length }, '');
          } catch {
            // Ignore history restrictions in sandboxed environments
          }
        }
      }

      const nextEntry: HistoryEntry = {
        page: nextPage,
        projectId: nextPage === 'case-study' ? nextProjectId : current.projectId,
        preset: nextPage === 'contact' ? opts?.preset : undefined,
        label: nextLabel,
      };
      currentRef.current = nextEntry;

      clearTimers();
      setLoaderLabel(nextPage === 'home' ? 'AUVÉ Studio' : nextLabel);
      setIsTransitioning(true);

      swapTimerRef.current = window.setTimeout(() => {
        if (nextEntry.projectId) setSelectedProjectId(nextEntry.projectId);
        if (nextPage === 'contact') setPresetService(opts?.preset);
        setPage(nextPage);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }, 240);

      doneTimerRef.current = window.setTimeout(() => {
        setIsTransitioning(false);
      }, 540);
    },
    [clearTimers]
  );

  const handleGoBack = useCallback(
    (fromPopState = false) => {
      const stack = historyRef.current;
      let target: HistoryEntry;

      if (stack.length > 0) {
        const updated = stack.slice(0, -1);
        target = stack[stack.length - 1];
        historyRef.current = updated;
        setHistoryStack(updated);
      } else if (currentRef.current.page !== 'home') {
        target = getFallbackEntry(currentRef.current.page);
      } else {
        return;
      }

      navigateWithLoader(target.page, {
        projectId: target.projectId,
        preset: target.preset,
        label: target.label,
        isBack: true,
        fromPopState,
      });

      if (!fromPopState && stack.length > 0) {
        try {
          if (window.history.state && typeof window.history.state.auveDepth === 'number') {
            window.history.replaceState({ auveDepth: historyRef.current.length }, '');
          }
        } catch {
          // Ignore history restrictions in sandboxed environments
        }
      }
    },
    [navigateWithLoader]
  );

  useEffect(() => {
    const onPopState = () => {
      if (historyRef.current.length > 0) {
        handleGoBack(true);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [handleGoBack]);

  const handleNavigate = useCallback(
    (nextPage: RoutePage) => {
      navigateWithLoader(nextPage);
    },
    [navigateWithLoader]
  );

  const handleSelectProject = useCallback(
    (id: string) => {
      const target = CASE_STUDIES.find((c) => c.id === id);
      navigateWithLoader('case-study', {
        projectId: id,
        label: target?.title || 'Case Study',
      });
    },
    [navigateWithLoader]
  );

  const handleOpenInquiry = useCallback(
    (preset?: string) => {
      navigateWithLoader('contact', {
        preset,
        label: 'Get in Touch',
      });
    },
    [navigateWithLoader]
  );

  const activeProject =
    CASE_STUDIES.find((p) => p.id === selectedProjectId) || CASE_STUDIES[0];

  const analyticsRoute = getAnalyticsRoute(page, activeProject.id);

  const previousEntry: HistoryEntry | null =
    historyStack.length > 0
      ? historyStack[historyStack.length - 1]
      : page !== 'home'
        ? getFallbackEntry(page)
        : null;

  const renderPage = () => {
    switch (page) {
      case 'home':
        return (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProject={handleSelectProject}
            onOpenInquiry={handleOpenInquiry}
          />
        );
      case 'about':
        return <AboutPage onOpenInquiry={handleOpenInquiry} />;
      case 'portfolio':
        return (
          <PortfolioPage
            onSelectProject={handleSelectProject}
            onOpenInquiry={handleOpenInquiry}
          />
        );
      case 'case-study':
        return (
          <CaseStudyPage
            project={activeProject}
            onSelectProject={handleSelectProject}
            onOpenInquiry={handleOpenInquiry}
          />
        );
      case 'services':
        return (
          <ServicesPage
            onOpenInquiry={handleOpenInquiry}
          />
        );
      case 'blogs':
        return <BlogsPage onNavigate={handleNavigate} />;
      case 'shop':
        return (
          <ShopPage
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
          />
        );
      case 'contact':
        return (
          <ContactPage
            presetService={presetService}
            onNavigate={handleNavigate}
          />
        );
      default:
        return (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProject={handleSelectProject}
            onOpenInquiry={handleOpenInquiry}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#111111]">
        <ScrollProgressBar />

        {page === 'home' ? (
          <motion.div
            initial={false}
            animate={{
              y: showStickyHeader ? 0 : '-100%',
              opacity: showStickyHeader ? 1 : 0,
            }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 inset-x-0 z-40 ${showStickyHeader ? 'pointer-events-auto' : 'pointer-events-none'}`}
          >
            <Header
              currentPage={page}
              onNavigate={handleNavigate}
              onOpenInquiry={handleOpenInquiry}
            />
          </motion.div>
        ) : (
          <Header
            currentPage={page}
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
          />
        )}

        <main className="flex-1 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${page}-${page === 'case-study' ? activeProject.id : ''}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              {previousEntry && (
                <BackBar
                  label={previousEntry.label}
                  onBack={() => handleGoBack(false)}
                />
              )}
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenInquiry={() => handleOpenInquiry()}
          onExploreProducts={() => {
            if (currentRef.current.page === 'home') {
              const el = document.getElementById('auve-shop');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              navigateWithLoader('home');
              window.setTimeout(() => {
                const el = document.getElementById('auve-shop');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 620);
            }
          }}
        />

        <PageTransitionLoader loading={isTransitioning} label={loaderLabel} />
        <Analytics {...analyticsRoute} />
      </div>
    </MotionConfig>
  );
}
