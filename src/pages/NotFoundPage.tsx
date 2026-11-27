import { Link } from '@tanstack/react-router';
import { SingleWindow } from '../components/Window';
import { useLocale } from '../hooks/useLocale';

export function NotFoundPage() {
  const { copy } = useLocale();
  return (
    <SingleWindow title={copy.notFound}>
      <p>{copy.missingAddress}</p>
      <Link to="/" className="button">{copy.returnHome}</Link>
    </SingleWindow>
  );
}
