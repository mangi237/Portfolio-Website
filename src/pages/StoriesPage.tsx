import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useStudio } from '../context/StudioContext';
import { StoryCategory } from '../types';

export function StoriesPage() {
  const {
    articles,
    setSelectedArticle,
    bookmarkedIds,
    toggleBookmark,
    newsletterEmail,
    subscribeNewsletter,
    showToast,
  } = useStudio();

  const [categoryFilter, setCategoryFilter] = useState<StoryCategory>('all');
  const [emailInput, setEmailInput] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const featuredArticle = articles.find((a) => a.featured) || articles[0];
  const gridArticles = articles.filter((a) => a.id !== featuredArticle?.id);
  const filteredGridArticles =
    categoryFilter === 'all'
      ? gridArticles
      : gridArticles.filter((a) => a.category === categoryFilter);

  const filterMatchesFeatured =
    categoryFilter === 'all' || featuredArticle?.category === categoryFilter;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      subscribeNewsletter(emailInput.trim());
      setSubmitting(false);
    }, 350);
  };

  return (
    <div className="flex flex-col w-full">
      <div className="relative w-full max-w-[1280px] mx-auto px-gutter py-space-lg">
        <div className="absolute -top-12 right-12 w-96 h-96 bg-primary-container/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
        <div className="absolute top-48 left-0 w-80 h-80 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

        {/* Editorial Header & Actions */}
        <header className="flex flex-col gap-space-md pt-space-xs pb-space-lg">
          <div className="flex flex-wrap items-center justify-between gap-space-sm">
            <div className="inline-flex items-center gap-space-xs bg-surface-container-high text-on-surface px-space-sm py-1.5 rounded-full shadow-sm">
              <span className="text-primary font-bold text-label-caps">📰</span>
              <span className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface">
                DISPATCHES, ESSAYS &amp; FOUNDER LOGS
              </span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span className="font-label-caps text-label-caps text-secondary font-semibold">
                Douala Edition
              </span>
            </div>
          </div>

          <div className="max-w-4xl flex flex-col gap-space-xs">
            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight leading-none text-balance">
              Stories from the{' '}
              <span className="text-primary-container underline decoration-secondary decoration-4 underline-offset-8">
                Tech Frontlines
              </span>{' '}
              &amp; the Pitch
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl pt-2">
              Thoughts on building healthcare tech in Douala, running the right wing, hackathon
              adrenaline, and lessons in youth entrepreneurship.
            </p>
          </div>

          {/* Playful Category Filter Pills & Metrics */}
          <div className="flex flex-wrap items-center justify-between gap-space-sm pt-space-sm">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all' as const, label: 'All Dispatches', badge: `(${articles.length})` },
                { id: 'healthtech' as const, label: 'nanoLabs & HealthTech', badge: '🩺' },
                { id: 'tactics' as const, label: 'Football & Flank Tactics', badge: '⚽ #2' },
                { id: 'dev' as const, label: 'Dev & QA Notes', badge: '💻' },
                { id: 'community' as const, label: 'Community & Aunty Bea', badge: '🌱' },
              ].map((tab) => {
                const active = categoryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategoryFilter(tab.id)}
                    className={`font-label-md text-label-md px-space-md py-2 rounded-full transition-all duration-150 cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-primary-container text-on-primary shadow-[0_2px_0_#b02f00]'
                        : 'bg-surface-container-lowest text-on-surface hover:text-primary hover:bg-surface-container-low shadow-sm'
                    }`}
                  >
                    {tab.label} <span className="ml-1 opacity-85 font-bold">{tab.badge}</span>
                  </button>
                );
              })}
            </div>

            <div className="hidden md:flex items-center gap-space-sm text-on-surface-variant font-label-caps text-label-caps tracking-wider uppercase">
              <span className="flex items-center gap-1 tabular-nums">
                <span className="w-2 h-2 rounded-full bg-secondary"></span> 4,820 Regular Readers
              </span>
              <span>•</span>
              <span className="text-primary-container font-bold">Updated Weekly</span>
            </div>
          </div>
        </header>

        {/* SECTION: Featured Lead Story (Hero Desktop Card) */}
        {featuredArticle && filterMatchesFeatured && (
          <section className="mt-space-md mb-space-xl">
            <article className="group bg-surface-container-lowest rounded-xl shadow-[0_8px_30px_rgba(23,28,38,0.06)] hover:shadow-[0_16px_40px_rgba(255,87,34,0.12)] transition-all duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div
                onClick={() => setSelectedArticle(featuredArticle)}
                className="lg:col-span-7 relative min-h-[380px] lg:min-h-[460px] overflow-hidden bg-surface-container-high cursor-pointer"
              >
                <ResilientImage
                  src={featuredArticle.imageUrl}
                  alt={featuredArticle.imageAlt}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  fallbackLabel={featuredArticle.categoryLabel}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent lg:hidden"></div>
                <div className="absolute top-space-md left-space-md flex flex-wrap gap-2">
                  <span className="bg-primary-container text-on-primary font-label-caps text-label-caps uppercase tracking-wider px-space-sm py-1.5 rounded-full shadow-md flex items-center gap-1">
                    {featuredArticle.badgeText || '🏆 Featured Dispatch'}
                  </span>
                  {featuredArticle.cornerTag && (
                    <span className="bg-surface-container-lowest/90 backdrop-blur-md text-on-surface font-label-caps text-label-caps uppercase tracking-wider px-space-sm py-1.5 rounded-full shadow-sm">
                      {featuredArticle.cornerTag}
                    </span>
                  )}
                </div>
                <div className="absolute bottom-space-md left-space-md right-space-md lg:hidden text-inverse-on-surface">
                  <p className="font-label-caps text-label-caps uppercase tracking-widest text-primary-fixed">
                    Featured Cover Story
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 p-space-lg flex flex-col justify-between gap-space-md bg-surface-container-lowest">
                <div className="flex flex-col gap-space-sm">
                  <div className="flex items-center gap-2">
                    <span className="px-space-xs py-0.5 rounded-md bg-secondary/15 text-secondary font-label-caps text-label-caps tracking-widest uppercase">
                      {featuredArticle.categoryLabel}
                    </span>
                    <span className="text-on-surface-variant font-label-caps text-label-caps">•</span>
                    <span className="text-on-surface-variant font-body-sm text-body-sm">
                      {featuredArticle.date}
                    </span>
                  </div>
                  <h2
                    onClick={() => setSelectedArticle(featuredArticle)}
                    className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors tracking-tight cursor-pointer"
                  >
                    {featuredArticle.title}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant line-clamp-4">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="flex items-center gap-1.5 text-on-surface font-label-md text-label-md">
                      <span className="w-6 h-6 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold text-xs">
                        M
                      </span>
                      <span>Mangi Lerine Laslie Jr.</span>
                    </div>
                    <span className="text-on-surface-variant">•</span>
                    <span className="text-on-surface-variant font-body-sm text-body-sm flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">schedule</span>{' '}
                      {featuredArticle.readTime}
                    </span>
                  </div>
                </div>

                <div className="pt-space-sm flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(featuredArticle)}
                    className="inline-flex items-center gap-space-xs text-primary-container font-label-lg text-label-lg group-hover:translate-x-1 transition-transform cursor-pointer"
                  >
                    <span>Read Full Dispatch</span>
                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        toggleBookmark(featuredArticle.id);
                        showToast(
                          bookmarkedIds.includes(featuredArticle.id)
                            ? 'Removed bookmark'
                            : 'Dispatch bookmarked!'
                        );
                      }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                        bookmarkedIds.includes(featuredArticle.id)
                          ? 'bg-primary-container text-on-primary'
                          : 'bg-surface-container hover:bg-primary-fixed hover:text-on-primary-fixed'
                      }`}
                      title="Bookmark story"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {bookmarkedIds.includes(featuredArticle.id) ? 'bookmark' : 'bookmark_border'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(window.location.href);
                        showToast('Story link copied!');
                      }}
                      className="w-10 h-10 rounded-full bg-surface-container hover:bg-primary-fixed hover:text-on-primary-fixed flex items-center justify-center transition-colors cursor-pointer"
                      title="Share story"
                    >
                      <span className="material-symbols-outlined text-[20px]">share</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </section>
        )}

        {/* SECTION: Visual Quotation Kinetic Ribbon */}
        <div className="w-full bg-inverse-surface text-inverse-on-surface rounded-xl p-space-md mb-space-xl shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-md">
            <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-md text-headline-md shrink-0 shadow-[0_2px_0_#b02f00]">
              ⚡
            </div>
            <div>
              <p className="font-headline-sm text-headline-sm text-inverse-on-surface tracking-tight">
                “Code runs on logic, football runs on instinct, and ventures run on pure grit.”
              </p>
              <p className="font-label-caps text-label-caps uppercase tracking-wider text-primary-fixed pt-1">
                Founder Fieldbook Entry #042 • Douala, Bonamoussadi
              </p>
            </div>
          </div>
          <div className="flex items-center gap-space-xs shrink-0">
            <span className="bg-surface-container-highest/20 text-inverse-on-surface px-space-sm py-1 rounded-full font-label-caps text-label-caps uppercase tracking-widest tabular-nums">
              32,450 Lines Shipped
            </span>
          </div>
        </div>

        {/* SECTION: Dispatches Grid (3 Columns) */}
        <section className="flex flex-col gap-space-lg mb-space-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-xs pb-2">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-widest text-primary-container font-bold">
                Latest Chronological Logs
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight">
                Deep Dives &amp; Field Observations
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-body-sm font-body-sm text-on-surface-variant tabular-nums">
                Displaying {filteredGridArticles.length + (filterMatchesFeatured ? 1 : 0)} active
                transmissions
              </span>
            </div>
          </div>

          {filteredGridArticles.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-xl p-space-xl text-center space-y-3">
              <p className="font-headline-sm text-on-surface">
                No extra dispatches in this category yet.
              </p>
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className="px-4 py-2 rounded-full bg-primary-container text-on-primary font-label-md cursor-pointer"
              >
                Show All Dispatches
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
              {filteredGridArticles.map((article) => (
                <article
                  key={article.id}
                  onClick={() => setSelectedArticle(article)}
                  className="group flex flex-col bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-[0_12px_28px_rgba(23,28,38,0.08)] transition-all duration-300 overflow-hidden cursor-pointer"
                >
                  <div className="relative w-full h-56 overflow-hidden bg-surface-container-high">
                    <ResilientImage
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      fallbackLabel={article.categoryLabel}
                    />
                    <div className="absolute top-space-sm left-space-sm">
                      <span className="bg-surface-container-lowest/90 backdrop-blur-md text-primary font-label-caps text-label-caps uppercase tracking-wider px-space-sm py-1 rounded-full shadow-sm font-bold">
                        {article.categoryLabel}
                      </span>
                    </div>
                    {article.cornerTag && (
                      <div className="absolute bottom-space-sm right-space-sm bg-inverse-surface/80 text-inverse-on-surface text-label-caps font-label-caps px-space-xs py-0.5 rounded backdrop-blur-sm">
                        {article.cornerTag}
                      </div>
                    )}
                  </div>

                  <div className="p-space-md flex flex-col flex-1 justify-between gap-space-md">
                    <div className="flex flex-col gap-space-xs">
                      <div className="flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
                        <span>{article.date}</span>
                        {article.badgeText && (
                          <span className="flex items-center gap-1 font-label-caps text-label-caps uppercase text-secondary font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>{' '}
                            {article.badgeText}
                          </span>
                        )}
                      </div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors tracking-tight leading-snug">
                        {article.title}
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-space-sm flex items-center justify-between">
                      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">timer</span>{' '}
                        {article.readTime}
                      </span>
                      <span className="font-label-md text-label-md text-primary-container group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                        Read Entry{' '}
                        <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* SECTION: Keynote Highlight & Enterprise Lessons */}
        <section className="bg-surface-container-low rounded-xl p-space-lg mb-space-xl relative overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
            <div className="lg:col-span-4 flex flex-col gap-space-xs">
              <span className="inline-flex items-center gap-1 text-primary-container font-label-caps text-label-caps uppercase tracking-widest font-bold">
                <span className="material-symbols-outlined text-[16px]">mic</span> Keynote Dispatch
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface tracking-tight">
                CITS 2026: What Teenage Founders Can Teach Established Enterprises
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant pt-1">
                Delivered in front of 300+ Cameroon IT Society executives. Why unencumbered
                first-principles thinking moves faster than bureaucratic safety nets.
              </p>
              <div className="pt-2 flex items-center gap-space-sm">
                <span className="bg-surface-container-lowest px-space-sm py-1 rounded-full font-label-caps text-label-caps text-on-surface">
                  Keynote Q&amp;A Included
                </span>
                <span className="text-on-surface-variant font-body-sm text-body-sm">8 min read</span>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-space-md">
              <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
                <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider">
                  Lesson #1
                </span>
                <p className="font-headline-sm text-headline-sm text-primary-container font-bold pt-2 pb-1">
                  Zero Overhead
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  When survival depends on code shipped today, feedback loops collapse from weeks into
                  hours.
                </p>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
                <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider">
                  Lesson #2
                </span>
                <p className="font-headline-sm text-headline-sm text-secondary font-bold pt-2 pb-1">
                  Local Realities
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Build for spotty bandwidth and intermittent power grids before assuming fiber
                  connections.
                </p>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
                <span className="font-label-caps text-label-caps uppercase text-on-surface-variant tracking-wider">
                  Lesson #3
                </span>
                <p className="font-headline-sm text-headline-sm text-tertiary-container font-bold pt-2 pb-1">
                  Fearless Audacity
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Youth is not inexperience; it is the freedom to ask why broken systems exist
                  unchanged.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: Interactive Newsletter / Join Mangi's Circle Box */}
        <section className="relative bg-surface-container-lowest rounded-xl shadow-[0_4px_24px_rgba(23,28,38,0.06)] p-space-lg lg:p-space-xl overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-8 translate-y-8">
            <svg className="text-primary-container" fill="none" height="340" viewBox="0 0 100 100" width="340">
              <circle cx="50" cy="50" r="45" stroke="currentColor" strokeDasharray="4 4" strokeWidth="2" />
              <path d="M50 15 L50 85 M15 50 L85 50" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="50" cy="50" fill="currentColor" opacity="0.4" r="15" />
            </svg>
          </div>

          <div className="max-w-2xl flex flex-col gap-space-md relative z-10">
            <div className="inline-flex items-center gap-space-xs bg-primary-fixed text-on-primary-fixed px-space-sm py-1 rounded-full self-start font-label-caps text-label-caps uppercase tracking-wider font-bold">
              <span>📬</span> Direct Inquiries &amp; Founder Logs
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
                Join Mangi&apos;s Circle
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Receive unreleased drafts, match tactics breakdown, tech teardowns from Douala, and
                updates on our next venture rounds. No spam, ever.
              </p>
            </div>

            {newsletterEmail ? (
              <div className="bg-secondary-container text-on-secondary-container px-space-md py-space-sm rounded-lg font-label-md text-label-md flex items-center gap-2">
                <span className="material-symbols-outlined">check_circle</span>
                <span>
                  Welcome to the circle ({newsletterEmail})! Check your inbox for the first founder
                  transmission from Douala. 🚀
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row items-stretch gap-space-xs pt-space-xs"
              >
                <div className="relative flex-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-[20px]">
                    mail
                  </span>
                  <input
                    className="w-full bg-surface-container-low text-on-surface font-body-md text-body-md pl-12 pr-4 py-3.5 rounded-2xl placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container transition-all"
                    placeholder="Enter your personal or work email..."
                    required
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                  />
                </div>
                <button
                  className="bg-primary-container text-on-primary font-label-lg text-label-lg px-space-lg py-3.5 rounded-2xl shadow-[0_3px_0_#b02f00] hover:bg-primary active:translate-y-0.5 active:shadow-[0_1px_0_#b02f00] transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer shrink-0 disabled:opacity-60"
                  disabled={submitting}
                  type="submit"
                >
                  <span>{submitting ? 'Joining...' : 'Subscribe'}</span>
                  <span className="material-symbols-outlined text-[18px]">send</span>
                </button>
              </form>
            )}

            <div className="flex flex-wrap items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm pt-space-xs">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  verified
                </span>{' '}
                Direct from Mangi Jr.
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">bolt</span>{' '}
                Bi-weekly release
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">lock</span>{' '}
                Unsubscribe anytime
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
