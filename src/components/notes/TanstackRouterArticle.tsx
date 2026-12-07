import { useLocale } from '../../hooks/useLocale';
import { NoteByline } from './NoteByline';

export function TanstackRouterArticle() {
  const { locale, copy } = useLocale();
  const article = copy.routerArticle;

  return (
    <article className="note-article" lang={locale} dir={locale === 'fa' ? 'rtl' : 'ltr'}>
      <header className="note-article-header">
        <div className="note-article-meta">
          <NoteByline />
          <span aria-hidden="true">·</span>
          <span className="note-index-status">{copy.routerArticleDate}</span>
          <span aria-hidden="true">·</span>
          <span>{copy.routerArticleReadingTime}</span>
        </div>
        <h1>{article.title}</h1>
        <p className="note-article-lead">{article.lead}</p>
      </header>

      <p className="note-article-intro">{article.intro}</p>

      {article.sections.map(section => (
        <section className="note-article-section" key={section.title}>
          <h2>{section.title}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {section.code && <pre dir="ltr"><code>{section.code}</code></pre>}
          {section.bullets && (
            <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>
          )}
          {section.ending && <p>{section.ending}</p>}
        </section>
      ))}

      <section className="note-article-section">
        <h2>{article.comparisonTitle}</h2>
        <div className="note-table-wrap">
          <table className="note-table">
            <thead><tr>{article.comparisonColumns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
            <tbody>
              {article.comparisonRows.map(([feature, tanstack, react]) => (
                <tr key={feature}><th scope="row">{feature}</th><td>{tanstack}</td><td>{react}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="note-article-section">
        <h2>{article.choiceTitle}</h2>
        <p>{article.choiceIntro}</p>
        <ul className="note-router-choices">
          {article.choices.map(([name, description]) => <li key={name}><strong>{name}:</strong> {description}</li>)}
        </ul>
      </section>

      <section className="note-article-summary">
        <h2>{article.summaryTitle}</h2>
        {article.summary.map(line => <p key={line}>{line}</p>)}
        <ol className="note-flow" aria-label={article.summaryTitle}>
          {article.flow.map(step => <li key={step}>{step}</li>)}
        </ol>
      </section>
    </article>
  );
}
