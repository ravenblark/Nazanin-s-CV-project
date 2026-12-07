import { Education } from '../components/cv/Education';
import { ResumeIdentity } from '../components/cv/ResumeIdentity';
import { NotesPreview } from '../components/NotesPreview';
import { ProjectPreview } from '../components/projects/ProjectPreview';
import { SingleWindow } from '../components/Window';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { useLocale } from '../hooks/useLocale';

export function CvPage() {
  const { copy } = useLocale();

  return (
    <SingleWindow title={copy.myCv} wide>
      <div className="resume-layout">
        <ResumeIdentity />
        <div className="resume-details">
          <section className="resume-section">
            <h3>{copy.aboutMe}</h3>
            <p>{copy.cvIntro}</p>
          </section>

          <section className="resume-section">
            <h3>{copy.skills}</h3>
            <ul className="tags">{profile.skills.map(skill => <li key={skill} lang="en" dir="ltr">{skill}</li>)}</ul>
          </section>

          <Education />

          <section className="resume-section">
            <h3>{copy.languages}</h3>
            <ul className="tags">{copy.spokenLanguages.map(language => <li key={language}>{language}</li>)}</ul>
          </section>

          <section className="resume-section">
            <h3>{copy.cvProjects}</h3>
            <div className="project-grid resume-project-grid">
              {projects.map(project => <ProjectPreview key={project.slug} project={project} />)}
            </div>
            <ul className="resume-list resume-print-only">
              {projects.map(project => {
                const details = copy.projectDetails[project.slug];
                return (
                  <li key={project.slug}>
                    <strong><bdi>{details.title}</bdi></strong>
                    <p>{details.description}</p>
                    {project.liveUrl && <a href={project.liveUrl}>{copy.visitSite}</a>}
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="resume-section resume-writing">
            <h3>{copy.cvWriting}</h3>
            <NotesPreview showAll />
          </section>
        </div>
      </div>
    </SingleWindow>
  );
}
