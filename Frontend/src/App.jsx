import React, { useState, useEffect } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Studentlog from './pages/loginpages/Studentlog';
import Teacherlog from './pages/loginpages/Teacherlog';
import Login from './pages/login/Login';
import Studentdash from './pages/dashboard/Studentdash';
import Teacherdash from './pages/dashboard/Teacherdash';
import Studentreg from './pages/register/Studentreg';
import Teacherreg from './pages/register/Teacherreg';
import Courses from './pages/courses/Courses';
import Unilist from './pages/Unilist/Unilist';
import StudentProfileEdit from './pages/ProfileEdit/StudentProfileEdit';
import TeacherProfileEdit from './pages/ProfileEdit/TeacherProfileEdit';
import CreateQuiz from './pages/teacherQuiz/CreateQuiz';
import TakeQuiz from './pages/studentQuiz/TakeQuiz';
import CreateAssignment from './pages/teacherAssignment/CreateAssignment';
import SubmitAssignment from './pages/studentAssignment/SubmitAssignment';
import AssignmentFeedback from './pages/teacherAssignmentFeedback/AssignmentFeedback';
import StudentAssignmentFeedback from './pages/studentAssignmentFeedback/StudentAssignmentFeedback';
import Logout from './pages/logout/Logout';
import Certificate from './pages/certificates/Certificate';
import AllCourses from './pages/allCourses/AllCourses';
function App  (){
  const [userRole, setUserRole] = useState('');

  // Create a dynamic router based on user role
  const router = createBrowserRouter([
    {path:'/',element:<><Login/></>},
    {path:'/logout',element:<><Logout/></>},
    {path:'/studentlog',element:<><Studentlog/></>},
    {path:'/teacherlog',element:<><Teacherlog/></>},
    {path:'/teacherdash',element:<><Teacherdash/></>},
    {path:'/studentdash',element:<><Studentdash/></>},
    {path:'/cretificate',element:<><Certificate/></>},
    {path:'/studentreg',element:<><Studentreg/></>},
    {path:'/takequiz',element:<><TakeQuiz/></>},
    {path:'/createassignment',element:<><CreateAssignment/></>},
    {path:'/submitassignment',element:<><SubmitAssignment/></>},
    {path:'/assignmentfeedback',element:<><AssignmentFeedback/></>},
    {path:'/studentassignmentfeedback',element:<><StudentAssignmentFeedback/></>},
    {path:'/teacherreg',element:<><Teacherreg/></>},
    {path:'/createQuiz',element:<><CreateQuiz/></>},
    {path:"/course/:courseName/:returnto", element: <Courses />},
    {path:'/unilist',element:<><Unilist/></>},
    {path:'/allcourses',element:<><AllCourses/></>},
    {path:'/teacherprofileedit',element:<><TeacherProfileEdit/></>},
    {path:'/studentprofileedit',element:<><StudentProfileEdit /></>}
  ]);

  return (<><RouterProvider router={router} /></>) ;
};

export default App
