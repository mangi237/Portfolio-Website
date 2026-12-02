import React, { useRef, useState } from 'react';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { ResilientImage } from '../components/ResilientImage';
import { useStudio } from '../context/StudioContext';
import { IMAGES, SOCIAL_LINKS } from '../data/initialData';

const DEFAULT_TAGS = [
  { label: 'HealthTech', icon: '🧪' },
  { label: 'Football & Tactics', icon: '⚽' },
  { label: 'Dev Notes', icon: '💻' },
  { label: 'Community', icon: '🤝' },
];

const COVER_PRESETS = [
  { label: 'Midnight Lab', url: IMAGES.midnightDesk },
  { label: 'Keynote Stage', url: IMAGES.keynoteStage },
  { label: 'Pitch Action', url: IMAGES.pitchAction },
  { label: 'Trophies', url: IMAGES.crystalTrophies },
];

export function AdminStudioPage() {
  const {
    navigate,
    articles,
    publishArticle,
    saveDraft,
    draft,
    trophies,
    addTrophy,
    webLinks,
    addWebLink,
    pitchTelemetry,
    updatePitchTelemetry,
    status,
    toggleStatus,
    showToast,
  } = useStudio();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Composer state
  const [title, setTitle] = useState(draft.title);
  const [body, setBody] = useState(draft.body);
  const [selectedTags, setSelectedTags] = useState<string[]>(draft.tags);
  const [customTags, setCustomTags] = useState<Array<{ label: string; icon: string }>>([]);
  const [addingTag, setAddingTag] = useState(false);
  const [newTagInput, setNewTagInput] = useState('');
  const [coverUrl, setCoverUrl] = useState(draft.coverUrl || IMAGES.midnightDesk);
  const [previewOnly, setPreviewOnly] = useState(false);
  const [expandedComposer, setExpandedComposer] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Quick Panel states
  const [addingTrophy, setAddingTrophy] = useState(false);
  const [trophyTitle, setTrophyTitle] = useState('');
  const [trophySubtitle, setTrophySubtitle] = useState('');
  const [trophyBadge, setTrophyBadge] = useState('1st');

  const [addingLink, setAddingLink] = useState(false);
  const [linkName, setLinkName] = useState('');
  const [linkUrl, setLinkUrl] = useState('');

  const [editingPitch, setEditingPitch] = useState(false);
  const [appsInput, setAppsInput] = useState(String(pitchTelemetry.appearances));
  const [assistsInput, setAssistsInput] = useState(String(pitchTelemetry.assists));
  const [sheetsInput, setSheetsInput] = useState(String(pitchTelemetry.cleanSheets));
  const [sprintInput, setSprintInput] = useState(String(pitchTelemetry.topSprintKmh));

  const allTagOptions = [...DEFAULT_TAGS, ...customTags];

  const computedSlug =
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 32) || 'new-dispatch';

  const toggleTag = (tagLabel: string) => {
    setSelectedTags((prev) =>
      prev.includes(tagLabel) ? prev.filter((t) => t !== tagLabel) : [...prev, tagLabel]
    );
  };

  const handleAddCustomTag = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTagInput.trim();
    if (!trimmed) return;
    if (!allTagOptions.some((t) => t.label.toLowerCase() === trimmed.toLowerCase())) {
      setCustomTags((prev) => [...prev, { label: trimmed, icon: '✨' }]);
    }
    if (!selectedTags.includes(trimmed)) {
      setSelectedTags((prev) => [...prev, trimmed]);
    }
    setNewTagInput('');
    setAddingTag(false);
  };

  const insertMarkdown = (before: string, after: string, fallbackText: string) => {
    const el = textareaRef.current;
    if (!el) {
      setBody((prev) => `${prev}\n${before}${fallbackText}${after}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = body.slice(start, end) || fallbackText;
    const next = body.slice(0, start) + before + selected + after + body.slice(end);
    setBody(next);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  };

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCoverUrl(reader.result);
        showToast('Cover visual updated');
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePublish = () => {
    if (!title.trim() || !body.trim()) {
      showToast('Add a headline and content before publishing');
      return;
    }
    publishArticle({
      title,
      body,
      tags: selectedTags.length ? selectedTags : ['HealthTech'],
      coverUrl,
    });
    showToast('Article published live to Stories & Blog!');
    navigate('stories');
  };

  const handleAddTrophySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trophyTitle.trim()) return;
    addTrophy({
      title: trophyTitle.trim(),
      subtitle: trophySubtitle.trim() || 'nanoLabs Milestone • 2026',
      year: '2026',
      category: 'Innovation',
      badgeText: trophyBadge.trim() || '1st',
      badgeVariant: 'tertiary',
      verified: true,
    });
    setTrophyTitle('');
    setTrophySubtitle('');
    setAddingTrophy(false);
  };

  const handleAddLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkName.trim() || !linkUrl.trim()) return;
    const normalizedUrl = linkUrl.startsWith('http') ? linkUrl : `https://${linkUrl}`;
    addWebLink({
      name: linkName.trim(),
      url: normalizedUrl,
      icon: 'language',
      accentColor: 'primary',
      active: true,
    });
    setLinkName('');
    setLinkUrl('');
    setAddingLink(false);
  };

  const handleSavePitch = (e: React.FormEvent) => {
    e.preventDefault();
    updatePitchTelemetry({
      appearances: Number(appsInput) || pitchTelemetry.appearances,
      assists: Number(assistsInput) || pitchTelemetry.assists,
      cleanSheets: Number(sheetsInput) || pitchTelemetry.cleanSheets,
      topSprintKmh: Number(sprintInput) || pitchTelemetry.topSprintKmh,
    });
    setEditingPitch(false);
  };

  const sidebarContent = (
    <>
      <div className="flex flex-col gap-space-lg">
        <div className="px-space-sm flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('portfolio')}
            className="flex items-center gap-space-xs cursor-pointer"
          >
            <span className="font-headline-sm text-headline-sm text-on-surface">Mangi Jr.</span>
            <span className="font-headline-sm text-headline-sm text-primary">⚡</span>
          </button>
          <span className="font-label-caps text-label-caps bg-primary-container text-on-primary px-space-xs py-0.5 rounded-full">
            Studio OS
          </span>
        </div>

        <nav className="flex flex-col gap-1.5">
          <button
            type="button"
            aria-current="page"
            onClick={() => setMobileSidebarOpen(false)}
            className="flex items-center gap-space-sm px-space-sm py-space-xs rounded-xl transition-all bg-primary-container text-on-primary font-bold shadow-[0_2px_0_#b02f00] cursor-pointer text-left"
          >
            <span className="material-symbols-outlined">edit_note</span>
            <span>Admin &amp; Post Studio</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('portfolio')}
            className="flex items-center gap-space-sm px-space-sm py-space-xs rounded-xl font-label-md text-label-md text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all cursor-pointer text-left"
          >
            <span className="material-symbols-outlined">rocket_launch</span>
            <span>Portfolio &amp; Journey</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('stories')}
            className="flex items-center gap-space-sm px-space-sm py-space-xs rounded-xl font-label-md text-label-md text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all cursor-pointer text-left"
          >
            <span className="material-symbols-outlined">article</span>
            <span>Stories &amp; Blog</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('trophies')}
            className="flex items-center gap-space-sm px-space-sm py-space-xs rounded-xl font-label-md text-label-md text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all cursor-pointer text-left"
          >
            <span className="material-symbols-outlined">military_tech</span>
            <span>Trophies &amp; Honors</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('football')}
            className="flex items-center gap-space-sm px-space-sm py-space-xs rounded-xl font-label-md text-label-md text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all cursor-pointer text-left"
          >
            <span className="material-symbols-outlined">sports_soccer</span>
            <span>Pitch Stats &amp; Highlight</span>
          </button>
        </nav>
      </div>

      <div className="p-space-sm bg-surface-container-lowest rounded-xl flex items-center justify-between shadow-[0_2px_6px_rgba(23,28,38,0.04)]">
        <div className="flex items-center gap-space-xs">
          <ResilientImage
            src={IMAGES.portrait}
            alt="Profile"
            className="w-8 h-8 rounded-full object-cover object-top"
            fallbackLabel="ML"
          />
          <div className="flex flex-col">
            <span className="font-label-md text-label-md text-on-surface leading-tight">
              Mangi Laslie
            </span>
            <span className="font-label-caps text-label-caps text-secondary leading-tight">
              Douala Creator
            </span>
          </div>
        </div>
        <button
          type="button"
          title="Exit Studio"
          onClick={() => navigate('portfolio')}
          className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg">logout</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-72 bg-surface-container-low z-50 flex-col justify-between py-space-md px-space-sm shadow-[0_1px_8px_rgba(23,28,38,0.04)]">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[70] bg-inverse-surface/60 backdrop-blur-sm flex"
          onClick={() => setMobileSidebarOpen(false)}
        >
          <aside
            className="w-72 h-full bg-surface-container-low flex flex-col justify-between py-space-md px-space-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="lg:pl-72">
        <header className="fixed top-0 left-0 lg:left-72 right-0 h-16 bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(23,28,38,0.04)] z-40 flex items-center justify-between px-space-md lg:px-space-lg">
          <div className="flex items-center gap-space-sm">
            <button
              type="button"
              aria-label="Open studio navigation"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-on-surface cursor-pointer"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <span className="font-label-caps text-label-caps bg-secondary-fixed text-on-secondary-fixed px-space-sm py-space-xs rounded-full uppercase tracking-wider font-bold">
              Admin Studio Mode
            </span>
          </div>
          <div className="flex items-center gap-space-md">
            <span className="hidden sm:inline font-label-md text-label-md text-on-surface-variant">
              Douala, CM (GMT+1)
            </span>
            <button
              type="button"
              onClick={() => navigate('portfolio')}
              className="cursor-pointer"
              title="Back to public portfolio"
            >
              <ResilientImage
                src={IMAGES.portrait}
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover object-top ring-2 ring-primary-container"
                fallbackLabel="MJ"
              />
            </button>
          </div>
        </header>

        <main className="relative pt-20 bg-surface w-full px-gutter min-h-screen">
          <div className="flex flex-col w-full pb-space-xl max-w-[1360px] mx-auto">
            {/* Top Command & Status Ribbon */}
            <section className="w-full mb-space-lg">
              <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col xl:flex-row items-start xl:items-center justify-between gap-space-md">
                <div className="flex items-center gap-space-md">
                  <div className="relative shrink-0">
                    <ResilientImage
                      src={IMAGES.portrait}
                      alt="Mangi Lerine Laslie Jr."
                      className="w-16 h-16 rounded-xl object-cover object-top ring-2 ring-primary-container shadow-sm"
                      fallbackLabel="MJ"
                    />
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-secondary rounded-full ring-2 ring-surface-container-lowest"></span>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex flex-wrap items-center gap-space-xs">
                      <h1 className="font-headline-sm text-headline-sm text-on-surface">
                        Mangi Lerine Laslie Jr.
                      </h1>
                      <span className="font-label-caps text-label-caps bg-secondary-fixed text-on-secondary-fixed px-space-xs py-0.5 rounded-full uppercase tracking-wider font-bold">
                        Principal Author
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-space-sm mt-0.5">
                      <span className="flex items-center gap-1 font-label-md text-label-md text-secondary font-bold">
                        <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                        Studio Active
                      </span>
                      <span className="font-label-md text-label-md text-on-surface-variant">
                        • Douala, CM (WCA-HQ)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Operational Toggles */}
                <div className="flex flex-wrap items-center gap-space-xs sm:gap-space-sm w-full xl:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      toggleStatus('contractsActive');
                      showToast(
                        status.contractsActive
                          ? 'Contracts status set to Paused'
                          : 'Contracts status set to Active'
                      );
                    }}
                    className={`flex items-center gap-space-xs px-space-sm py-space-xs rounded-full font-label-md text-label-md transition-all cursor-pointer ${
                      status.contractsActive
                        ? 'bg-secondary-fixed text-on-secondary-fixed'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">handshake</span>
                    <span>
                      Contracts / Hire: {status.contractsActive ? 'Active' : 'Paused'}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        status.contractsActive ? 'bg-secondary' : 'bg-outline'
                      }`}
                    ></span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      toggleStatus('keynoteOpen');
                      showToast(
                        status.keynoteOpen
                          ? 'Keynote invites set to Closed'
                          : 'Keynote invites set to Open'
                      );
                    }}
                    className={`flex items-center gap-space-xs px-space-sm py-space-xs rounded-full font-label-md text-label-md transition-all cursor-pointer ${
                      status.keynoteOpen
                        ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">mic</span>
                    <span>Keynote Speaking: {status.keynoteOpen ? 'Open' : 'Closed'}</span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        status.keynoteOpen ? 'bg-tertiary' : 'bg-outline'
                      }`}
                    ></span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      toggleStatus('matchdayAvailable');
                      showToast(
                        status.matchdayAvailable
                          ? 'Matchday status set to Recovery'
                          : 'Matchday status set to Available'
                      );
                    }}
                    className={`flex items-center gap-space-xs px-space-sm py-space-xs rounded-full font-label-md text-label-md transition-all cursor-pointer ${
                      status.matchdayAvailable
                        ? 'bg-primary-fixed text-on-primary-fixed'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">sports_soccer</span>
                    <span>
                      RB Matchday: {status.matchdayAvailable ? 'Available' : 'Recovery'}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        status.matchdayAvailable ? 'bg-primary-container' : 'bg-outline'
                      }`}
                    ></span>
                  </button>
                </div>
              </div>

              {/* Quick Stats Telemetry Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-space-md mt-space-md">
                <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                      Audience Reach
                    </span>
                    <span className="flex items-center gap-0.5 text-secondary font-label-caps text-label-caps bg-secondary-fixed/50 px-space-xs py-0.5 rounded-full">
                      <span className="material-symbols-outlined text-xs">trending_up</span> +18%
                    </span>
                  </div>
                  <div className="mt-space-sm flex items-baseline justify-between">
                    <div className="font-headline-md text-headline-md text-on-surface tracking-tight tabular-nums">
                      1,420
                    </div>
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      Monthly Readers
                    </span>
                  </div>
                  <div className="w-full bg-surface-container h-1 rounded-full mt-space-sm overflow-hidden">
                    <div className="bg-primary-container h-full rounded-full w-[74%]"></div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                      Venture Velocity
                    </span>
                    <span className="flex items-center gap-0.5 text-secondary font-label-caps text-label-caps bg-secondary-fixed/50 px-space-xs py-0.5 rounded-full">
                      <span className="material-symbols-outlined text-xs">rocket_launch</span> +34%
                    </span>
                  </div>
                  <div className="mt-space-sm flex items-baseline justify-between">
                    <div className="font-headline-md text-headline-md text-primary font-bold tracking-tight tabular-nums">
                      380
                    </div>
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      nanoLabs Waitlist
                    </span>
                  </div>
                  <div className="w-full bg-surface-container h-1 rounded-full mt-space-sm overflow-hidden">
                    <div className="bg-secondary-fixed-dim h-full rounded-full w-[82%]"></div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                      Thought Leadership
                    </span>
                    <span className="font-label-caps text-label-caps text-tertiary bg-tertiary-fixed/60 px-space-xs py-0.5 rounded-full">
                      Global
                    </span>
                  </div>
                  <div className="mt-space-sm flex items-baseline justify-between">
                    <div className="font-headline-md text-headline-md text-on-surface tracking-tight tabular-nums">
                      12
                    </div>
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      Speaking Invites
                    </span>
                  </div>
                  <div className="w-full bg-surface-container h-1 rounded-full mt-space-sm overflow-hidden">
                    <div className="bg-tertiary h-full rounded-full w-[60%]"></div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                      Dispatches
                    </span>
                    <span className="font-label-caps text-label-caps text-on-surface-variant bg-surface-container px-space-xs py-0.5 rounded-full">
                      Live Stack
                    </span>
                  </div>
                  <div className="mt-space-sm flex items-baseline justify-between">
                    <div className="font-headline-md text-headline-md text-on-surface tracking-tight tabular-nums">
                      {articles.length}
                    </div>
                    <span className="font-label-md text-label-md text-on-surface-variant">
                      Published Articles
                    </span>
                  </div>
                  <div className="w-full bg-surface-container h-1 rounded-full mt-space-sm overflow-hidden">
                    <div className="bg-primary-fixed-dim h-full rounded-full w-[65%]"></div>
                  </div>
                </div>
              </div>
            </section>

            {/* Studio Command Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg">
              {/* Left Column: Live Post Studio Composer */}
              <div
                className={`${
                  expandedComposer ? 'xl:col-span-12' : 'xl:col-span-7'
                } flex flex-col gap-space-md`}
              >
                <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-primary-container">
                        edit_document
                      </span>
                      <span className="font-headline-sm text-headline-sm text-on-surface">
                        Article Composer
                      </span>
                    </div>
                    <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
                      <span className="w-2 h-2 rounded-full bg-secondary"></span>
                      <span>Autosaved {draft.lastSavedAt}</span>
                    </div>
                  </div>

                  {/* Title Input */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="post-title"
                      className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider"
                    >
                      Post Headline
                    </label>
                    <input
                      id="post-title"
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-space-md py-space-sm bg-surface-container-low text-on-surface font-headline-sm text-headline-sm rounded-xl focus:outline-none focus:bg-surface-container-lowest focus:shadow-md transition-all"
                    />
                  </div>

                  {/* Topic Categories Multi-Select */}
                  <div className="flex flex-col gap-space-xs">
                    <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                      Tag Clusters
                    </label>
                    <div className="flex flex-wrap items-center gap-space-xs">
                      {allTagOptions.map((tag) => {
                        const active = selectedTags.includes(tag.label);
                        return (
                          <button
                            key={tag.label}
                            type="button"
                            onClick={() => toggleTag(tag.label)}
                            className={`flex items-center gap-1.5 px-space-sm py-1 rounded-full font-label-md text-label-md transition-colors cursor-pointer ${
                              active
                                ? 'bg-primary-container text-on-primary shadow-sm'
                                : 'bg-surface-container text-on-surface hover:bg-surface-variant'
                            }`}
                          >
                            <span>{tag.label}</span>
                            <span>{tag.icon}</span>
                          </button>
                        );
                      })}

                      {addingTag ? (
                        <form onSubmit={handleAddCustomTag} className="flex items-center gap-1">
                          <input
                            type="text"
                            value={newTagInput}
                            onChange={(e) => setNewTagInput(e.target.value)}
                            placeholder="Tag name..."
                            className="px-2.5 py-1 rounded-full bg-surface-container-low text-xs focus:outline-none focus:ring-1 focus:ring-primary-container"
                            autoFocus
                          />
                          <button
                            type="submit"
                            className="px-2.5 py-1 rounded-full bg-secondary text-on-secondary text-xs font-bold cursor-pointer"
                          >
                            Add
                          </button>
                        </form>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setAddingTag(true)}
                          className="flex items-center gap-1 px-space-xs py-1 rounded-full font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-sm">add_circle</span> Add
                          Custom
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Cover Asset Dropzone + Presets */}
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
                        Cover Visual &amp; Banner
                      </label>
                      <div className="flex flex-wrap items-center gap-1">
                        {COVER_PRESETS.map((preset) => (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() => setCoverUrl(preset.url)}
                            className={`px-2 py-0.5 rounded-full text-xs font-label-caps cursor-pointer transition-colors ${
                              coverUrl === preset.url
                                ? 'bg-primary-fixed text-on-primary-fixed font-bold'
                                : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                            }`}
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleCoverUpload}
                      className="hidden"
                    />

                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="relative w-full h-44 rounded-xl bg-surface-container-low overflow-hidden group cursor-pointer flex flex-col items-center justify-center"
                    >
                      <ResilientImage
                        src={coverUrl}
                        alt="Article Cover Preview"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-85"
                        fallbackLabel="Upload Cover Visual"
                      />
                      <div className="absolute inset-0 bg-inverse-surface/35 group-hover:bg-inverse-surface/25 transition-colors"></div>
                      <div className="relative z-10 flex flex-col items-center justify-center p-space-sm text-center">
                        <div className="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md flex items-center justify-center text-primary-container shadow-md mb-2">
                          <span className="material-symbols-outlined">cloud_upload</span>
                        </div>
                        <span className="font-label-md text-label-md text-surface-bright font-bold drop-shadow-sm">
                          Click to replace primary banner image or choose a preset above
                        </span>
                        <span className="font-label-caps text-label-caps text-surface-variant/90 drop-shadow-sm">
                          PNG, JPG, or WEBP up to 8MB (16:9 ratio recommended)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Markdown Formatting Ribbon */}
                  <div className="flex flex-wrap items-center justify-between bg-surface-container-low p-space-xs rounded-xl gap-2">
                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        title="Bold"
                        onClick={() => insertMarkdown('**', '**', 'bold text')}
                        className="p-2 rounded-lg text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-lg">format_bold</span>
                      </button>
                      <button
                        type="button"
                        title="Italic"
                        onClick={() => insertMarkdown('*', '*', 'emphasized text')}
                        className="p-2 rounded-lg text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-lg">format_italic</span>
                      </button>
                      <button
                        type="button"
                        title="Inline Code"
                        onClick={() => insertMarkdown('`', '`', 'code')}
                        className="p-2 rounded-lg text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-lg">code</span>
                      </button>
                      <button
                        type="button"
                        title="Blockquote"
                        onClick={() => insertMarkdown('\n> ', '', 'Quote from Douala HQ')}
                        className="p-2 rounded-lg text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-lg">format_quote</span>
                      </button>
                      <button
                        type="button"
                        title="Heading"
                        onClick={() => insertMarkdown('\n### ', '', 'Section Milestone')}
                        className="p-2 rounded-lg text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-lg">title</span>
                      </button>
                      <button
                        type="button"
                        title="Web Link"
                        onClick={() => insertMarkdown('[', '](https://nano-labs.vercel.app)', 'nanoLabs')}
                        className="p-2 rounded-lg text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-lg">link</span>
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setPreviewOnly((p) => !p)}
                        className={`px-space-xs py-1 rounded-lg font-label-md text-label-md transition-colors cursor-pointer ${
                          previewOnly
                            ? 'bg-primary-container text-on-primary'
                            : 'bg-surface-container text-on-surface hover:bg-surface-variant'
                        }`}
                      >
                        {previewOnly ? 'Preview Only' : 'Live Split'}
                      </button>
                      <button
                        type="button"
                        title="Toggle Wide Editor"
                        onClick={() => setExpandedComposer((e) => !e)}
                        className="p-2 rounded-lg text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-lg">
                          {expandedComposer ? 'fullscreen_exit' : 'fullscreen'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Live Dual-Pane Markdown / Output */}
                  <div
                    className={`grid grid-cols-1 ${
                      previewOnly ? '' : 'md:grid-cols-2'
                    } gap-space-sm min-h-[260px]`}
                  >
                    {!previewOnly && (
                      <div className="flex flex-col bg-surface-container-low rounded-xl p-space-sm">
                        <span className="font-label-caps text-label-caps text-on-surface-variant mb-1 uppercase tracking-wider">
                          Raw Markdown
                        </span>
                        <textarea
                          ref={textareaRef}
                          rows={9}
                          value={body}
                          onChange={(e) => setBody(e.target.value)}
                          className="w-full flex-1 bg-transparent resize-none text-on-surface font-body-sm text-body-sm focus:outline-none leading-relaxed"
                        />
                      </div>
                    )}

                    <div className="flex flex-col bg-surface-container-lowest rounded-xl p-space-sm shadow-sm overflow-y-auto max-h-[340px]">
                      <span className="font-label-caps text-label-caps text-secondary mb-1 uppercase tracking-wider flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Live Render
                      </span>
                      <MarkdownRenderer content={body} compact />
                    </div>
                  </div>

                  {/* Composer Footer Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-space-xs">
                    <div className="flex items-center gap-space-xs min-w-0">
                      <span className="font-label-caps text-label-caps text-on-surface-variant">
                        Target:
                      </span>
                      <span className="font-label-md text-label-md font-bold text-on-surface truncate">
                        blog.mangijr.dev/{computedSlug}
                      </span>
                    </div>
                    <div className="flex items-center gap-space-sm">
                      <button
                        type="button"
                        onClick={() =>
                          saveDraft({
                            title,
                            body,
                            tags: selectedTags,
                            coverUrl,
                          })
                        }
                        className="px-space-md py-space-xs rounded-xl bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-variant active:translate-y-0.5 transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-base">save</span>
                        <span>Save Draft</span>
                      </button>
                      <button
                        type="button"
                        onClick={handlePublish}
                        className="px-space-lg py-space-xs rounded-xl bg-primary-container text-on-primary font-headline-sm text-label-lg shadow-md hover:opacity-95 active:translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-lg">rocket_launch</span>
                        <span>Publish to Live Blog</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Site Management & Quick Operational Panels */}
              <div
                className={`${
                  expandedComposer ? 'xl:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-space-md' : 'xl:col-span-5 flex flex-col gap-space-md'
                }`}
              >
                {/* Card 1: Web Links & Domains */}
                <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-secondary">lan</span>
                      <h2 className="font-headline-sm text-headline-sm text-on-surface">
                        Web Links &amp; Domains
                      </h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-label-caps text-label-caps bg-secondary-fixed text-on-secondary-fixed px-space-xs py-0.5 rounded-full font-bold">
                        {webLinks.length + 2} Active
                      </span>
                      <button
                        type="button"
                        onClick={() => setAddingLink((v) => !v)}
                        className="font-label-caps text-label-caps bg-surface-container text-on-surface px-2 py-0.5 rounded-full hover:bg-surface-variant cursor-pointer"
                      >
                        {addingLink ? 'Close' : '+ Add'}
                      </button>
                    </div>
                  </div>

                  {addingLink && (
                    <form
                      onSubmit={handleAddLinkSubmit}
                      className="bg-surface-container-low p-3 rounded-xl flex flex-col gap-2"
                    >
                      <input
                        type="text"
                        required
                        placeholder="Project Name (e.g. FindAm Portal)"
                        value={linkName}
                        onChange={(e) => setLinkName(e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-surface-container-lowest text-sm focus:outline-none"
                      />
                      <div className="flex gap-2">
                        <input
                          type="text"
                          required
                          placeholder="https://..."
                          value={linkUrl}
                          onChange={(e) => setLinkUrl(e.target.value)}
                          className="flex-1 px-3 py-1.5 rounded-lg bg-surface-container-lowest text-sm focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-bold cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="flex flex-col gap-2 mt-1">
                    {webLinks.map((link) => (
                      <div
                        key={link.id}
                        className="flex items-center justify-between p-space-xs rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors"
                      >
                        <div className="flex items-center gap-space-xs min-w-0">
                          <span
                            className={`p-2 rounded-lg bg-surface-container-lowest material-symbols-outlined text-base ${
                              link.accentColor === 'primary'
                                ? 'text-primary'
                                : link.accentColor === 'secondary'
                                ? 'text-secondary'
                                : 'text-tertiary'
                            }`}
                          >
                            {link.icon}
                          </span>
                          <div className="flex flex-col min-w-0">
                            <span className="font-label-md text-label-md text-on-surface font-bold truncate">
                              {link.name}
                            </span>
                            <span className="font-body-sm text-xs text-on-surface-variant truncate">
                              {link.url}
                            </span>
                          </div>
                        </div>
                        <a
                          className="p-1 text-on-surface-variant hover:text-primary"
                          href={link.url}
                          rel="noreferrer"
                          target="_blank"
                        >
                          <span className="material-symbols-outlined text-sm">open_in_new</span>
                        </a>
                      </div>
                    ))}

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={SOCIAL_LINKS.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between p-space-xs rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors"
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="material-symbols-outlined text-sm text-on-surface">
                            terminal
                          </span>
                          <span className="font-label-md text-xs font-bold text-on-surface truncate">
                            gh/mangi237
                          </span>
                        </div>
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      </a>
                      <a
                        href={SOCIAL_LINKS.x}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between p-space-xs rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors"
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="material-symbols-outlined text-sm text-on-surface">
                            alternate_email
                          </span>
                          <span className="font-label-md text-xs font-bold text-on-surface truncate">
                            @mangilerine
                          </span>
                        </div>
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Card 2: Trophy & Honor Registry */}
                <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-tertiary">military_tech</span>
                      <h2 className="font-headline-sm text-headline-sm text-on-surface">
                        Honors &amp; Accolades
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAddingTrophy((v) => !v)}
                      className="font-label-caps text-label-caps bg-surface-container text-on-surface px-space-xs py-0.5 rounded-full hover:bg-surface-variant flex items-center gap-0.5 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-xs">
                        {addingTrophy ? 'close' : 'add'}
                      </span>{' '}
                      {addingTrophy ? 'Cancel' : 'New Trophy'}
                    </button>
                  </div>

                  {addingTrophy && (
                    <form
                      onSubmit={handleAddTrophySubmit}
                      className="bg-surface-container-low p-3 rounded-xl flex flex-col gap-2"
                    >
                      <input
                        type="text"
                        required
                        placeholder="Award Title (e.g. UNDP Youth Builders Award)"
                        value={trophyTitle}
                        onChange={(e) => setTrophyTitle(e.target.value)}
                        className="px-3 py-1.5 rounded-lg bg-surface-container-lowest text-sm focus:outline-none"
                      />
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Context (e.g. nanoLabs • 2026)"
                          value={trophySubtitle}
                          onChange={(e) => setTrophySubtitle(e.target.value)}
                          className="flex-1 px-3 py-1.5 rounded-lg bg-surface-container-lowest text-sm focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Rank"
                          value={trophyBadge}
                          onChange={(e) => setTrophyBadge(e.target.value)}
                          className="w-16 px-2 py-1.5 rounded-lg bg-surface-container-lowest text-sm text-center focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-bold cursor-pointer"
                        >
                          Add
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="flex flex-col gap-2">
                    {trophies.map((award) => (
                      <div
                        key={award.id}
                        className="flex items-center justify-between p-space-xs rounded-xl bg-surface-container-low"
                      >
                        <div className="flex items-center gap-space-xs min-w-0">
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                              award.badgeVariant === 'secondary'
                                ? 'bg-secondary-fixed text-on-secondary-fixed'
                                : 'bg-tertiary-fixed text-on-tertiary-fixed'
                            }`}
                          >
                            {award.badgeText}
                          </span>
                          <div className="flex flex-col min-w-0">
                            <span className="font-label-md text-label-md text-on-surface font-bold truncate">
                              {award.title}
                            </span>
                            <span className="font-body-sm text-xs text-on-surface-variant truncate">
                              {award.subtitle}
                            </span>
                          </div>
                        </div>
                        <span className="font-label-caps text-label-caps text-secondary font-bold shrink-0">
                          Verified
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card 3: Football Matchday Log */}
                <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-secondary">
                        sports_soccer
                      </span>
                      <h2 className="font-headline-sm text-headline-sm text-on-surface">
                        Pitch Telemetry
                      </h2>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingPitch((v) => !v)}
                        className="font-label-caps text-label-caps bg-surface-container text-on-surface px-2 py-0.5 rounded-full hover:bg-surface-variant cursor-pointer"
                      >
                        {editingPitch ? 'Close' : 'Edit'}
                      </button>
                      <span className="font-label-caps text-label-caps bg-secondary-fixed text-on-secondary-fixed px-space-xs py-0.5 rounded-full font-bold">
                        Right Back #2
                      </span>
                    </div>
                  </div>

                  {editingPitch ? (
                    <form
                      onSubmit={handleSavePitch}
                      className="bg-surface-container-low p-3 rounded-xl grid grid-cols-2 gap-2"
                    >
                      <label className="text-xs flex flex-col gap-1">
                        <span className="font-label-caps text-on-surface-variant">Appearances</span>
                        <input
                          type="number"
                          value={appsInput}
                          onChange={(e) => setAppsInput(e.target.value)}
                          className="px-2 py-1 rounded bg-surface-container-lowest"
                        />
                      </label>
                      <label className="text-xs flex flex-col gap-1">
                        <span className="font-label-caps text-on-surface-variant">Assists</span>
                        <input
                          type="number"
                          value={assistsInput}
                          onChange={(e) => setAssistsInput(e.target.value)}
                          className="px-2 py-1 rounded bg-surface-container-lowest"
                        />
                      </label>
                      <label className="text-xs flex flex-col gap-1">
                        <span className="font-label-caps text-on-surface-variant">
                          Clean Sheets
                        </span>
                        <input
                          type="number"
                          value={sheetsInput}
                          onChange={(e) => setSheetsInput(e.target.value)}
                          className="px-2 py-1 rounded bg-surface-container-lowest"
                        />
                      </label>
                      <label className="text-xs flex flex-col gap-1">
                        <span className="font-label-caps text-on-surface-variant">
                          Top Sprint (km/h)
                        </span>
                        <input
                          type="number"
                          step="0.1"
                          value={sprintInput}
                          onChange={(e) => setSprintInput(e.target.value)}
                          className="px-2 py-1 rounded bg-surface-container-lowest"
                        />
                      </label>
                      <button
                        type="submit"
                        className="col-span-2 py-1.5 rounded-lg bg-secondary text-on-secondary font-label-md text-xs font-bold cursor-pointer"
                      >
                        Sync Matchday Stats
                      </button>
                    </form>
                  ) : (
                    <>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-surface-container-low p-space-xs rounded-xl flex flex-col">
                          <span className="font-headline-sm text-headline-sm text-on-surface font-bold tabular-nums">
                            {pitchTelemetry.appearances}
                          </span>
                          <span className="font-label-caps text-label-caps text-on-surface-variant">
                            Appearances
                          </span>
                        </div>
                        <div className="bg-surface-container-low p-space-xs rounded-xl flex flex-col">
                          <span className="font-headline-sm text-headline-sm text-primary font-bold tabular-nums">
                            {pitchTelemetry.assists}
                          </span>
                          <span className="font-label-caps text-label-caps text-on-surface-variant">
                            Assists (Wing)
                          </span>
                        </div>
                        <div className="bg-surface-container-low p-space-xs rounded-xl flex flex-col">
                          <span className="font-headline-sm text-headline-sm text-secondary font-bold tabular-nums">
                            {pitchTelemetry.cleanSheets}
                          </span>
                          <span className="font-label-caps text-label-caps text-on-surface-variant">
                            Clean Sheets
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between bg-surface-container-low px-space-sm py-1.5 rounded-xl">
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-base text-secondary">
                            speed
                          </span>
                          <span className="font-label-md text-label-md text-on-surface tabular-nums">
                            Top Sprint recorded: {pitchTelemetry.topSprintKmh} km/h
                          </span>
                        </div>
                        <span className="font-label-caps text-label-caps text-on-surface-variant">
                          {pitchTelemetry.derbyLabel}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* Card 4: Return to Public Site */}
                <div className="bg-surface-container-highest rounded-xl p-space-md shadow-sm flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="font-headline-sm text-headline-sm text-on-surface leading-tight">
                      View Live Portfolio
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Inspect public persona &amp; pitch highlight reel
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('portfolio')}
                    className="px-space-md py-space-sm rounded-xl bg-on-surface text-surface font-headline-sm text-label-md hover:bg-primary-container hover:text-on-primary transition-all flex items-center gap-1.5 shadow-md cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    <span>Exit Studio</span>
                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
