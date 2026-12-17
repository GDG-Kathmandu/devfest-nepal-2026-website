import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Bookmark, Check, Copy, ExternalLink, Search } from 'lucide-react';
import {
  BUILDER_RECIPES,
  CODELABS,
  FACILITATOR_DECKS,
  LOCAL_STARTER_PROMPTS,
  START_HERE_IDS,
  VIBE_CODE_PICK,
} from '../data/codelabs';
import type { CodelabsSubTab, ViewId } from '../data/nav';
import type { EventDayId } from '../data/types';

export type CodelabZoneFilter = 'all' | 'LT-04' | 'LT-05' | 'SR-07';
type AudienceFilter = 'all' | 'builder' | 'developer';
type DurationFilter = 'all' | 'quick' | 'medium' | 'deep';

interface CodelabsViewProps {
  subTab: CodelabsSubTab;
  onChangeSubTab: (tab: CodelabsSubTab) => void;
  zoneFilter: CodelabZoneFilter;
  onChangeZoneFilter: (zone: CodelabZoneFilter) => void;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string, label: string) => void;
  onNavigateView: (
    view: ViewId,
    subTab?: CodelabsSubTab,
    zoneFilter?: CodelabZoneFilter,
    day?: EventDayId
  ) => void;
}

const SUB_TABS: { id: CodelabsSubTab; label: string }[] = [
  { id: 'start-here', label: 'Start Here' },
  { id: 'all', label: 'All 51 Labs' },
  { id: 'prompts', label: 'Starter Prompts' },
  { id: 'recipes-decks', label: 'Recipes & Decks' },
];

export function CodelabsView({
  subTab,
  onChangeSubTab,
  zoneFilter,
  onChangeZoneFilter,
  savedIds,
  onToggleSave,
  copiedKey,
  onCopy,
  onNavigateView,
}: CodelabsViewProps) {
  const [query, setQuery] = useState('');
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilter>('all');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');
  const [creditsOnly, setCreditsOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [showAllRows, setShowAllRows] = useState(false);
  const [expandedPromptIds, setExpandedPromptIds] = useState<string[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const zoneCounts = useMemo(
    () => ({
      all: CODELABS.length,
      'LT-04': CODELABS.filter((lab) => lab.zone === 'LT-04').length,
      'LT-05': CODELABS.filter((lab) => lab.zone === 'LT-05').length,
      'SR-07': CODELABS.filter((lab) => lab.zone === 'SR-07').length,
    }),
    []
  );

  const startHereLabs = useMemo(
    () =>
      START_HERE_IDS.map((id) => CODELABS.find((lab) => lab.id === id)).filter(
        (lab): lab is NonNullable<typeof lab> => Boolean(lab)
      ),
    []
  );

  const hasActiveFilter =
    query.trim().length > 0 ||
    zoneFilter !== 'all' ||
    audienceFilter !== 'all' ||
    durationFilter !== 'all' ||
    creditsOnly ||
    savedOnly;

  const filteredLabs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CODELABS.filter((lab) => {
      if (zoneFilter !== 'all' && lab.zone !== zoneFilter) return false;
      if (audienceFilter === 'builder' && !lab.builderFriendly) return false;
      if (audienceFilter === 'developer' && lab.builderFriendly) return false;
      if (durationFilter !== 'all' && lab.durationBucket !== durationFilter) return false;
      if (creditsOnly && !lab.credits) return false;
      if (savedOnly && !savedIds.includes(lab.id)) return false;
      if (q) {
        const hay = `${lab.title} ${lab.description} ${lab.zone} ${lab.zoneLabel} ${lab.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, zoneFilter, audienceFilter, durationFilter, creditsOnly, savedOnly, savedIds]);

  const visibleLabs =
    hasActiveFilter || showAllRows ? filteredLabs : filteredLabs.slice(0, 15);

  const togglePromptExpand = (id: string) => {
    setExpandedPromptIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setQuery('');
    onChangeZoneFilter('all');
    setAudienceFilter('all');
    setDurationFilter('all');
    setCreditsOnly(false);
    setSavedOnly(false);
  };

  const handleSubTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = SUB_TABS.length;
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % total;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + total) % total;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = total - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      onChangeSubTab(SUB_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const isVibeSaved = savedIds.includes(VIBE_CODE_PICK.id);

  return (
    <>
      <section
        className="view-hero-band-light surface-light view-hero-compact-mobile codelabs-hero"
        aria-labelledby="codelabs-heading"
      >
        <div className="container">
          <h1 id="codelabs-heading" className="view-title">
            Codelabs, Starter Prompts &amp; Facilitator Decks
          </h1>
          <p className="view-subtitle">
            Bring your own idea, pick a topic, or follow a lab. Start with a 15-minute no-code browser prototype or search all 51 official Google labs across <span className="mono">LT-04</span>, <span className="mono">LT-05</span>, and <span className="mono">SR-07</span>.
          </p>

          <div className="subtab-bar" role="tablist" aria-label="Codelab workspace sections">
            {SUB_TABS.map((tab, index) => {
              const isActive = subTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`codelab-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`codelab-panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  className={`subtab-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => onChangeSubTab(tab.id)}
                  onKeyDown={(e) => handleSubTabKeyDown(e, index)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band-light surface-light band-codelabs-main" aria-label="Codelabs directory content">
        <div className="container">
          {subTab === 'start-here' && (
            <div
              id="codelab-panel-start-here"
              role="tabpanel"
              aria-labelledby="codelab-tab-start-here"
              tabIndex={0}
            >
              <div className="section-header-row" style={{ marginBottom: '1.5rem' }}>
                <div>
                  <h2 className="sub-section-heading">Start Here (15–30 min Beginner Picks)</h2>
                  <p style={{ color: 'var(--text-light-secondary)', maxWidth: '64ch' }}>
                    Recommended starting points for first-time attendees and Builders—zero terminal required for browser picks, or browse all 51 labs anytime.
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-text-action"
                  onClick={() => onChangeSubTab('all')}
                >
                  Browse all 51 codelabs
                </button>
              </div>

              <div className="codelabs-inline-callout">
                <span>
                  Self-paced practice for <strong>Dec 18 &amp; 19</strong> and <strong>30 Days of Building (Jan 2027)</strong> — browser picks need zero installs.
                </span>
                <button
                  type="button"
                  className="inline-text-action"
                  onClick={() => onNavigateView('speakers', undefined, undefined, 'dec18')}
                >
                  Check Dec 18 Workshop Setup →
                </button>
              </div>

              <div className="directory-list">
                {/* Pick #1: Vibe Code in Google AI Studio */}
                <article className="directory-row">
                  <div className="directory-row-main">
                    <div className="directory-zone-line">
                      <span className="directory-zone-code" data-zone={VIBE_CODE_PICK.zone}>
                        {VIBE_CODE_PICK.zone}
                      </span>
                      <span>· {VIBE_CODE_PICK.badgeLabel}</span>
                    </div>
                    <h3 className="directory-title">{VIBE_CODE_PICK.title}</h3>
                    <p className="directory-desc">{VIBE_CODE_PICK.description}</p>
                    <p className="directory-meta-line tabular">
                      Beginner · {VIBE_CODE_PICK.durationDisplay} · Builder-friendly · No install
                    </p>
                  </div>

                  <div className="directory-actions">
                    <a
                      href={VIBE_CODE_PICK.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-start-lab"
                    >
                      <span>Start Lab</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      className={`btn-save-light ${isVibeSaved ? 'is-saved' : ''}`}
                      aria-pressed={isVibeSaved}
                      aria-label={
                        isVibeSaved
                          ? `Remove ${VIBE_CODE_PICK.title} from My Plan`
                          : `Save ${VIBE_CODE_PICK.title} to My Plan`
                      }
                      onClick={() => onToggleSave(VIBE_CODE_PICK.id, VIBE_CODE_PICK.title)}
                    >
                      {isVibeSaved ? (
                        <>
                          <Check size={15} aria-hidden="true" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <Bookmark size={15} aria-hidden="true" />
                          <span>Save</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>

                {startHereLabs.map((lab) => {
                  const isSaved = savedIds.includes(lab.id);
                  const requiresAntigravity =
                    lab.title.includes('Antigravity') || lab.description.includes('Antigravity');
                  return (
                    <article key={lab.id} className="directory-row">
                      <div className="directory-row-main">
                        <div className="directory-zone-line">
                          <span className="directory-zone-code" data-zone={lab.zone}>
                            {lab.zone}
                          </span>
                          <span>· {lab.zoneLabel}</span>
                          {requiresAntigravity && <span>· Requires Antigravity IDE</span>}
                        </div>
                        <h3 className="directory-title">{lab.title}</h3>
                        <p className="directory-desc">{lab.description}</p>
                        <p className="directory-meta-line tabular">
                          {lab.difficulty} · {lab.durationDisplay}
                          {lab.builderFriendly ? ' · Builder-friendly' : ''}
                          {lab.credits ? ' · Credits' : ''}
                        </p>
                      </div>

                      <div className="directory-actions">
                        <a
                          href={lab.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-start-lab"
                        >
                          <span>Start Lab</span>
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          className={`btn-save-light ${isSaved ? 'is-saved' : ''}`}
                          aria-pressed={isSaved}
                          aria-label={
                            isSaved
                              ? `Remove ${lab.title} from My Plan`
                              : `Save ${lab.title} to My Plan`
                          }
                          onClick={() => onToggleSave(lab.id, lab.title)}
                        >
                          {isSaved ? (
                            <>
                              <Check size={15} aria-hidden="true" />
                              <span>Saved</span>
                            </>
                          ) : (
                            <>
                              <Bookmark size={15} aria-hidden="true" />
                              <span>Save</span>
                            </>
                          )}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {subTab === 'all' && (
            <div
              id="codelab-panel-all"
              role="tabpanel"
              aria-labelledby="codelab-tab-all"
              tabIndex={0}
            >
              <h2 className="sr-only">All 51 Codelabs Directory</h2>
              <div className="codelab-toolbar">
                <div className="search-row">
                  <Search size={18} color="#64748b" aria-hidden="true" />
                  <label htmlFor="codelab-search" className="sr-only">
                    Search all 51 codelabs by title, topic, or room
                  </label>
                  <input
                    id="codelab-search"
                    type="search"
                    className="search-input"
                    autoComplete="off"
                    placeholder="Search all 51 codelabs (e.g. ADK, Flutter, MCP, AI Studio, Cloud Run)…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>

                <div className="filter-controls-row">
                  <div className="zone-underline-tabs" role="group" aria-label="Filter by Build Zone">
                    {(['all', 'LT-04', 'LT-05', 'SR-07'] as CodelabZoneFilter[]).map((zone) => {
                      const isActive = zoneFilter === zone;
                      return (
                        <button
                          key={zone}
                          type="button"
                          className={`zone-tab-btn tabular ${isActive ? 'is-active' : ''}`}
                          aria-pressed={isActive}
                          onClick={() => onChangeZoneFilter(zone)}
                        >
                          {zone === 'all'
                            ? `All Zones (${zoneCounts.all})`
                            : `${zone} (${zoneCounts[zone]})`}
                        </button>
                      );
                    })}
                  </div>

                  <div className="toggle-pills-row" role="group" aria-label="Filter attributes">
                    <button
                      type="button"
                      className={`light-toggle-pill ${
                        audienceFilter === 'builder' ? 'is-active' : ''
                      }`}
                      aria-pressed={audienceFilter === 'builder'}
                      onClick={() =>
                        setAudienceFilter((v) => (v === 'builder' ? 'all' : 'builder'))
                      }
                    >
                      Builder-friendly
                    </button>
                    <button
                      type="button"
                      className={`light-toggle-pill ${
                        audienceFilter === 'developer' ? 'is-active' : ''
                      }`}
                      aria-pressed={audienceFilter === 'developer'}
                      onClick={() =>
                        setAudienceFilter((v) => (v === 'developer' ? 'all' : 'developer'))
                      }
                    >
                      Developer-focused
                    </button>
                    <button
                      type="button"
                      className={`light-toggle-pill tabular ${
                        durationFilter === 'quick' ? 'is-active' : ''
                      }`}
                      aria-pressed={durationFilter === 'quick'}
                      onClick={() =>
                        setDurationFilter((v) => (v === 'quick' ? 'all' : 'quick'))
                      }
                    >
                      ≤ 30 min
                    </button>
                    <button
                      type="button"
                      className={`light-toggle-pill tabular ${
                        durationFilter === 'medium' ? 'is-active' : ''
                      }`}
                      aria-pressed={durationFilter === 'medium'}
                      onClick={() =>
                        setDurationFilter((v) => (v === 'medium' ? 'all' : 'medium'))
                      }
                    >
                      30–60 min
                    </button>
                    <button
                      type="button"
                      className={`light-toggle-pill tabular ${
                        durationFilter === 'deep' ? 'is-active' : ''
                      }`}
                      aria-pressed={durationFilter === 'deep'}
                      onClick={() =>
                        setDurationFilter((v) => (v === 'deep' ? 'all' : 'deep'))
                      }
                    >
                      &gt; 60 min
                    </button>
                    <button
                      type="button"
                      className={`light-toggle-pill ${creditsOnly ? 'is-active' : ''}`}
                      aria-pressed={creditsOnly}
                      onClick={() => setCreditsOnly((v) => !v)}
                    >
                      Cloud Credits
                    </button>
                    <button
                      type="button"
                      className={`light-toggle-pill ${savedOnly ? 'is-active' : ''}`}
                      aria-pressed={savedOnly}
                      onClick={() => setSavedOnly((v) => !v)}
                    >
                      Saved
                    </button>
                  </div>
                </div>
              </div>

              {creditsOnly && (
                <div className="codelabs-inline-callout">
                  <span>
                    Showing Cloud Credits labs — note that the Dec 7–15 $5 claim windows have concluded; most labs can still run on Cloud Starter Tier or local Gemma / AI Studio free tier.
                  </span>
                  <button
                    type="button"
                    className="inline-text-action"
                    onClick={() => onNavigateView('credits')}
                  >
                    View Credits Archive →
                  </button>
                </div>
              )}

              <div className="results-meta-bar">
                <span className="tabular" aria-live="polite">
                  Showing {visibleLabs.length} of {filteredLabs.length} matching codelabs (51 total)
                </span>
                {hasActiveFilter && (
                  <button
                    type="button"
                    className="inline-text-action"
                    onClick={resetFilters}
                  >
                    Reset filters
                  </button>
                )}
              </div>

              {filteredLabs.length === 0 ? (
                <div style={{ paddingBlock: '3rem', borderTop: '1px solid var(--border-light-hairline)' }}>
                  <p style={{ color: 'var(--text-light-secondary)', marginBottom: '1rem' }}>
                    No codelabs matched your current filters.
                  </p>
                  <button type="button" className="btn-primary-dark" onClick={resetFilters}>
                    Reset filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="directory-list">
                    {visibleLabs.map((lab) => {
                      const isSaved = savedIds.includes(lab.id);
                      const requiresAntigravity =
                        lab.title.includes('Antigravity') ||
                        lab.description.includes('Antigravity');
                      return (
                        <article key={lab.id} className="directory-row">
                          <div className="directory-row-main">
                            <div className="directory-zone-line">
                              <span className="directory-zone-code" data-zone={lab.zone}>
                                {lab.zone}
                              </span>
                              <span>· {lab.category}</span>
                              {requiresAntigravity && <span>· Requires Antigravity IDE</span>}
                            </div>
                            <h3 className="directory-title">{lab.title}</h3>
                            <p className="directory-desc">{lab.description}</p>
                            <p className="directory-meta-line tabular">
                              {lab.difficulty} · {lab.durationDisplay}
                              {lab.builderFriendly ? ' · Builder-friendly' : ' · Developer-focused'}
                              {lab.credits ? ' · Credits' : ''}
                            </p>
                          </div>

                          <div className="directory-actions">
                            <a
                              href={lab.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-start-lab"
                            >
                              <span>Start Lab</span>
                              <ExternalLink size={14} aria-hidden="true" />
                            </a>
                            <button
                              type="button"
                              className={`btn-save-light ${isSaved ? 'is-saved' : ''}`}
                              aria-pressed={isSaved}
                              aria-label={
                                isSaved
                                  ? `Remove ${lab.title} from My Plan`
                                  : `Save ${lab.title} to My Plan`
                              }
                              onClick={() => onToggleSave(lab.id, lab.title)}
                            >
                              {isSaved ? (
                                <>
                                  <Check size={15} aria-hidden="true" />
                                  <span>Saved</span>
                                </>
                              ) : (
                                <>
                                  <Bookmark size={15} aria-hidden="true" />
                                  <span>Save</span>
                                </>
                              )}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {!hasActiveFilter && filteredLabs.length > 15 && (
                    <div className="show-all-row">
                      <button
                        type="button"
                        className="btn-primary-dark"
                        onClick={() => setShowAllRows((v) => !v)}
                      >
                        {showAllRows ? 'Show first 15' : `Show all ${filteredLabs.length} codelabs`}
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {subTab === 'prompts' && (
            <div
              id="codelab-panel-prompts"
              role="tabpanel"
              aria-labelledby="codelab-tab-prompts"
              tabIndex={0}
            >
              <div style={{ marginBottom: '1.75rem' }}>
                <h2 className="sub-section-heading">6 Local Nepal &amp; Campus Starter Prompts</h2>
                <p style={{ color: 'var(--text-light-secondary)', maxWidth: '64ch' }}>
                  Copy any prompt directly into Google AI Studio or Antigravity to generate a working first demo anytime or get a head start on 30 Days of Building (Jan 2027).
                </p>
              </div>

              <div className="directory-list">
                {LOCAL_STARTER_PROMPTS.map((prompt) => {
                  const isExpanded = expandedPromptIds.includes(prompt.id);
                  const copyId = `prompt-${prompt.id}`;
                  const isCopied = copiedKey === copyId;

                  return (
                    <article key={prompt.id} className="directory-row directory-row-prompt">
                      <div className="directory-row-main">
                        <div className="directory-zone-line">
                          <span className="directory-zone-code" data-zone="SR-07">
                            Starter Prompt
                          </span>
                          {prompt.recommended && <span>· Recommended first demo</span>}
                        </div>
                        <h3 className="directory-title">{prompt.title}</h3>
                        <p className="directory-desc">Goal: {prompt.targetFirstDemo}</p>
                        <div className="prompt-preview-box">
                          <p className={`prompt-preview-text ${isExpanded ? '' : 'is-clamped'}`}>
                            {prompt.copyPrompt}
                          </p>
                        </div>
                      </div>

                      <div className="directory-actions directory-actions-wrap">
                        <button
                          type="button"
                          className="btn-save-light"
                          aria-expanded={isExpanded}
                          onClick={() => togglePromptExpand(prompt.id)}
                        >
                          {isExpanded ? 'Collapse' : 'Preview full'}
                        </button>
                        <button
                          type="button"
                          className="btn-start-lab"
                          style={{ border: 0 }}
                          onClick={() => onCopy(prompt.copyPrompt, copyId, prompt.title)}
                        >
                          {isCopied ? (
                            <>
                              <Check size={14} aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={14} aria-hidden="true" />
                              <span>Copy prompt</span>
                            </>
                          )}
                        </button>
                        <a
                          href="https://aistudio.google.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-save-light"
                          style={{ textDecoration: 'none' }}
                        >
                          <span>Open AI Studio</span>
                          <ExternalLink size={13} aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {subTab === 'recipes-decks' && (
            <div
              id="codelab-panel-recipes-decks"
              role="tabpanel"
              aria-labelledby="codelab-tab-recipes-decks"
              tabIndex={0}
              style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}
            >
              <div className="codelabs-inline-callout">
                <span>
                  Looking for the 6 Dec 5 speaker slide decks, GitHub repos, and live demos (Aatiz, Vo Tu Duc, Simar Preet Singh, Rashika, Akansha)?
                </span>
                <button
                  type="button"
                  className="inline-text-action"
                  onClick={() => onNavigateView('speakers', undefined, undefined, 'dec5')}
                >
                  Open Dec 5 Speakers &amp; Resources →
                </button>
              </div>

              <div>
                <div className="section-header-row" style={{ marginBottom: '1.25rem' }}>
                  <div>
                    <h2 className="sub-section-heading">3 Official Facilitator Decks</h2>
                    <p style={{ color: 'var(--text-light-secondary)', maxWidth: '64ch' }}>
                      Google Slides companion decks paired with the self-paced LT-05 Cloud Run &amp; Gemma 4 codelabs.
                    </p>
                  </div>
                </div>

                <div className="directory-list">
                  {FACILITATOR_DECKS.map((deck) => (
                    <article key={deck.id} className="directory-row">
                      <div className="directory-row-main">
                        <div className="directory-zone-line">
                          <span className="directory-zone-code" data-zone={deck.zone}>
                            {deck.zone}
                          </span>
                          <span>· Official Facilitator Deck</span>
                        </div>
                        <h3 className="directory-title">{deck.title}</h3>
                        <p className="directory-desc">Paired lab: {deck.pairedLab}</p>
                        <p className="directory-meta-line tabular">
                          {deck.difficulty} · {deck.durationDisplay}
                        </p>
                      </div>

                      <div className="directory-actions">
                        <a
                          href={deck.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-start-lab"
                        >
                          <span>Open Google Slides</span>
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div>
                <div className="section-header-row" style={{ marginBottom: '1.25rem' }}>
                  <div>
                    <h2 className="sub-section-heading">7 Google Builder Recipes</h2>
                    <p style={{ color: 'var(--text-light-secondary)', maxWidth: '64ch' }}>
                      Prompt-first recipes curated at{' '}
                      <a
                        href="https://g.dev/ai/builderrecipes"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--google-blue-accessible)', fontWeight: 700 }}
                      >
                        g.dev/ai/builderrecipes
                      </a>
                      .
                    </p>
                  </div>
                  <a
                    href="https://g.dev/ai/builderrecipes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-dark"
                  >
                    <span>Open Builder Recipes</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>

                <div className="directory-list">
                  {BUILDER_RECIPES.map((recipe) => (
                    <div key={recipe.number} className="directory-row">
                      <div className="directory-row-main">
                        <div className="directory-zone-line">
                          <span className="mono tabular" style={{ color: 'var(--builder-light)' }}>
                            Recipe 0{recipe.number}
                          </span>
                          <span>· {recipe.level}</span>
                        </div>
                        <h3 className="directory-title">{recipe.title}</h3>
                        {recipe.note && <p className="directory-desc">{recipe.note}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
