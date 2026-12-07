import { useLocale } from '../../hooks/useLocale';
import { NoteByline } from './NoteByline';

export function WebsiteChallengesArticle() {
  const { locale, copy } = useLocale();
  const article = copy.websiteChallengesArticle;

  return (
    <article className="note-article" lang={locale} dir={locale === 'fa' ? 'rtl' : 'ltr'}>
      <header className="note-article-header">
        <div className="note-article-meta">
          <NoteByline />
          <span aria-hidden="true">·</span>
          <span className="note-index-status">{copy.published}</span>
          <span aria-hidden="true">·</span>
          <span>{copy.websiteChallengesReadingTime}</span>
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

      <section className="note-article-section">
        <h2>{article.contextSectionTitle}</h2>
        <pre dir="ltr"><code>{article.contextImport}</code></pre>
        <p>{article.contextIntro}</p>
        <h3>{article.contextDefinitionTitle}</h3>
        <p>{article.contextScenario}</p>
        <ul>{article.contextComponents.map(component => <li key={component}><code dir="ltr">{component}</code></li>)}</ul>
        <h3>{article.noContextTitle}</h3>
        <p>{article.noContextDescription}</p>
        <h3>{article.withContextTitle}</h3>
        <p>{article.withContextDescription}</p>
      </section>

      <section className="note-article-section">
        <h2>{article.effectsSectionTitle}</h2>
        <div className="note-table-wrap">
          <table className="note-table">
            <thead>
              <tr>{article.effectsComparisonColumns.map(column => <th key={column} scope="col">{column}</th>)}</tr>
            </thead>
            <tbody>
              {article.effectsComparisonRows.map(([hook, timing, use]) => (
                <tr key={hook}>
                  <th scope="row"><code dir="ltr">{hook}</code></th>
                  <td>{timing}</td>
                  <td>{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3>{article.whyLayoutTitle}</h3>
        {article.whyLayoutParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>
    </article>
  );
}
