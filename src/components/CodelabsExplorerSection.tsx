import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Presentation,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  BUILDER_RECIPES,
  CODELABS,
  FACILITATOR_DECKS,
  LOCAL_STARTER_PROMPTS,
  START_HERE_IDS,
  VIBE_CODE_PICK,
} from '../data/codelabs';
import type { DurationBucket, RoleId } from '../data/types';

interface CodelabsExplorerSectionProps {
  activeRole: RoleId;
  savedIds: string[];
  onToggleSave: (id: string, title: string) => void;
  showSavedOnly: boolean;
  onSetShowSavedOnly: (val: boolean) => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string, label: string) => void;
}

const ZONE_LIGHT_TAG: Record<string, string> = {
  'LT-04': 'tag-lt04-light',
  'LT-05': 'tag-lt05-light',
  'LT-06': 'tag-lt06-light',
};

const INITIAL_VISIBLE_COUNT = 9;

function requiresAntigravityIde(title: string, description: string): boolean {
  const combined = `${title} ${description}`.toLowerCase();
  return combined.includes('antigravity');
}

export function CodelabsExplorerSection({
  activeRole,
  savedIds,
  onToggleSave,
  showSavedOnly,
  onSetShowSavedOnly,
  copiedKey,
  onCopy,
}: CodelabsExplorerSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [zoneFilter, setZoneFilter] = useState<'ALL' | 'LT-04' | 'LT-05' | 'LT-06'>('ALL');
  const [audienceFilter, setAudienceFilter] = useState<'ALL' | 'BUILDER' | 'DEVELOPER'>('ALL');
  const [durationFilter, setDurationFilter] = useState<'ALL' | DurationBucket>('ALL');
  const [creditsOnly, setCreditsOnly] = useState(false);
  const [builderShowAll, setBuilderShowAll] = useState(false);
  const [expandedList, setExpandedList] = useState(false);
  const [expandedPrompts, setExpandedPrompts] = useState<Record<string, boolean>>({});

  const startHereLabs = useMemo(
    () =>
      START_HERE_IDS.map((id) => CODELABS.find((lab) => lab.id === id)).filter(
        (lab): lab is NonNullable<typeof lab> => Boolean(lab),
      ),
    [],
  );

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    zoneFilter !== 'ALL' ||
    audienceFilter !== 'ALL' ||
    durationFilter !== 'ALL' ||
    creditsOnly ||
    showSavedOnly;

  const isBuilderDefaultSubset =
    activeRole === 'builder' && !hasActiveFilters && !builderShowAll;

  useEffect(() => {
    setExpandedList(false);
  }, [activeRole, searchQuery, zoneFilter, audienceFilter, durationFilter, creditsOnly, showSavedOnly, builderShowAll]);

  const filteredCodelabs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CODELABS.filter((lab) => {
      if (isBuilderDefaultSubset && !lab.builderFriendly) return false;
      if (zoneFilter !== 'ALL' && lab.zone !== zoneFilter) return false;
      if (audienceFilter === 'BUILDER' && !lab.builderFriendly) return false;
      if (audienceFilter === 'DEVELOPER' && lab.builderFriendly) return false;
      if (durationFilter !== 'ALL' && lab.durationBucket !== durationFilter) return false;
      if (creditsOnly && !lab.credits) return false;
      if (showSavedOnly && !savedIds.includes(lab.id)) return false;

      if (q) {
        const haystack =
          `${lab.title} ${lab.description} ${lab.zone} ${lab.zoneLabel} ${lab.category} ${lab.difficulty}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    isBuilderDefaultSubset,
    searchQuery,
    zoneFilter,
    audienceFilter,
    durationFilter,
    creditsOnly,
    showSavedOnly,
    savedIds,
  ]);

  const visibleCodelabs = expandedList
    ? filteredCodelabs
    : filteredCodelabs.slice(0, INITIAL_VISIBLE_COUNT);

  const hiddenCount = Math.max(0, filteredCodelabs.length - INITIAL_VISIBLE_COUNT);

  const resetAllFilters = () => {
    setSearchQuery('');
    setZoneFilter('ALL');
    setAudienceFilter('ALL');
    setDurationFilter('ALL');
    setCreditsOnly(false);
    onSetShowSavedOnly(false);
    setBuilderShowAll(false);
  };

  const togglePromptPreview = (promptId: string) => {
    setExpandedPrompts((prev) => ({ ...prev, [promptId]: !prev[promptId] }));
  };

  const vibeSaved = savedIds.includes(VIBE_CODE_PICK.id);

  return (
    <section id="start-here" className="band-light light-band" aria-labelledby="start-here-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="start-here-heading" className="section-title">
            Start Here (15–30 min) &amp; Local Starter Prompts
          </h2>
          <p className="section-lead">
            New to Buildathons or short on setup time? Begin in Chrome with Pick #1 (no coding or installs), copy a local Nepal starter prompt into Google AI Studio, or browse the 51-codelab catalog below.
          </p>
        </div>

        {/* Start Here Pick #1 + 3 Zone Quickest Picks */}
        <div className="start-here-grid">
          <article
            className="start-card"
            style={{ borderColor: '#d97706', boxShadow: '0 0 0 1px rgba(217, 119, 6, 0.22)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="tag-pill tag-lt06-light mono">
                {VIBE_CODE_PICK.zone} — {VIBE_CODE_PICK.durationDisplay}
              </span>
              <span className="tag-pill tag-builder-light">{VIBE_CODE_PICK.badgeLabel}</span>
            </div>

            <h3 style={{ fontSize: '1.14rem', color: 'var(--text-light-primary)' }}>
              {VIBE_CODE_PICK.title}
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-light-secondary)' }}>
              {VIBE_CODE_PICK.description}
            </p>

            <div style={{ marginTop: 'auto', paddingTop: '0.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <a
                href={VIBE_CODE_PICK.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary-blue"
                style={{ flex: '1 1 auto' }}
              >
                Open Lab in Chrome
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn btn-secondary-light"
                aria-pressed={vibeSaved}
                onClick={() => onToggleSave(VIBE_CODE_PICK.id, VIBE_CODE_PICK.title)}
              >
                {vibeSaved ? <Check size={15} aria-hidden="true" /> : <Bookmark size={15} aria-hidden="true" />}
                {vibeSaved ? 'Saved' : 'Save'}
              </button>
            </div>
          </article>

          {startHereLabs.map((lab) => {
            const isSaved = savedIds.includes(lab.id);
            const needsAntigravity = requiresAntigravityIde(lab.title, lab.description);
            return (
              <article key={lab.id} className="start-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className={`tag-pill ${ZONE_LIGHT_TAG[lab.zone]} mono`}>
                    {lab.zone} — {lab.durationDisplay}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {needsAntigravity ? (
                      <span className="meta-badge-light meta-badge-ide">Requires Antigravity IDE</span>
                    ) : (
                      <span className="tag-pill tag-builder-light">Quickest Pick</span>
                    )}
                  </div>
                </div>

                <h3 style={{ fontSize: '1.12rem', color: 'var(--text-light-primary)' }}>{lab.title}</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-light-secondary)' }}>
                  {lab.description}
                </p>

                <div style={{ marginTop: 'auto', paddingTop: '0.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <a
                    href={lab.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary-blue"
                    style={{ flex: '1 1 auto' }}
                  >
                    Open Lab
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="btn btn-secondary-light"
                    aria-pressed={isSaved}
                    onClick={() => onToggleSave(lab.id, lab.title)}
                  >
                    {isSaved ? <Check size={15} aria-hidden="true" /> : <Bookmark size={15} aria-hidden="true" />}
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* 6 Local Nepal Starter Prompts */}
        <div id="starter-prompts" style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>
            6 Local Nepal &amp; Campus Starter Prompts
          </h3>
          <p style={{ color: 'var(--text-light-secondary)', marginBottom: '1rem' }}>
            Preview any starter prompt below, then copy it into Google AI Studio (<span className="mono" translate="no">ai.studio/build</span>) or Google Stitch to produce a working first demo in under 15 minutes.
          </p>

          <div className="prompts-grid">
            {LOCAL_STARTER_PROMPTS.map((prompt) => {
              const isCopied = copiedKey === prompt.id;
              const isExpanded = Boolean(expandedPrompts[prompt.id]);
              return (
                <article
                  key={prompt.id}
                  className={`prompt-card ${prompt.recommended ? 'prompt-card--recommended' : ''}`}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <h4 style={{ fontSize: '1.05rem', color: 'var(--text-light-primary)' }}>
                      {prompt.title}
                    </h4>
                    {prompt.recommended && (
                      <span className="tag-pill tag-builder-light">Recommended Start</span>
                    )}
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-light-secondary)' }}>
                    <strong>First demo:</strong> {prompt.targetFirstDemo}
                  </p>

                  <div className="prompt-preview-box">
                    <div
                      className={isExpanded ? '' : 'prompt-preview-text--clamped'}
                    >
                      {prompt.copyPrompt}
                    </div>
                    <button
                      type="button"
                      className="prompt-preview-toggle"
                      aria-expanded={isExpanded}
                      onClick={() => togglePromptPreview(prompt.id)}
                    >
                      {isExpanded ? (
                        <>
                          Hide full prompt
                          <ChevronUp size={15} aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          Preview full prompt
                          <ChevronDown size={15} aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    className="copy-light-btn"
                    onClick={() => onCopy(prompt.copyPrompt, prompt.id, `${prompt.title} prompt`)}
                  >
                    {isCopied ? (
                      <>
                        <Check size={15} aria-hidden="true" />
                        Prompt Copied
                      </>
                    ) : (
                      <>
                        <Copy size={15} aria-hidden="true" />
                        Copy Starter Prompt
                      </>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        </div>

        {/* 7 Builder Recipes + Handbook */}
        <div className="recipes-strip">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
            <div>
              <h3 style={{ fontSize: '1.2rem' }}>
                <Sparkles size={17} style={{ display: 'inline', verticalAlign: '-3px', marginRight: '6px', color: '#b45309' }} aria-hidden="true" />
                7 Official Builder Recipes &amp; Vibe Coding Handbook
              </h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-light-secondary)', marginTop: '0.25rem' }}>
                Pre-tested prompt recipes plus a simple 6-part prompt formula (who the AI is, your goal, local context, AI feature, look &amp; feel, and layout).
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <a
                href="https://g.dev/ai/builderrecipes"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary-amber"
              >
                7 Builder Recipes
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a
                href="https://g.dev/ai/vibecode-np"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary-light"
              >
                <BookOpen size={14} aria-hidden="true" />
                Vibe Coding Handbook
              </a>
            </div>
          </div>

          <div className="recipes-chips">
            {BUILDER_RECIPES.map((recipe) => (
              <span key={recipe.number} className="recipe-pill">
                <strong>#{recipe.number}</strong> {recipe.title} ({recipe.level}
                {recipe.note ? `, ${recipe.note}` : ''})
              </span>
            ))}
          </div>
        </div>

        {/* Full 51 Codelabs Explorer */}
        <div id="codelabs" style={{ paddingTop: '0.5rem' }}>
          <div className="section-header" style={{ marginBottom: '1.25rem' }}>
            <h2 className="section-title">
              Explore All 51 Codelabs
            </h2>
            <p className="section-lead">
              Filter by Build Zone, Builder-friendliness, time budget, or Cloud credits—and save sessions or labs to your personal Buildathon shortlist stored in this browser.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="explorer-controls">
            <div className="search-row">
              <div className="search-field-wrap">
                <label htmlFor="codelab-search" className="search-label">
                  Search all 51 codelabs by topic, tool, or room (e.g. MCP, Flutter, Cloud Run, Beginner)
                </label>
                <input
                  id="codelab-search"
                  type="search"
                  autoComplete="off"
                  className="search-input"
                  placeholder="Type ADK, AI Studio, Firestore, BigQuery, Ollama…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn btn-secondary-light"
                  onClick={resetAllFilters}
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  Reset filters
                </button>
              )}
            </div>

            <div className="filter-groups" role="group" aria-label="Filter by Build Zone">
              {(['ALL', 'LT-04', 'LT-05', 'LT-06'] as const).map((zone) => (
                <button
                  key={zone}
                  type="button"
                  className="filter-chip"
                  aria-pressed={zoneFilter === zone}
                  onClick={() => setZoneFilter(zone)}
                >
                  {zone === 'ALL'
                    ? 'All Build Zones'
                    : zone === 'LT-04'
                      ? 'LT-04 (Agentic AI)'
                      : zone === 'LT-05'
                        ? 'LT-05 (Cloud & Product)'
                        : 'LT-06 (Web & Mobile)'}
                </button>
              ))}
            </div>

            <div className="filter-groups" role="group" aria-label="Filter by audience, duration, credits, and saved shortlist">
              <button
                type="button"
                className="filter-chip"
                aria-pressed={audienceFilter === 'BUILDER'}
                onClick={() =>
                  setAudienceFilter((prev) => (prev === 'BUILDER' ? 'ALL' : 'BUILDER'))
                }
              >
                Builder-friendly
              </button>
              <button
                type="button"
                className="filter-chip"
                aria-pressed={audienceFilter === 'DEVELOPER'}
                onClick={() =>
                  setAudienceFilter((prev) => (prev === 'DEVELOPER' ? 'ALL' : 'DEVELOPER'))
                }
              >
                Developer-focused
              </button>
              <button
                type="button"
                className="filter-chip"
                aria-pressed={durationFilter === 'quick'}
                onClick={() =>
                  setDurationFilter((prev) => (prev === 'quick' ? 'ALL' : 'quick'))
                }
              >
                &le; 30 min
              </button>
              <button
                type="button"
                className="filter-chip"
                aria-pressed={durationFilter === 'medium'}
                onClick={() =>
                  setDurationFilter((prev) => (prev === 'medium' ? 'ALL' : 'medium'))
                }
              >
                30–60 min
              </button>
              <button
                type="button"
                className="filter-chip"
                aria-pressed={durationFilter === 'deep'}
                onClick={() =>
                  setDurationFilter((prev) => (prev === 'deep' ? 'ALL' : 'deep'))
                }
              >
                Deep Dive (&gt; 60m)
              </button>
              <button
                type="button"
                className="filter-chip"
                aria-pressed={creditsOnly}
                onClick={() => setCreditsOnly((prev) => !prev)}
              >
                Cloud Credits
              </button>
              <button
                type="button"
                className="filter-chip filter-chip--saved"
                aria-pressed={showSavedOnly}
                onClick={() => onSetShowSavedOnly(!showSavedOnly)}
              >
                <Bookmark size={14} aria-hidden="true" />
                Saved only ({savedIds.length})
              </button>
            </div>
          </div>

          <div className="explorer-status-bar">
            <div aria-live="polite" className="tabular">
              Showing <strong>{visibleCodelabs.length}</strong> of <strong>{filteredCodelabs.length}</strong> matching labs ({CODELABS.length} total)
              {showSavedOnly ? ' (shortlist)' : ''}
            </div>

            {activeRole === 'builder' && !hasActiveFilters && (
              <button
                type="button"
                className="filter-chip"
                aria-pressed={!builderShowAll}
                onClick={() => setBuilderShowAll((prev) => !prev)}
              >
                {builderShowAll
                  ? 'Showing all 51 — Switch to Builder-friendly labs'
                  : 'Showing Builder-friendly labs — Show all 51'}
              </button>
            )}
          </div>

          {filteredCodelabs.length === 0 ? (
            <div className="empty-state-box">
              <h3 style={{ fontSize: '1.2rem' }}>No codelabs match your current filters</h3>
              <p style={{ color: 'var(--text-light-secondary)', maxWidth: '48ch' }}>
                {showSavedOnly && savedIds.length === 0
                  ? 'Your Buildathon Plan shortlist is empty right now. Tap "Save" on any codelab or parallel session to pin it here.'
                  : 'Try clearing one or more filter chips or searching a broader keyword like Gemini, ADK, or Studio.'}
              </p>
              <button
                type="button"
                className="btn btn-primary-blue"
                onClick={resetAllFilters}
              >
                <RotateCcw size={15} aria-hidden="true" />
                Reset all filters
              </button>
            </div>
          ) : (
            <>
              <div className="codelabs-grid">
                {visibleCodelabs.map((lab) => {
                  const isSaved = savedIds.includes(lab.id);
                  const needsAntigravity = requiresAntigravityIde(lab.title, lab.description);
                  return (
                    <article key={lab.id} className="codelab-card">
                      <div className="codelab-card-top">
                        <span className={`tag-pill ${ZONE_LIGHT_TAG[lab.zone]} mono`}>
                          {lab.zone}
                        </span>
                        <span
                          className={`tag-pill ${
                            lab.builderFriendly ? 'tag-builder-light' : 'tag-developer-light'
                          }`}
                        >
                          {lab.builderFriendly ? 'Builder-friendly' : 'Developer'}
                        </span>
                      </div>

                      <h3 className="codelab-title">{lab.title}</h3>
                      <p className="codelab-desc">{lab.description}</p>

                      <div className="codelab-meta-row">
                        <span className="meta-badge-light">{lab.difficulty}</span>
                        <span className="meta-badge-light mono tabular">{lab.durationDisplay}</span>
                        {lab.credits && (
                          <span className="meta-badge-light meta-badge-credits">Cloud Credits</span>
                        )}
                        {needsAntigravity && (
                          <span className="meta-badge-light meta-badge-ide">Requires Antigravity IDE</span>
                        )}
                      </div>

                      <div className="codelab-card-actions">
                        <a
                          href={lab.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary-blue"
                          style={{ padding: '0.5rem 0.95rem', fontSize: '0.86rem' }}
                        >
                          Start Lab
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          className="btn btn-secondary-light"
                          style={{ padding: '0.5rem 0.9rem', fontSize: '0.86rem' }}
                          aria-pressed={isSaved}
                          aria-label={isSaved ? `Remove ${lab.title} from shortlist` : `Save ${lab.title} to shortlist`}
                          onClick={() => onToggleSave(lab.id, lab.title)}
                        >
                          {isSaved ? <Check size={14} aria-hidden="true" /> : <Bookmark size={14} aria-hidden="true" />}
                          {isSaved ? 'Saved' : 'Save'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {filteredCodelabs.length > INITIAL_VISIBLE_COUNT && (
                <div style={{ marginTop: '1.35rem', display: 'flex', justifyContent: 'center' }}>
                  <button
                    type="button"
                    className="btn btn-secondary-light"
                    onClick={() => setExpandedList((prev) => !prev)}
                  >
                    {expandedList
                      ? `Show fewer codelabs (top ${INITIAL_VISIBLE_COUNT})`
                      : `Show all matching codelabs (${hiddenCount} more)`}
                  </button>
                </div>
              )}
            </>
          )}

          {/* 3 Official Facilitator Decks moved below Start Here, Starter Prompts, and Explorer */}
          <div
            className="decks-drawer"
            role="region"
            aria-labelledby="facilitator-decks-heading"
            style={{ marginTop: '2.25rem', marginBottom: 0 }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
              <h3 id="facilitator-decks-heading" style={{ fontSize: '1.2rem' }}>
                <Presentation size={18} style={{ display: 'inline', verticalAlign: '-3px', marginRight: '8px', color: 'var(--builder-dark)' }} aria-hidden="true" />
                For Mentors &amp; Deep-Dive Learners: 3 Official Facilitator Decks
              </h3>
              <span className="tag-pill tag-lt05-dark">Intermediate / Advanced (~70 min)</span>
            </div>

            <div className="decks-grid">
              {FACILITATOR_DECKS.map((deck) => (
                <article key={deck.id} className="deck-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.4rem', flexWrap: 'wrap' }}>
                    <span className="tag-pill tag-lt05-dark mono">{deck.zone}</span>
                    <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-dark-muted)' }}>
                      {deck.difficulty} ({deck.durationDisplay})
                    </span>
                  </div>
                  <h4 style={{ fontSize: '1.02rem', color: 'var(--text-dark-primary)' }}>{deck.title}</h4>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-dark-secondary)' }}>
                    Paired lab: {deck.pairedLab}
                  </p>
                  <a
                    href={deck.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary-dark"
                    style={{ marginTop: 'auto', fontSize: '0.85rem' }}
                  >
                    Open Google Slides
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
