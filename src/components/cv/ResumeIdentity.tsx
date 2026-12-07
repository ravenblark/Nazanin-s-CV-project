import { profile } from '../../data/profile';
import { AvailabilityStatus } from '../AvailabilityStatus';
import { useLocale } from '../../hooks/useLocale';
import avatar from '../../avatar.png';

export function ResumeIdentity() {
  const { copy, locale } = useLocale();
  const pdfName = `nazanin-narges-zhaleh-cv-${locale}.pdf`;

  return (
    <section className="resume-identity" aria-labelledby="resume-name">
      <div className="portrait resume-portrait"><img src={avatar} width="144" height="144" alt="" /></div>
      <h3 id="resume-name">{copy.name}</h3>
      <p className="role">{copy.role}</p>
      <AvailabilityStatus available={profile.available} />
      <a className="button resume-download" href={import.meta.env.BASE_URL + 'cv/' + pdfName} download={pdfName}>
        {copy.downloadCv}
      </a>
      <ul className="resume-contact">
        <li>
          <a className="text-link" href={'mailto:' + profile.email}>
            <span className="resume-screen-label">{copy.emailMe}</span>
            <span className="resume-print-only" lang="en" dir="ltr">{profile.email}</span>
          </a>
        </li>
        <li>
          <a className="text-link" href={profile.github} lang="en" dir="ltr">
            <span className="resume-screen-label">GitHub</span>
            <span className="resume-print-only">{profile.github.replace('https://', '')}</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
