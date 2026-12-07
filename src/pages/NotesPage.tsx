import { Link } from '@tanstack/react-router';
import { SingleWindow } from '../components/Window';
import { useLocale } from '../hooks/useLocale';

export function NotesPage() {
  const { copy } = useLocale();
  return (
    <SingleWindow title={copy.notes} tone="blush" wide>
      <section className="notes-index" aria-label={copy.notes}>
        <p className="notes-index-intro">{copy.notesOverview}</p>
        <ul className="notes-index-list">
          <li>
            <Link
              to="/blog/$slug"
              params={{ slug: 'tanstack-router' }}
              className="note-index-card note-index-card--published"
            >
              <span className="note-index-number" aria-hidden="true">01</span>
              <span className="note-index-copy">
                <span className="note-index-status">{copy.routerArticleDate} <span aria-hidden="true">·</span> {copy.routerArticleReadingTime}</span>
                <span className="note-index-title">{copy.routerArticleTitle}</span>
                <span className="note-index-summary">{copy.routerArticleSummary}</span>
                <span className="note-index-action">{copy.readArticle} <span aria-hidden="true">↗</span></span>
              </span>
            </Link>
          </li>
          <li>
            <Link
              to="/blog/$slug"
              params={{ slug: 'website-building-challenges' }}
              className="note-index-card note-index-card--published"
            >
              <span className="note-index-number" aria-hidden="true">02</span>
              <span className="note-index-copy">
                <span className="note-index-status">{copy.websiteChallengesDate} <span aria-hidden="true">·</span> {copy.websiteChallengesReadingTime}</span>
                <span className="note-index-title">{copy.websiteChallengesTitle}</span>
                <span className="note-index-summary">{copy.websiteChallengesSummary}</span>
                <span className="note-index-action">{copy.readArticle} <span aria-hidden="true">↗</span></span>
              </span>
            </Link>
          </li>
          <li>
            <Link
              to="/blog/$slug"
              params={{ slug: 'bilingual-site' }}
              className="note-index-card note-index-card--published"
            >
              <span className="note-index-number" aria-hidden="true">03</span>
              <span className="note-index-copy">
                <span className="note-index-status">{copy.bilingualSiteDate} <span aria-hidden="true">·</span> {copy.bilingualSiteReadingTime}</span>
                <span className="note-index-title">{copy.bilingualSiteTitle}</span>
                <span className="note-index-summary">{copy.bilingualSiteSummary}</span>
                <span className="note-index-action">{copy.readArticle} <span aria-hidden="true">↗</span></span>
              </span>
            </Link>
          </li>
        </ul>
      </section>
    </SingleWindow>
  );
}
