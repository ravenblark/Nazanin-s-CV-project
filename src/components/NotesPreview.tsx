import { Link } from '@tanstack/react-router';
import { useLocale } from '../hooks/useLocale';

export function NotesPreview() {
  const { copy } = useLocale();
  return (
    <>
      <p className="note-status">{copy.notesPreview}</p>
      <ul className="note-list">
        <li><Link to="/blog/$slug" params={{ slug: 'tanstack-router' }} className="text-link">{copy.routerArticleTitle}</Link></li>
      </ul>
      <Link to="/blog" className="text-link">{copy.openNotes}</Link>
    </>
  );
}
