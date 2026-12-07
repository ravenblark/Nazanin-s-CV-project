import { SingleWindow } from '../components/Window';
import { CopyEmailButton } from '../components/CopyEmailButton';
import { profile } from '../data/profile';
import { useLocale } from '../hooks/useLocale';

export function ContactPage() {
  const { copy } = useLocale();
  return (
    <SingleWindow title={copy.contact} tone="blush">
      <div className="contact-panel">
        <header className="contact-panel-intro">
          <h2>{copy.contactHeadline}</h2>
          <p>{copy.contactIntro}</p>
        </header>

        <section className="contact-card" aria-label={copy.contactEmailLabel}>
          <span className="contact-card-mark" aria-hidden="true">@</span>
          <div className="contact-card-details">
            <div className="contact-card-label-row">
              <span className="contact-card-label">{copy.contactEmailLabel}</span>
              <CopyEmailButton email={profile.email} />
            </div>
            <a className="contact-card-address" href={'mailto:' + profile.email} dir="ltr">{profile.email}</a>
          </div>
          <div className="contact-card-actions">
            <a className="button" href={'mailto:' + profile.email}>{copy.emailMe}</a>
          </div>
        </section>

        <section className="contact-secondary">
          <div>
            <h3>{copy.contactGithubLabel}</h3>
            <p>{copy.contactGithubDescription}</p>
          </div>
          <a className="button button--quiet" href={profile.github} lang="en" dir="ltr">GitHub <span aria-hidden="true">↗</span></a>
        </section>
      </div>
    </SingleWindow>
  );
}
