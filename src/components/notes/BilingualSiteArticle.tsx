import { useLocale } from '../../hooks/useLocale';
import { NoteByline } from './NoteByline';

export function BilingualSiteArticle() {
  const { locale, copy } = useLocale();
  const article = copy.bilingualSiteArticle;

  return (
    <article className="note-article" lang={locale} dir={locale === 'fa' ? 'rtl' : 'ltr'}>
      <header className="note-article-header">
        <div className="note-article-meta">
          <NoteByline />
          <span aria-hidden="true">·</span>
          <span className="note-index-status">{copy.bilingualSiteDate}</span>
          <span aria-hidden="true">·</span>
          <span>{copy.bilingualSiteReadingTime}</span>
        </div>
        <h1>{article.title}</h1>
        <p className="note-article-lead">{article.lead}</p>
      </header>

      <p className="note-article-intro">{article.intro}</p>

      <section className="note-article-section">
        <h2>{article.startupTitle}</h2>
        <p>{article.startupText}</p>
      </section>

      <section className="note-article-section">
        <h2>{article.flowTitle}</h2>
        <ol className="note-language-steps">
          {article.steps.map(step => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {step.code && <pre dir="ltr"><code>{step.code}</code></pre>}
            </li>
          ))}
        </ol>
      </section>

      <section className="note-article-summary">
        <h2>{article.summaryTitle}</h2>
        <p>{article.summary}</p>
      </section>
    </article>
  );
}
