export type Member = {
  slug: string;
  email: string;
  github: string;
  skills: string[];
  degree: { year: number; totalYears: number };
  available: boolean;
};

export const profile: Member = {
  slug: 'nazanin',
  email: 'nanazhaleh728@gmail.com',
  github: 'https://github.com/ravenblark',
  skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Python', 'Git'],
  degree: { year: 2, totalYears: 4 },
  available: true,
};

export const members: Member[] = [profile];
