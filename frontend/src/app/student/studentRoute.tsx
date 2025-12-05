import { createRoute } from '@tanstack/react-router';
import { studentDetailsRoute } from './pages/$student-details';
import StudentHomePage from './pages/StudentHomePage';
import { rootRoute } from '@/routes/root.route';

export const studentRoute = createRoute({
  path: '/students',
  getParentRoute: () => rootRoute,

  // component: StudentHomePage,

});

const studentIndexRoute = createRoute({
  path: '/',
  getParentRoute: () => studentRoute,
  component: StudentHomePage,
});



studentRoute.addChildren([
  studentIndexRoute,
  studentDetailsRoute,
]);
