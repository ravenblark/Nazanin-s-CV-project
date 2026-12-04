import { useLocale } from '../../hooks/useLocale';

export function WebsiteChallengesArticle() {
  const { locale, copy } = useLocale();
  const article = copy.websiteChallengesArticle;

  return (
    <article className="note-article" lang={locale} dir={locale === 'fa' ? 'rtl' : 'ltr'}>
      <header className="note-article-header">
        <div className="note-article-meta">
          <span className="note-index-status">{copy.published}</span>
          <span aria-hidden="true">·</span>
          <span>{copy.readingTime}</span>
        </div>
        <h1>{article.title}</h1>
        <p className="note-article-lead">{article.lead}</p>
      </header>

      <p className="note-article-intro">{article.intro}</p>

      <section className="note-article-section">
        <h2>{article.sectionTitle}</h2>
        <p>{article.sectionText}</p>
        <h3>{article.comparisonTitle}</h3>
        <div className="note-table-wrap">
          <table className="note-table">
            <thead>
              <tr>{article.comparisonColumns.map(column => <th key={column} scope="col">{column}</th>)}</tr>
            </thead>
            <tbody>
              {article.comparisonRows.map(([feature, refValue, stateValue]) => (
                <tr key={feature}>
                  <th scope="row">{feature}</th>
                  <td dir="auto">{refValue === 'ref.current' ? <code dir="ltr">{refValue}</code> : refValue}</td>
                  <td dir="auto">{stateValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{article.summary}</p>
      </section>
    </article>
  );
}
