import { getRouteApi, Link } from '@tanstack/react-router';
import { AvailabilityStatus } from '../components/AvailabilityStatus';
import { SingleWindow } from '../components/Window';
import { members } from '../data/profile';
import { useLocale } from '../hooks/useLocale';
import { filterMembers } from '../lib/team-search';
import avatar from '../avatar.png';

const teamRoute = getRouteApi('/team');

export function ProfilePage() {
  const { copy } = useLocale();
  const search = teamRoute.useSearch();
  const navigate = teamRoute.useNavigate();
  const visibleMembers = filterMembers(members, search);

  function setAvailabilityFilter(available: boolean) {
    void navigate({
      search: previous => ({ ...previous, available: available ? true : undefined }),
      resetScroll: false,
    });
  }

  return (
    <SingleWindow title={copy.myProfile}>
      <div className="team-directory">
        <fieldset className="team-availability-filter">
          <legend>{copy.teamAvailability}</legend>
          <label>
            <input
              type="checkbox"
              checked={search.available === true}
              onChange={event => setAvailabilityFilter(event.currentTarget.checked)}
            />
            <span>{copy.onlyAvailableMembers}</span>
          </label>
        </fieldset>
        {visibleMembers.map(member => (
          <section className="team-member-card" aria-labelledby={`team-member-${member.slug}`} key={member.slug}>
            <div className="team-member-heading">
              <div className="portrait team-member-portrait">
                <img src={avatar} width="112" height="112" alt={copy.name} />
              </div>
              <div>
                <h3 id={`team-member-${member.slug}`}>{copy.name}</h3>
                <p className="role">{copy.role}</p>
                <AvailabilityStatus available={member.available} />
              </div>
            </div>
            <p className="team-member-intro">{copy.intro}</p>
            <div className="team-member-skills">
              <h4>{copy.skills}</h4>
              <ul className="tags" aria-label={copy.skills}>
                {member.skills.map(skill => <li key={skill} lang="en" dir="ltr">{skill}</li>)}
              </ul>
            </div>
            <div className="team-member-actions">
              <Link to="/team/nazanin" className="button team-member-cv-link">{copy.viewCv}</Link>
            </div>
          </section>
        ))}
        {visibleMembers.length === 0 && <p className="team-empty" role="status">{copy.noAvailableMembers}</p>}
      </div>
    </SingleWindow>
  );
}
