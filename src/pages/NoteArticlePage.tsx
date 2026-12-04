import { getRouteApi, Link } from '@tanstack/react-router';
import { TanstackRouterArticle } from '../components/notes/TanstackRouterArticle';
import { WebsiteChallengesArticle } from '../components/notes/WebsiteChallengesArticle';
import { SingleWindow } from '../components/Window';
import { useLocale } from '../hooks/useLocale';
import { NotFoundPage } from './NotFoundPage';

const noteRoute = getRouteApi('/blog/$slug');

export function NoteArticlePage() {
  const { copy } = useLocale();
  const { slug } = noteRoute.useParams();
  if (slug === 'website-building-challenges') {
    return (
      <SingleWindow title={copy.websiteChallengesArticle.title} tone="blush" wide>
        <div className="note-back-link"><Link to="/blog">← {copy.notes}</Link></div>
        <WebsiteChallengesArticle />
      </SingleWindow>
    );
  }
  if (slug !== 'tanstack-router') return <NotFoundPage />;

  return (
    <SingleWindow title={copy.routerArticle.title} tone="blush" wide>
      <div className="note-back-link"><Link to="/blog">← {copy.notes}</Link></div>
      <TanstackRouterArticle />
    </SingleWindow>
  );
}
