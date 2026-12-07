import type { Member } from '../data/profile';

export type TeamSearch = {
  available?: boolean;
};

export function validateTeamSearch(search: Record<string, unknown>): TeamSearch {
  return {
    available: search.available === true || search.available === 'true' ? true : undefined,
  };
}

export function filterMembers(members: readonly Member[], search: TeamSearch) {
  return search.available ? members.filter(member => member.available) : members;
}
