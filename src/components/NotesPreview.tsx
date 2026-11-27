import { Link } from '@tanstack/react-router';
import { useLocale } from '../hooks/useLocale';

export function NotesPreview({ full = false }: { full?: boolean }) {
  const { copy } = useLocale();
  return (
    <>
      <p className="note-status">{full ? copy.notesOverview : copy.notesPreview}</p>
      <ul className="note-list">
        {copy.draftTopics.slice(0, full ? undefined : 2).map(topic => <li key={topic}>{topic}</li>)}
      </ul>
      {!full && <Link to="/blog" className="text-link">{copy.openNotes}</Link>}
    </>
  );
}
