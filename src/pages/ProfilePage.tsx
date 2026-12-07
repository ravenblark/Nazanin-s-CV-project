import { Link } from '@tanstack/react-router';
import { SingleWindow } from '../components/Window';
import { profile } from '../data/profile';
import { useLocale } from '../hooks/useLocale';
import avatar from '../avatar.png';

export function ProfilePage() {
  const { copy } = useLocale();
  return (
    <SingleWindow title={copy.myProfile}>
      <section className="team-member-card" aria-labelledby="team-member-name">
        <div className="team-member-heading">
          <div className="portrait team-member-portrait">
            <img src={avatar} width="112" height="112" alt={copy.name} />
          </div>
          <div>
            <h3 id="team-member-name">{copy.name}</h3>
            <p className="role">{copy.role}</p>
          </div>
        </div>
        <p className="team-member-intro">{copy.intro}</p>
        <div className="team-member-skills">
          <h4>{copy.skills}</h4>
          <ul className="tags" aria-label={copy.skills}>
            {profile.skills.map(skill => <li key={skill} lang="en" dir="ltr">{skill}</li>)}
          </ul>
        </div>
        <div className="team-member-actions">
          <Link to="/team/nazanin" className="button team-member-cv-link">{copy.viewCv}</Link>
        </div>
      </section>
    </SingleWindow>
  );
}
