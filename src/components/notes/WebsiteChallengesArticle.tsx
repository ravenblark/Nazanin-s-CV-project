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
          <span className="note-index-status">{copy.websiteChallengesDate}</span>
          <span aria-hidden="true">·</span>
          <span>{copy.websiteChallengesReadingTime}</span>
        </div>
        <h1>{article.title}</h1>
        <p className="note-article-lead">{article.lead}</p>
      </header>

      <p className="note-article-intro">{article.intro}</p>

      {article.sections.map(section => (
        <section className="note-article-section" key={section.title}>
          <h2>{section.title}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {section.tableColumns.length > 0 && (
            <div className="note-table-wrap">
              {section.tableTitle && <h3>{section.tableTitle}</h3>}
              <table className="note-table">
                <thead>
                  <tr>{section.tableColumns.map(column => <th key={column} scope="col">{column}</th>)}</tr>
                </thead>
                <tbody>
                  {section.tableRows.map(([label, ...values]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {values.map((value, index) => <td key={index} dir="auto">{value}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {section.code && <pre dir="ltr"><code>{section.code}</code></pre>}
          {section.bullets.length > 0 && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
        </section>
      ))}

      <section className="note-article-summary">
        <h2>{article.conclusionTitle}</h2>
        {article.conclusionParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>
    </article>
  );
}
