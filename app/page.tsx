'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

type Repository = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
};

type LoadState = 'loading' | 'ready' | 'empty' | 'error' | 'rate-limit';

const PROFILE_URL = 'https://github.com/bagasraja';
const REPOSITORIES_URL =
  'https://api.github.com/users/bagasraja/repos?per_page=100&sort=updated';

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(date)
    .toUpperCase();
}

function isRepositoryList(value: unknown): value is Repository[] {
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'number' &&
        typeof item.name === 'string' &&
        typeof item.html_url === 'string' &&
        typeof item.updated_at === 'string',
    )
  );
}

export default function HomePage() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [state, setState] = useState<LoadState>('loading');
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('all');
  const queryRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepositories() {
      try {
        const response = await fetch(REPOSITORIES_URL, {
          headers: { Accept: 'application/vnd.github+json' },
          cache: 'no-store',
          signal: controller.signal,
        });

        if (response.status === 403 || response.status === 429) {
          setState('rate-limit');
          return;
        }
        if (!response.ok) {
          setState('error');
          return;
        }

        const payload: unknown = await response.json();
        if (!isRepositoryList(payload)) {
          setState('error');
          return;
        }

        setRepositories(payload);
        setState(payload.length ? 'ready' : 'empty');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setState('error');
      }
    }

    void loadRepositories();
    return () => controller.abort();
  }, []);

  const languages = useMemo(
    () =>
      Array.from(
        new Set(
          repositories
            .map((repository) => repository.language)
            .filter((item): item is string => Boolean(item)),
        ),
      ).sort((a, b) => a.localeCompare(b)),
    [repositories],
  );

  useEffect(() => {
    function handleSearchShortcut(event: KeyboardEvent) {
      if (
        event.key === '/' &&
        !event.metaKey && !event.ctrlKey && !event.altKey &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement) &&
        !(event.target instanceof HTMLSelectElement) &&
        !(event.target instanceof HTMLElement && event.target.isContentEditable)
      ) {
        event.preventDefault();
        queryRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleSearchShortcut);
    return () => window.removeEventListener('keydown', handleSearchShortcut);
  }, []);

  const visibleRepositories = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return repositories.filter((repository) => {
      const matchesLanguage = language === 'all' || repository.language === language;
      const searchable = `${repository.name} ${repository.description ?? ''} ${repository.language ?? ''}`.toLocaleLowerCase();
      return matchesLanguage && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [language, query, repositories]);

  return (
    <main className="page-shell">
      <a className="skip-link" href="#repository-index">
        Skip to repositories
      </a>

      <header className="topline">
        <a className="wordmark" href="#top" aria-label="bagasraja home">
          <span className="wordmark-signal" aria-hidden="true" />
          <span>bagasraja</span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          <a className="nav-current" href="#repository-index" aria-current="page">
            Repository index
          </a>
          <a className="profile-link" href={PROFILE_URL} target="_blank" rel="noreferrer">
            GitHub profile <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="index-board" id="top" aria-labelledby="page-title">
        <div className="board-intro">
          <div className="intro-copy">
            <p className="intro-stamp"><span>PUBLIC WORKS</span><span>GITHUB / 01</span></p>
            <h1 id="page-title">Developer <span>&amp;</span><br className="desktop-break" /> builder.</h1>
            <p className="intro-note">
              A live index of public repositories. Each entry opens at its source.
            </p>
          </div>
          <a className="profile-plaque" href={PROFILE_URL} target="_blank" rel="noreferrer">
            <span className="plaque-label">SOURCE PROFILE</span>
            <span className="plaque-name">@bagasraja</span>
            <span className="plaque-action">Open on GitHub <span aria-hidden="true">↗</span></span>
          </a>
        </div>

        <div className="board-frame" id="repository-index">
          <div className="board-heading">
            <h2>Public repositories</h2>
            <div className="board-status" aria-live="polite">
              <span className={`status-lamp ${state === 'ready' || state === 'empty' ? 'is-live' : state === 'loading' ? 'is-loading' : 'is-offline'}`} aria-hidden="true" />
              <span>{state === 'loading' ? 'CONNECTING TO GITHUB' : state === 'ready' || state === 'empty' ? 'PUBLIC INDEX · UPDATED LIVE' : state === 'rate-limit' ? 'API LIMIT REACHED' : 'SOURCE UNAVAILABLE'}</span>
            </div>
          </div>

          <div className="table-head" aria-hidden="true">
            <span className="column-marker">NO.</span>
            <span>REPOSITORY</span>
            <span className="language-column">LANGUAGE</span>
            <span className="updated-column">UPDATED</span>
            <span className="open-column">SOURCE</span>
          </div>

          {state === 'loading' && (
            <div className="loading-rows" role="status" aria-label="Loading public repositories">
              {Array.from({ length: 5 }, (_, index) => (
                <div className="loading-row" key={index}>
                  <span className="loading-cell loading-index" />
                  <span className="loading-cell loading-name" />
                  <span className="loading-cell loading-meta" />
                  <span className="loading-cell loading-meta updated-column" />
                  <span className="loading-cell loading-open" />
                </div>
              ))}
              <span className="sr-only">Loading public repositories from GitHub.</span>
            </div>
          )}

          {(state === 'rate-limit' || state === 'error') && (
            <div className="message-row" role="status">
              <span className="message-code">{state === 'rate-limit' ? '429' : '—'}</span>
              <div>
                <p className="message-title">
                  {state === 'rate-limit' ? 'The GitHub API is taking a breather.' : 'The index could not connect to GitHub.'}
                </p>
                <p className="message-copy">
                  {state === 'rate-limit'
                    ? 'The public API limit may have been reached. Open the profile for the current repository list.'
                    : 'Check your connection or open the profile directly to browse public repositories.'}
                </p>
              </div>
              <a className="message-link" href={PROFILE_URL} target="_blank" rel="noreferrer">
                Open profile <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}

          {state === 'empty' && (
            <div className="message-row" role="status">
              <span className="message-code">00</span>
              <div>
                <p className="message-title">No public repositories in this response.</p>
                <p className="message-copy">The profile remains available for the current public index.</p>
              </div>
              <a className="message-link" href={PROFILE_URL} target="_blank" rel="noreferrer">
                Open profile <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}

          {state === 'ready' && visibleRepositories.length === 0 && (
            <div className="message-row" role="status">
              <span className="message-code">00</span>
              <div>
                <p className="message-title">No matching repositories.</p>
                <p className="message-copy">Change the search or language filter to see more entries.</p>
              </div>
              <button className="message-link reset-button" type="button" onClick={() => { setQuery(''); setLanguage('all'); }}>
                Clear filters <span aria-hidden="true">↗</span>
              </button>
            </div>
          )}

          {state === 'ready' && visibleRepositories.map((repository, index) => (
            <a
              className="repository-row"
              href={repository.html_url}
              target="_blank"
              rel="noreferrer"
              key={repository.id}
              style={{ animationDelay: `${Math.min(index, 10) * 36}ms` }}
            >
              <span className="row-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span className="repository-name-block">
                <span className="repository-name">{repository.name}</span>
                {repository.description && <span className="repository-description">{repository.description}</span>}
                {(repository.fork || repository.archived) && (
                  <span className="repository-tags">
                    {repository.fork && <span>FORK</span>}
                    {repository.archived && <span>ARCHIVED</span>}
                  </span>
                )}
              </span>
              <span className="repository-language">
                {repository.language ? <><span className="language-dot" aria-hidden="true" />{repository.language}</> : <span className="muted-value">—</span>}
              </span>
              <time className="repository-date" dateTime={repository.updated_at}>{formatDate(repository.updated_at)}</time>
              <span className="repository-open"><span className="open-word">OPEN</span><span className="open-arrow" aria-hidden="true">↗</span></span>
            </a>
          ))}

          <div className="board-bottomline">
            <span>{state === 'ready' ? `${visibleRepositories.length} OF ${repositories.length} REPOSITORIES` : 'SOURCE · API.GITHUB.COM'}</span>
            <span>PUBLIC DATA · NO SIGN-IN REQUIRED</span>
          </div>
        </div>

        <div className="index-tools" aria-label="Repository search and filters">
          <label className="search-control">
            <span className="sr-only">Search repositories</span>
            <svg aria-hidden="true" viewBox="0 0 20 20" focusable="false"><circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 4 4" /></svg>
            <input
              type="search"
              ref={queryRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a repository"
              autoComplete="off"
            />
            <kbd>/</kbd>
          </label>
          <label className="filter-control">
            <span>LANGUAGE</span>
            <select value={language} onChange={(event) => setLanguage(event.target.value)} disabled={!languages.length}>
              <option value="all">All languages</option>
              {languages.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <a className="all-source-link" href={`${PROFILE_URL}?tab=repositories`} target="_blank" rel="noreferrer">
            All repositories on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer className="page-footer">
        <span>PUBLIC REPOSITORY INDEX</span>
        <span>DATA FROM <a href="https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user" target="_blank" rel="noreferrer">GITHUB’S PUBLIC API</a></span>
        <a href={PROFILE_URL} target="_blank" rel="noreferrer">BROWSE THE PROFILE <span aria-hidden="true">↗</span></a>
      </footer>
    </main>
  );
}
