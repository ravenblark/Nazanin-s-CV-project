import { Link } from '@tanstack/react-router';
import { useLocale } from '../hooks/useLocale';

export function NotesPreview({ showAll = false }: { showAll?: boolean }) {
  const { copy } = useLocale();
  const notes = [
    { slug: 'bilingual-site', title: copy.bilingualSiteTitle },
    { slug: 'tanstack-router', title: copy.routerArticleTitle },
    { slug: 'website-building-challenges', title: copy.websiteChallengesTitle },
  ];
  const visibleNotes = showAll ? notes : notes.slice(0, 1);

  return (
    <>
      <p className="note-status">{copy.notesPreview}</p>
      <ul className="note-list">
        {visibleNotes.map(note => (
          <li key={note.slug}>
            <Link to="/blog/$slug" params={{ slug: note.slug }} className="text-link">{note.title}</Link>
          </li>
        ))}
      </ul>
      <Link to="/blog" className="text-link">{copy.openNotes}</Link>
    </>
  );
}
