import { createRoute } from '@tanstack/react-router';
import React from 'react';
import { studentRoute } from '../studentRoute';


const StudentDetailsPage: React.FC = () => {
  // const data = studentDetailsRoute.useLoaderData();

  return (
    <div>StudentDetailsPage</div>
  )
}

export default StudentDetailsPage
export const studentDetailsRoute = createRoute({
  path: '/$studentId',
  getParentRoute: () => studentRoute,
  component: StudentDetailsPage,
  ssr: true,
  // loader:  async({ params }) => {

  //   try {
  //     const response = await fetch(`http://localhost:8000/api/subject`);
  //     if (!response.ok) {
  //       throw new Error('Network response was not ok');
  //     }
  //     const data = await response.json();
  //     return data;
  //   } catch (error) {
  //     throw new Response('Failed to load student details', { status: 500 });
  //   }
  // },
});
