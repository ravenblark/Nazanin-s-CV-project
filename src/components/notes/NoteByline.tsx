import { Link } from '@tanstack/react-router';
import { useLocale } from '../../hooks/useLocale';

export function NoteByline() {
  const { copy } = useLocale();

  return (
    <span>
      {copy.by}{' '}
      <Link className="text-link" to="/team/nazanin">{copy.shortName}</Link>
    </span>
  );
}
