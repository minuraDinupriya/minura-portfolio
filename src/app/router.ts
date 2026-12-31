import { createBrowserRouter } from 'react-router'
import { HomePage } from '../features/home/HomePage'
import { AppShell } from './AppShell'
import { LoadingPage, RouteErrorPage } from './RouteStatusPages'

export const router = createBrowserRouter([
  {
    Component: AppShell,
    ErrorBoundary: RouteErrorPage,
    HydrateFallback: LoadingPage,
    children: [
      { index: true, Component: HomePage },
      {
        path: 'projects/:slug',
        lazy: async () => ({
          Component: (await import('../features/projects/CaseStudyPage'))
            .CaseStudyPage,
        }),
      },
      {
        path: 'resume',
        lazy: () => import('../features/resume/ResumeRoute'),
      },
      {
        path: '*',
        lazy: async () => ({
          Component: (await import('./NotFoundPage')).NotFoundPage,
        }),
      },
    ],
  },
])
