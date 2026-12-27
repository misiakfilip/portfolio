// src/components/GitHubRepos.tsx
// Island (client:visible). Renders a fixed-height skeleton on the server and until the data arrives,
// so the section does not shift the layout; errors (rate limit, network) are shown in the UI.
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Dictionary, Lang } from '../i18n';
import { format } from '../i18n/format';
import { RepoError, languageColor, loadRepos, type Repository, type RepoErrorKind } from '../utils/githubRepos';
import { primaryButton, secondaryButton } from '../utils/ui';
import { RepoModal } from './RepoModal';

interface GitHubReposProps {
  username: string;
  /** Curated repo names (config.pinnedRepos), shown first in the given order. */
  pinned: string[];
  lang: Lang;
  labels: Dictionary['repos'];
}

type LoadState =
  | { status: 'loading' }
  | { status: 'error'; kind: RepoErrorKind }
  | { status: 'ready'; repos: Repository[] };

const PAGE_SIZE = 6;
const CARD_HEIGHT = 'h-64'; // fixed, so skeleton and real cards have identical height
const GRID = 'grid md:grid-cols-2 lg:grid-cols-3 gap-6';

const GitHubRepos = ({ username, pinned, lang, labels }: GitHubReposProps) => {
  const [state, setState] = useState<LoadState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [search, setSearch] = useState('');
  const [languageFilter, setLanguageFilter] = useState('all');
  const [includeForks, setIncludeForks] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<Repository | null>(null);
  // Safari does not focus a button on click, so the dialog could not restore focus itself.
  const opener = useRef<HTMLElement | null>(null);
  const openRepo = (repo: Repository, trigger: HTMLElement) => {
    opener.current = trigger;
    setSelected(repo);
  };
  const closeRepo = () => {
    setSelected(null);
    opener.current?.focus();
  };

  // One request per visit (plus one per explicit retry); aborted on unmount.
  useEffect(() => {
    const controller = new AbortController();
    loadRepos(username, controller.signal).then(
      (repos) => setState({ status: 'ready', repos }),
      (error: unknown) => {
        if (controller.signal.aborted) return;
        setState({ status: 'error', kind: error instanceof RepoError ? error.kind : 'network' });
      },
    );
    return () => controller.abort();
  }, [username, attempt]);

  const repos = state.status === 'ready' ? state.repos : [];
  const hasForks = repos.some((r) => r.fork);

  const pinnedRepos = useMemo(
    () => pinned.map((name) => repos.find((r) => r.name === name)).filter((r): r is Repository => r !== undefined),
    [pinned, repos],
  );
  const languages = useMemo(
    () => [...new Set(repos.map((r) => r.language).filter((l): l is string => l !== null))].sort(),
    [repos],
  );
  const showPinned = pinnedRepos.length > 0 && search === '' && languageFilter === 'all';
  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const pinnedNames = new Set(showPinned ? pinnedRepos.map((r) => r.name) : []);
    return repos.filter(
      (r) =>
        (includeForks || !r.fork) &&
        !pinnedNames.has(r.name) &&
        (languageFilter === 'all' || r.language === languageFilter) &&
        (needle === '' || r.name.toLowerCase().includes(needle) || (r.description ?? '').toLowerCase().includes(needle)),
    );
  }, [repos, pinnedRepos, showPinned, search, languageFilter, includeForks]);

  const retry = () => {
    setState({ status: 'loading' });
    setAttempt((n) => n + 1);
  };

  if (state.status === 'loading') return <ReposSkeleton pinnedCount={pinned.length} labels={labels} />;

  if (state.status === 'error') {
    return (
      <div role="alert" className="max-w-xl py-10">
        <p className="text-lg text-body mb-6">
          {state.kind === 'rate-limit' ? labels.errorRateLimit : labels.errorNetwork}
        </p>
        <button
          type="button"
          onClick={retry}
          className={primaryButton}
        >
          {labels.retry}
        </button>
      </div>
    );
  }

  const dateFormat = new Intl.DateTimeFormat(lang === 'pl' ? 'pl-PL' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div>
      {showPinned && (
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-fg mb-8">{labels.pinnedTitle}</h3>
          <ul className={`${GRID} list-none`}>
            {pinnedRepos.map((repo) => (
              <li key={repo.id}>
                <RepoCard repo={repo} onOpen={openRepo} labels={labels} dateFormat={dateFormat} />
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <h3 className="text-2xl font-bold text-fg mb-6">{labels.allTitle}</h3>

        <div className="mb-4 flex flex-col md:flex-row gap-4 max-w-4xl">
          <div className="flex-1 relative">
            <input
              type="search"
              placeholder={labels.search}
              aria-label={labels.search}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full h-12 px-4 bg-panel border border-line rounded-(--radius-control) text-fg placeholder:text-muted"
            />
          </div>

          <div className="relative">
            <select
              value={languageFilter}
              aria-label={labels.filterByLanguage}
              onChange={(e) => {
                setLanguageFilter(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="h-12 w-full px-4 bg-panel border border-line rounded-(--radius-control) text-fg cursor-pointer"
            >
              <option value="all">{labels.allLanguages}</option>
              {languages.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="h-11 mb-4 flex items-center gap-6 text-muted tabular-nums">
          <p aria-live="polite">{format(labels.found, { count: filtered.length })}</p>
          {hasForks && (
            <label className="flex items-center gap-2 min-h-11 cursor-pointer">
              <input
                type="checkbox"
                checked={includeForks}
                onChange={(e) => setIncludeForks(e.target.checked)}
                className="size-4 accent-btn"
              />
              {labels.includeForks}
            </label>
          )}
        </div>

        {filtered.length === 0 ? (
          <p className="py-12 text-lg text-muted">{labels.noResults}</p>
        ) : (
          <ul className={`${GRID} list-none`}>
            {filtered.slice(0, visibleCount).map((repo) => (
              <li key={repo.id}>
                <RepoCard repo={repo} onOpen={openRepo} labels={labels} dateFormat={dateFormat} />
              </li>
            ))}
          </ul>
        )}

        {filtered.length > visibleCount && (
          <div className="mt-8">
            <button
              type="button"
              onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
              className={secondaryButton}
            >
              {labels.showMore}
            </button>
          </div>
        )}
      </div>

      {selected && (
        <RepoModal username={username} repo={selected} labels={labels} onClose={closeRepo} />
      )}
    </div>
  );
};

interface RepoCardProps {
  repo: Repository;
  onOpen: (repo: Repository, trigger: HTMLElement) => void;
  labels: Dictionary['repos'];
  dateFormat: Intl.DateTimeFormat;
}

const RepoCard = ({ repo, onOpen, labels, dateFormat }: RepoCardProps) => (
  <article
    className={`relative ${CARD_HEIGHT} overflow-hidden bg-card p-6 border border-line hover:border-accent-2 transition-[border-color] has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-accent-2`}
  >
    <h4 className="text-xl font-semibold text-fg mb-3 flex">
      {/* Stretched button: the whole card is clickable and keyboard-operable. */}
      <button
        type="button"
        onClick={(e) => onOpen(repo, e.currentTarget)}
        aria-haspopup="dialog"
        className="truncate text-left cursor-pointer after:absolute after:inset-0 focus-visible:outline-none"
      >
        {repo.name}
      </button>
    </h4>

    <p className="text-body mb-4 line-clamp-2 min-h-12">{repo.description || labels.noDescription}</p>

    <div className="flex flex-wrap items-center gap-x-4 text-sm text-muted tabular-nums mb-2">
      {repo.language && (
        <span className="flex items-center gap-1">
          <span className="size-3" style={{ backgroundColor: languageColor(repo.language) }}></span>
          {repo.language}
        </span>
      )}
      <span>
        {repo.stargazers_count} {labels.stars}
      </span>
      <span>
        {repo.forks_count} {labels.forks}
      </span>
    </div>

    <p className="text-sm text-muted tabular-nums mb-3">
      {labels.updated}: {dateFormat.format(new Date(repo.pushed_at))}
    </p>

    {repo.topics.length > 0 && (
      <p className="text-sm text-muted truncate">{repo.topics.slice(0, 3).join(', ')}</p>
    )}
  </article>
);

/** Placeholder with the same geometry as the loaded state. Also the server-rendered output. */
const ReposSkeleton = ({ pinnedCount, labels }: { pinnedCount: number; labels: Dictionary['repos'] }) => (
  <div aria-busy="true" role="status">
    <span className="sr-only">{labels.loading}</span>
    {pinnedCount > 0 && (
      <div className="mb-16" aria-hidden="true">
        <div className="h-8 mb-8"></div>
        <div className={GRID}>
          {Array.from({ length: pinnedCount }, (_, i) => (
            <div key={i} className={`${CARD_HEIGHT} bg-card border border-line`}></div>
          ))}
        </div>
      </div>
    )}
    <div aria-hidden="true">
      <div className="h-8 mb-6"></div>
      <div className="h-12 mb-4 max-w-4xl bg-card"></div>
      <div className="h-11 mb-4"></div>
      <div className={GRID}>
        {Array.from({ length: PAGE_SIZE }, (_, i) => (
          <div key={i} className={`${CARD_HEIGHT} bg-card border border-line`}></div>
        ))}
      </div>
    </div>
  </div>
);

export default GitHubRepos;
