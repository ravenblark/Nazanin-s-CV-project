import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router';
import { Desktop } from './components/layout/Desktop';
import { validateProjectSearch } from './lib/project-search';
import { validateTeamSearch } from './lib/team-search';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { CvPage } from './pages/CvPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ContactPage } from './pages/ContactPage';
import { NotesPage } from './pages/NotesPage';
import { NoteArticlePage } from './pages/NoteArticlePage';
import { NotFoundPage } from './pages/NotFoundPage';

const rootRoute = createRootRoute({ component: Desktop, notFoundComponent: NotFoundPage });
const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: HomePage });
const profileRoute = createRoute({ getParentRoute: () => rootRoute, path: '/team', validateSearch: validateTeamSearch, component: ProfilePage });
const resumeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/team/nazanin', component: CvPage });
const projectsRoute = createRoute({ getParentRoute: () => rootRoute, path: '/projects', validateSearch: validateProjectSearch, component: ProjectsPage });
const projectRoute = createRoute({ getParentRoute: () => rootRoute, path: '/projects/$slug', component: ProjectDetailPage });
const contactRoute = createRoute({ getParentRoute: () => rootRoute, path: '/contact', component: ContactPage });
const blogRoute = createRoute({ getParentRoute: () => rootRoute, path: '/blog', component: NotesPage });
const noteArticleRoute = createRoute({ getParentRoute: () => rootRoute, path: '/blog/$slug', component: NoteArticlePage });
export const router = createRouter({ routeTree: rootRoute.addChildren([
  homeRoute, profileRoute, resumeRoute, projectsRoute, projectRoute, contactRoute, blogRoute, noteArticleRoute,
]), basepath: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' });

// Module Augmentation
// Register: saving type infos
declare module '@tanstack/react-router' {
  interface Register { router: typeof router }
}
