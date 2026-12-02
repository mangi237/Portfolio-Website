import React, { useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { IMAGES, SOCIAL_LINKS } from '../data/initialData';
import { PageId } from '../types';
import { ResilientImage } from './ResilientImage';

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'portfolio', label: 'Portfolio & Journey' },
  { id: 'stories', label: 'Stories & Blog' },
  { id: 'trophies', label: 'Trophies & Honors' },
  { id: 'football', label: 'Football & Pitch Passion (#2 Right Back & Winger)' },
];

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const { activePage, navigate, setContactModalOpen } = useStudio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    setMobileMenuOpen(false);
    navigate(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(23,28,38,0.05)]">
        <div className="h-20 w-full max-w-[1280px] mx-auto px-gutter flex items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-sm shrink-0">
            <button
              type="button"
              onClick={() => handleNav('portfolio')}
              className="group flex items-center gap-space-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-primary-container rounded-lg"
            >
              <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight group-hover:text-primary transition-colors whitespace-nowrap">
                Mangi Jr.
              </span>
              <span className="font-headline-sm text-headline-sm text-primary">⚡</span>
              <span className="font-label-lg text-label-lg text-primary-container font-bold whitespace-nowrap">
                nanoLabs
              </span>
            </button>
            <div className="hidden xl:flex items-center gap-space-xs bg-surface-container-high px-space-sm py-space-xs rounded-full shadow-[0_2px_0_rgba(23,28,38,0.06)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span className="font-label-caps text-label-caps text-on-surface uppercase tracking-wider whitespace-nowrap">
                Daring &amp; Building in Douala 🚀
              </span>
            </div>
          </div>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-space-xs bg-surface-container-low p-1.5 rounded-full"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNav(item.id)}
                  className={`px-space-sm py-space-xs rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-surface-container-lowest text-primary shadow-[0_2px_0_#ff5722] font-semibold font-label-md text-label-md'
                      : 'font-label-md text-label-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-space-sm shrink-0">
            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-space-xs bg-primary-container text-on-primary font-label-md text-label-md px-space-md py-space-xs rounded-full shadow-[0_3px_0_#b02f00] active:translate-y-0.5 active:shadow-[0_1px_0_#b02f00] hover:bg-primary transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Let&apos;s Connect ⚡</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('portfolio')}
              title="Mangi Lerine Laslie Jr."
              className="p-0.5 rounded-full bg-surface-container-lowest shadow-[0_2px_8px_rgba(23,28,38,0.08)] ring-2 ring-primary-fixed cursor-pointer"
            >
              <ResilientImage
                src={IMAGES.portrait}
                alt="Mangi Jr. Profile"
                className="w-8 h-8 rounded-full object-cover object-top"
                fallbackLabel="MJ"
                fallbackIcon="person"
              />
            </button>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="lg:hidden w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-surface-container-lowest border-t border-surface-container-high px-gutter py-space-sm shadow-lg flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`text-left px-space-md py-2.5 rounded-xl font-label-md text-label-md transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-primary-container text-on-primary font-bold'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setContactModalOpen(true);
              }}
              className="text-left px-space-md py-2.5 rounded-xl bg-inverse-surface text-inverse-on-surface font-label-md text-label-md font-bold cursor-pointer"
            >
              Let&apos;s Connect ⚡
            </button>
          </div>
        )}
      </header>

      <main className="w-full pt-20 bg-surface flex-1">{children}</main>

      <footer className="w-full bg-surface-container-lowest shadow-[0_-1px_12px_rgba(23,28,38,0.03)] mt-space-xl">
        <div className="w-full max-w-[1280px] mx-auto px-gutter py-space-xl flex flex-col gap-space-lg">
          <div className="bg-inverse-surface text-inverse-on-surface rounded-xl p-space-lg relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md shadow-[0_8px_24px_-4px_rgba(23,28,38,0.12)]">
            <div className="flex items-center gap-space-sm">
              <span className="text-primary-fixed font-headline-md text-headline-md leading-none select-none">
                “
              </span>
              <p className="font-headline-sm text-headline-sm font-semibold tracking-tight text-inverse-on-surface">
                I dared to believe. Watch me take the boldest step.
              </p>
            </div>
            <span className="font-label-caps text-label-caps uppercase bg-primary-container text-on-primary px-space-sm py-space-xs rounded-full tracking-widest shrink-0">
              Douala 🇨🇲 ⚡ Worldwide
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-space-md pt-space-md">
            <div className="flex flex-col items-center md:items-start gap-1">
              <div className="flex items-center gap-space-xs">
                <span className="font-headline-sm text-headline-sm text-on-surface">
                  Mangi Lerine Laslie Jr.
                </span>
                <span className="font-label-caps text-label-caps bg-secondary text-on-secondary px-space-xs py-0.5 rounded-full">
                  Builder #2
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Founder @ nanoLabs • QA Engineer @ OMEVISION • Wing-Back on the Turf
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-space-xs">
              <a
                className="bg-surface-container px-space-sm py-space-xs rounded-full font-label-md text-label-md text-on-surface hover:bg-primary-container hover:text-on-primary transition-all duration-150 shadow-[0_2px_0_rgba(23,28,38,0.06)]"
                href={SOCIAL_LINKS.github}
                rel="noreferrer"
                target="_blank"
              >
                GitHub: mangi237
              </a>
              <a
                className="bg-surface-container px-space-sm py-space-xs rounded-full font-label-md text-label-md text-on-surface hover:bg-primary-container hover:text-on-primary transition-all duration-150 shadow-[0_2px_0_rgba(23,28,38,0.06)]"
                href={SOCIAL_LINKS.x}
                rel="noreferrer"
                target="_blank"
              >
                X: @mangilerine
              </a>
              <a
                className="bg-surface-container px-space-sm py-space-xs rounded-full font-label-md text-label-md text-on-surface hover:bg-primary-container hover:text-on-primary transition-all duration-150 shadow-[0_2px_0_rgba(23,28,38,0.06)]"
                href={SOCIAL_LINKS.instagram}
                rel="noreferrer"
                target="_blank"
              >
                Instagram: @mangilerinelasliejr
              </a>
              <a
                className="bg-surface-container px-space-sm py-space-xs rounded-full font-label-md text-label-md text-on-surface hover:bg-primary-container hover:text-on-primary transition-all duration-150 shadow-[0_2px_0_rgba(23,28,38,0.06)]"
                href={SOCIAL_LINKS.tiktok}
                rel="noreferrer"
                target="_blank"
              >
                TikTok: @khidmangi
              </a>
              <a
                className="bg-surface-container px-space-sm py-space-xs rounded-full font-label-md text-label-md text-on-surface hover:bg-primary-container hover:text-on-primary transition-all duration-150 shadow-[0_2px_0_rgba(23,28,38,0.06)]"
                href={SOCIAL_LINKS.linkedin}
                rel="noreferrer"
                target="_blank"
              >
                LinkedIn: Mangi Lerine Laslie Jr
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-on-surface-variant font-body-sm text-body-sm pt-space-sm border-t border-surface-container">
            <p>© 2026 Mangi Lerine Laslie Jr. nanoLabs Douala. All Rights Reserved.</p>
            <div className="flex items-center gap-4">
              <p className="font-label-caps text-label-caps uppercase tracking-wider text-outline">
                Crafted with Relentless Kinetic Speed
              </p>
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-label-caps text-outline hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                title="Open Studio Admin"
              >
                <span className="material-symbols-outlined text-[14px]">lock</span>
                <span>Studio</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
