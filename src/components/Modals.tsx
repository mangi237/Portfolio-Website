import React, { useEffect, useState } from 'react';
import { useStudio } from '../context/StudioContext';
import { MarkdownRenderer } from './MarkdownRenderer';
import { ResilientImage } from './ResilientImage';

export function Modals() {
  const {
    selectedArticle,
    setSelectedArticle,
    selectedPress,
    setSelectedPress,
    cvModalOpen,
    setCvModalOpen,
    contactModalOpen,
    setContactModalOpen,
    bookmarkedIds,
    toggleBookmark,
    showToast,
    toastMessage,
  } = useStudio();

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArticle(null);
        setSelectedPress(null);
        setCvModalOpen(false);
        setContactModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSelectedArticle, setSelectedPress, setCvModalOpen, setContactModalOpen]);

  const handleDownloadDossier = () => {
    const text = `MANGI LERINE LASLIE JR. — FOUNDER & ENGINEERING DOSSIER
Location: Douala, Cameroon | Email: mangilerinelasliejr@gmail.com | Tel: +237 672 638 094
GitHub: https://github.com/mangi237 | Twitter/X: @mangilerine

ROLE & PROFILE
- Youth Founder @ nanoLabs (Healthcare & LIMS Diagnostic Hub)
- QA & Frontend Engineer | Next.js 14, TypeScript, Flutter, React Native, Node.js, Supabase
- Athlete #2 Right Back & Winger (32.4 - 34.8 km/h peak sprint pace)

SHIPPED PRODUCTS
1. nanoLabs Healthcare & LIMS Diagnostic Hub (https://nano-labs.vercel.app)
2. Eneza AdTech Network (10,000+ Android Downloads, Flutter + Firebase + MTN MoMo)
3. Bamzu & Yebo Ecosystem (Multi-tenant Commerce & School Tuition Ledger)
4. Bookaam & FindAm Rentals (Intercity Bus Matrix & Student Housing)
5. OmeVision QA Architecture (Cypress, Jest, Postman CLI, CI/CD)

HONORS & DISTINCTIONS
- 1st Place Champion — SMCon 2026 Startup Pitch Contest (nanoLabs)
- 3rd Place Podium — SMCon 2026 Hackathon (ByteCraft)
- Minister's Scholarship 2024 — GCE Ordinary Level Excellence (Grade A Computer Science)
- Co-Founder — Aunty Bea Learning (50+ Adult Learners Trained)
- Keynote Speaker — CITS 2026 UNDP Hackathon Stage
`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Mangi_Lerine_Laslie_Jr_Dossier.txt';
    a.click();
    URL.revokeObjectURL(url);
    showToast('CV Dossier downloaded!');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;
    setContactSent(true);
    showToast('Message dispatched to Douala HQ!');
    window.setTimeout(() => {
      setContactSent(false);
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      setContactModalOpen(false);
    }, 1500);
  };

  return (
    <>
      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-[80] bg-inverse-surface/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedArticle.imageUrl && (
              <div className="relative h-64 sm:h-72 w-full bg-surface-container overflow-hidden">
                <ResilientImage
                  src={selectedArticle.imageUrl}
                  alt={selectedArticle.imageAlt}
                  className="w-full h-full object-cover object-top"
                  fallbackLabel={selectedArticle.categoryLabel}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/80 via-transparent to-transparent" />
                <button
                  type="button"
                  aria-label="Close dispatch"
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface-container-lowest/90 text-on-surface flex items-center justify-center shadow-md hover:bg-primary-container hover:text-on-primary transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
                <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2 text-inverse-on-surface">
                  <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary font-label-caps text-label-caps uppercase">
                    {selectedArticle.categoryLabel}
                  </span>
                  <span className="font-label-caps text-label-caps uppercase tracking-wider">
                    {selectedArticle.date} · {selectedArticle.readTime}
                  </span>
                </div>
              </div>
            )}
            <div className="p-space-lg space-y-4">
              {!selectedArticle.imageUrl && (
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-caps text-label-caps uppercase">
                    {selectedArticle.categoryLabel}
                  </span>
                  <button
                    type="button"
                    aria-label="Close dispatch"
                    onClick={() => setSelectedArticle(null)}
                    className="w-9 h-9 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-primary-container hover:text-on-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">close</span>
                  </button>
                </div>
              )}

              <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight">
                {selectedArticle.title}
              </h2>

              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-surface-container-high">
                <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="w-7 h-7 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold text-xs">
                    M
                  </span>
                  <span className="font-semibold text-on-surface">Mangi Lerine Laslie Jr.</span>
                  <span>·</span>
                  <span>Douala, Cameroon</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      toggleBookmark(selectedArticle.id);
                      const wasSaved = bookmarkedIds.includes(selectedArticle.id);
                      showToast(wasSaved ? 'Removed from bookmarks' : 'Dispatch bookmarked!');
                    }}
                    className={`px-3 py-1.5 rounded-full font-label-md text-label-md flex items-center gap-1.5 transition-colors cursor-pointer ${
                      bookmarkedIds.includes(selectedArticle.id)
                        ? 'bg-primary-container text-on-primary'
                        : 'bg-surface-container text-on-surface hover:bg-primary-fixed'
                    }`}
                  >
                    <span className="material-symbols-outlined text-base">
                      {bookmarkedIds.includes(selectedArticle.id) ? 'bookmark' : 'bookmark_border'}
                    </span>
                    <span>{bookmarkedIds.includes(selectedArticle.id) ? 'Saved' : 'Save'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(
                        `${selectedArticle.title} — ${window.location.href}`
                      );
                      showToast('Dispatch link copied to clipboard!');
                    }}
                    className="px-3 py-1.5 rounded-full bg-surface-container text-on-surface hover:bg-secondary-fixed hover:text-on-secondary-fixed font-label-md text-label-md flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">share</span>
                    <span>Share</span>
                  </button>
                </div>
              </div>

              <MarkdownRenderer content={selectedArticle.content} />
            </div>
          </div>
        </div>
      )}

      {/* Press Feature Modal */}
      {selectedPress && (
        <div
          className="fixed inset-0 z-[80] bg-inverse-surface/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPress(null)}
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-2xl w-full p-space-lg shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span
                className={`font-label-caps text-label-caps uppercase font-bold tracking-wider ${
                  selectedPress.accent === 'primary' ? 'text-primary' : 'text-secondary'
                }`}
              >
                {selectedPress.outlet}
              </span>
              <button
                type="button"
                aria-label="Close editorial"
                onClick={() => setSelectedPress(null)}
                className="w-9 h-9 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-primary-container hover:text-on-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
              {selectedPress.headline}
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {selectedPress.metaLeft}
            </p>
            <div className="bg-surface-container-low rounded-xl p-space-md whitespace-pre-line font-body-md text-body-md text-on-surface leading-relaxed">
              {selectedPress.fullText}
            </div>
          </div>
        </div>
      )}

      {/* CV Dossier Modal */}
      {cvModalOpen && (
        <div
          className="fixed inset-0 z-[80] bg-inverse-surface/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setCvModalOpen(false)}
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-space-lg shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-surface-container-high">
              <div>
                <span className="font-label-caps text-label-caps uppercase text-primary-container font-bold tracking-wider">
                  Verified Founder &amp; Engineering Dossier
                </span>
                <h2 className="font-headline-md text-headline-md text-on-surface mt-1">
                  Mangi Lerine Laslie Jr.
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Douala, Cameroon · +237 672 638 094 · mangilerinelasliejr@gmail.com
                </p>
              </div>
              <button
                type="button"
                aria-label="Close dossier"
                onClick={() => setCvModalOpen(false)}
                className="w-9 h-9 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-primary-container hover:text-on-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-surface-container-low p-4 rounded-xl">
                <p className="font-label-caps text-label-caps uppercase text-outline">Ventures</p>
                <p className="font-label-lg text-on-surface mt-1">
                  Founder @ nanoLabs, Eneza, Bamzu, Bookaam, OmeVision QA
                </p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl">
                <p className="font-label-caps text-label-caps uppercase text-outline">Honors</p>
                <p className="font-label-lg text-on-surface mt-1">
                  SMCon 2026 1st Place Pitch · 3rd Place Hackathon · Minister&apos;s Scholar
                </p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl">
                <p className="font-label-caps text-label-caps uppercase text-outline">Core Stack</p>
                <p className="font-body-sm text-on-surface mt-1">
                  TypeScript, Next.js 14, React Native, Flutter, Node.js, Supabase PG, Cypress
                </p>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl">
                <p className="font-label-caps text-label-caps uppercase text-outline">Athletics</p>
                <p className="font-body-sm text-on-surface mt-1">
                  #2 Right Back &amp; Winger · 34.8 km/h peak pace · Douala Pitch Turf
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <a
                href="mailto:mangilerinelasliejr@gmail.com?subject=Dossier%20Inquiry%20-%20Mangi%20Jr."
                className="px-4 py-2 rounded-full bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors"
              >
                Email Directly
              </a>
              <button
                type="button"
                onClick={handleDownloadDossier}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-md text-label-md shadow-[0_3px_0_#b02f00] hover:bg-primary transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">download</span>
                <span>Download Dossier (.txt)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact / Message Modal */}
      {contactModalOpen && (
        <div
          className="fixed inset-0 z-[80] bg-inverse-surface/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setContactModalOpen(false)}
        >
          <div
            className="bg-surface-container-lowest rounded-2xl max-w-lg w-full p-space-lg shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-label-caps text-label-caps uppercase text-primary-container font-bold">
                  Direct Channel · Douala HQ
                </span>
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Send a Message ⚡
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close contact dialog"
                onClick={() => setContactModalOpen(false)}
                className="w-9 h-9 rounded-full bg-surface-container text-on-surface flex items-center justify-center hover:bg-primary-container hover:text-on-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            {contactSent ? (
              <div className="bg-secondary-container text-on-secondary-container p-space-md rounded-xl flex items-center gap-3 font-label-md">
                <span className="material-symbols-outlined">check_circle</span>
                <span>Message received! Mangi Jr. will respond shortly.</span>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div>
                  <label className="font-label-caps text-label-caps uppercase text-on-surface-variant block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Dr. Nguema / Tech Lead"
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
                  />
                </div>
                <div>
                  <label className="font-label-caps text-label-caps uppercase text-on-surface-variant block mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="you@organization.org"
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
                  />
                </div>
                <div>
                  <label className="font-label-caps text-label-caps uppercase text-on-surface-variant block mb-1">
                    Brief or Opportunity
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Partnering on nanoLabs, frontend contract, keynote invite, or matchday scouting..."
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container resize-none"
                  />
                </div>
                <div className="flex items-center justify-between pt-2">
                  <a
                    href="mailto:mangilerinelasliejr@gmail.com"
                    className="font-label-md text-label-md text-on-surface-variant hover:text-primary underline"
                  >
                    Open mail client instead
                  </a>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-md text-label-md shadow-[0_3px_0_#b02f00] hover:bg-primary transition-all cursor-pointer"
                  >
                    Dispatch Message ⚡
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[90] bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 font-label-md text-label-md animate-bounce">
          <span className="material-symbols-outlined text-secondary-fixed text-lg">
            check_circle
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
