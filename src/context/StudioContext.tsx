import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_COMPOSER_BODY,
  IMAGES,
  INITIAL_ARTICLES,
  INITIAL_OPERATIONAL_STATUS,
  INITIAL_PITCH_TELEMETRY,
  INITIAL_TROPHIES,
  INITIAL_WEB_LINKS,
} from '../data/initialData';
import {
  Article,
  OperationalStatus,
  PageId,
  PitchTelemetry,
  PressArticle,
  StoryCategory,
  TrophyItem,
  WebLinkItem,
} from '../types';

interface ComposerDraft {
  title: string;
  body: string;
  tags: string[];
  coverUrl: string;
  lastSavedAt: string;
}

interface PersistedState {
  articles: Article[];
  trophies: TrophyItem[];
  webLinks: WebLinkItem[];
  pitchTelemetry: PitchTelemetry;
  status: OperationalStatus;
  bookmarkedIds: string[];
  newsletterEmail: string | null;
  draft: ComposerDraft;
}

interface StudioContextValue {
  activePage: PageId;
  navigate: (page: PageId, scrollToId?: string) => void;
  articles: Article[];
  publishArticle: (input: {
    title: string;
    body: string;
    tags: string[];
    coverUrl: string;
  }) => Article;
  saveDraft: (draft: Omit<ComposerDraft, 'lastSavedAt'>) => void;
  draft: ComposerDraft;
  trophies: TrophyItem[];
  addTrophy: (trophy: Omit<TrophyItem, 'id'>) => void;
  webLinks: WebLinkItem[];
  addWebLink: (link: Omit<WebLinkItem, 'id'>) => void;
  toggleWebLink: (id: string) => void;
  pitchTelemetry: PitchTelemetry;
  updatePitchTelemetry: (patch: Partial<PitchTelemetry>) => void;
  status: OperationalStatus;
  toggleStatus: (key: keyof OperationalStatus) => void;
  bookmarkedIds: string[];
  toggleBookmark: (id: string) => void;
  newsletterEmail: string | null;
  subscribeNewsletter: (email: string) => void;
  selectedArticle: Article | null;
  setSelectedArticle: (article: Article | null) => void;
  selectedPress: PressArticle | null;
  setSelectedPress: (press: PressArticle | null) => void;
  cvModalOpen: boolean;
  setCvModalOpen: (open: boolean) => void;
  contactModalOpen: boolean;
  setContactModalOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const STORAGE_KEY = 'mangi_studio_state_v2';

const DEFAULT_DRAFT: ComposerDraft = {
  title: 'Next Steps for nanoLabs: Expanding Diagnostic Networks in Yaoundé',
  body: DEFAULT_COMPOSER_BODY,
  tags: ['HealthTech'],
  coverUrl: IMAGES.midnightDesk,
  lastSavedAt: '1m ago',
};

const DEFAULT_STATE: PersistedState = {
  articles: INITIAL_ARTICLES,
  trophies: INITIAL_TROPHIES,
  webLinks: INITIAL_WEB_LINKS,
  pitchTelemetry: INITIAL_PITCH_TELEMETRY,
  status: INITIAL_OPERATIONAL_STATUS,
  bookmarkedIds: [],
  newsletterEmail: null,
  draft: DEFAULT_DRAFT,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      articles: parsed.articles?.length ? parsed.articles : INITIAL_ARTICLES,
      trophies: parsed.trophies?.length ? parsed.trophies : INITIAL_TROPHIES,
      webLinks: parsed.webLinks?.length ? parsed.webLinks : INITIAL_WEB_LINKS,
      pitchTelemetry: parsed.pitchTelemetry ?? INITIAL_PITCH_TELEMETRY,
      status: parsed.status ?? INITIAL_OPERATIONAL_STATUS,
      bookmarkedIds: parsed.bookmarkedIds ?? [],
      newsletterEmail: parsed.newsletterEmail ?? null,
      draft: parsed.draft ?? DEFAULT_DRAFT,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  const valid: PageId[] = ['portfolio', 'stories', 'trophies', 'football', 'admin'];
  return valid.includes(hash) ? hash : 'portfolio';
}

const StudioContext = createContext<StudioContextValue | null>(null);

function inferCategoryFromTags(tags: string[]): {
  category: Exclude<StoryCategory, 'all'>;
  categoryLabel: string;
} {
  const joined = tags.join(' ').toLowerCase();
  if (joined.includes('football') || joined.includes('tactic')) {
    return { category: 'tactics', categoryLabel: '⚽ Football & Flank Tactics' };
  }
  if (joined.includes('dev') || joined.includes('qa')) {
    return { category: 'dev', categoryLabel: '💻 Dev & QA Notes' };
  }
  if (joined.includes('community') || joined.includes('bea')) {
    return { category: 'community', categoryLabel: '🌱 Community & Aunty Bea' };
  }
  return { category: 'healthtech', categoryLabel: '🩺 nanoLabs & HealthTech' };
}

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash);
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [selectedPress, setSelectedPress] = useState<PressArticle | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3200);
  };

  const navigate = (page: PageId, scrollToId?: string) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    if (scrollToId) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollToId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const publishArticle = (input: {
    title: string;
    body: string;
    tags: string[];
    coverUrl: string;
  }): Article => {
    const { category, categoryLabel } = inferCategoryFromTags(input.tags);
    const plain = input.body
      .replace(/[#>*`_-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const wordCount = plain ? plain.split(' ').length : 60;
    const mins = Math.max(2, Math.ceil(wordCount / 160));
    const slug = input.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 48);

    const newArticle: Article = {
      id: `post-${Date.now()}`,
      title: input.title.trim() || 'Untitled Studio Dispatch',
      excerpt: plain.slice(0, 175) + (plain.length > 175 ? '...' : ''),
      content: input.body,
      category,
      categoryLabel,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      readTime: `${mins} min read`,
      badgeText: input.tags[0] || 'Studio Release',
      cornerTag: 'Published from Studio OS',
      imageUrl: input.coverUrl || IMAGES.midnightDesk,
      imageAlt: input.title,
      slug: slug || 'studio-dispatch',
    };

    setState((prev) => ({
      ...prev,
      articles: [newArticle, ...prev.articles],
      draft: {
        ...prev.draft,
        title: input.title,
        body: input.body,
        tags: input.tags,
        coverUrl: input.coverUrl,
        lastSavedAt: 'Just now',
      },
    }));

    return newArticle;
  };

  const saveDraft = (draftInput: Omit<ComposerDraft, 'lastSavedAt'>) => {
    setState((prev) => ({
      ...prev,
      draft: {
        ...draftInput,
        lastSavedAt: 'Just now',
      },
    }));
    showToast('Draft saved to Studio OS');
  };

  const addTrophy = (trophy: Omit<TrophyItem, 'id'>) => {
    const item: TrophyItem = {
      ...trophy,
      id: `trophy-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      trophies: [item, ...prev.trophies],
    }));
    showToast(`Added "${trophy.title}" to Honors Registry`);
  };

  const addWebLink = (link: Omit<WebLinkItem, 'id'>) => {
    const item: WebLinkItem = {
      ...link,
      id: `link-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      webLinks: [...prev.webLinks, item],
    }));
    showToast(`Added domain link "${link.name}"`);
  };

  const toggleWebLink = (id: string) => {
    setState((prev) => ({
      ...prev,
      webLinks: prev.webLinks.map((l) => (l.id === id ? { ...l, active: !l.active } : l)),
    }));
  };

  const updatePitchTelemetry = (patch: Partial<PitchTelemetry>) => {
    setState((prev) => ({
      ...prev,
      pitchTelemetry: { ...prev.pitchTelemetry, ...patch },
    }));
    showToast('Pitch telemetry updated');
  };

  const toggleStatus = (key: keyof OperationalStatus) => {
    setState((prev) => ({
      ...prev,
      status: {
        ...prev.status,
        [key]: !prev.status[key],
      },
    }));
  };

  const toggleBookmark = (id: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedIds.includes(id);
      const next = exists
        ? prev.bookmarkedIds.filter((x) => x !== id)
        : [...prev.bookmarkedIds, id];
      return { ...prev, bookmarkedIds: next };
    });
  };

  const subscribeNewsletter = (email: string) => {
    setState((prev) => ({
      ...prev,
      newsletterEmail: email,
    }));
    showToast("Subscribed to Mangi's Circle!");
  };

  return (
    <StudioContext.Provider
      value={{
        activePage,
        navigate,
        articles: state.articles,
        publishArticle,
        saveDraft,
        draft: state.draft,
        trophies: state.trophies,
        addTrophy,
        webLinks: state.webLinks,
        addWebLink,
        toggleWebLink,
        pitchTelemetry: state.pitchTelemetry,
        updatePitchTelemetry,
        status: state.status,
        toggleStatus,
        bookmarkedIds: state.bookmarkedIds,
        toggleBookmark,
        newsletterEmail: state.newsletterEmail,
        subscribeNewsletter,
        selectedArticle,
        setSelectedArticle,
        selectedPress,
        setSelectedPress,
        cvModalOpen,
        setCvModalOpen,
        contactModalOpen,
        setContactModalOpen,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used inside StudioProvider');
  return ctx;
}
