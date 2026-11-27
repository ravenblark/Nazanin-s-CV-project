import { SingleWindow } from '../components/Window';
import { profile } from '../data/profile';
import { useLocale } from '../hooks/useLocale';

export function ContactPage() {
  const { copy } = useLocale();
  return (
    <SingleWindow title={copy.contact} tone="blush">
      <p>{copy.contactIntro}</p>
      <div className="contact-links">
        <a className="button" href={'mailto:' + profile.email}>{copy.emailMe}</a>
        <a className="button button--quiet" href={profile.github} lang="en" dir="ltr">GitHub</a>
      </div>
    </SingleWindow>
  );
}
