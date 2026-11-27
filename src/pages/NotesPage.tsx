import { NotesPreview } from '../components/NotesPreview';
import { SingleWindow } from '../components/Window';
import { useLocale } from '../hooks/useLocale';

export function NotesPage() {
  const { copy } = useLocale();
  return <SingleWindow title={copy.notes} tone="blush"><NotesPreview full /></SingleWindow>;
}
