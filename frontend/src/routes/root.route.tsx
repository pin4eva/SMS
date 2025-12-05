import { Outlet, createRootRoute, createRoute, createRouter } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import * as TanStackQueryProvider from '../integrations/tanstack-query/root-provider.tsx';
import Header from '@/components/Header';
import App from '@/App';
import { studentRoute } from '@/app/student/studentRoute.tsx';

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Header />
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ),
});

const appIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: App,
});

const TanstackQueryProviderContext = TanStackQueryProvider.getContext();

const routeTree = rootRoute.addChildren([
  appIndexRoute,
studentRoute
]);


const router = createRouter({
  routeTree,
  context: {
    ...TanstackQueryProviderContext,
  },
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export {
  router,
  TanstackQueryProviderContext,
  rootRoute
}
