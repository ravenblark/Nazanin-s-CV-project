import { Link } from '@tanstack/react-router';
import { SingleWindow } from '../components/Window';
import { useLocale } from '../hooks/useLocale';

export function ProfilePage() {
  const { copy } = useLocale();
  return (
    <SingleWindow title={copy.myProfile}>
      <h3>{copy.name}</h3>
      <p>{copy.soloIntro}</p>
      <Link to="/team/nazanin" className="button">{copy.viewCv}</Link>
    </SingleWindow>
  );
}
