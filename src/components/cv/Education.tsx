import { profile } from '../../data/profile';
import { useLocale } from '../../hooks/useLocale';

export function Education() {
  const { copy, locale } = useLocale();
  const { year, totalYears } = profile.degree;
  const number = new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en');
  const years = Array.from({ length: totalYears }, (_, index) => index + 1);

  return (
    <section className="resume-section">
      <h3>{copy.education}</h3>
      <div className="degree-card">
        <p className="degree-name">{copy.degreeName}</p>
        <p className="degree-university">{copy.university} · {copy.degreeDates}</p>
        <p className="degree-progress">{copy.currentStudyYear(number.format(year), number.format(totalYears))}</p>
        <ol className="study-track" aria-label={copy.studyProgress}>
          {years.map(studyYear => (
            <li key={studyYear} aria-current={studyYear === year ? 'step' : undefined} data-reached={studyYear <= year}>
              {copy.studyYear(number.format(studyYear))}
            </li>
          ))}
        </ol>
      </div>
      <h4>{copy.certificates}</h4>
      <ul className="resume-list">
        {copy.training.map(training => <li key={training}>{training}</li>)}
      </ul>
    </section>
  );
}
