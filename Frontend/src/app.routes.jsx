import { createBrowserRouter } from 'react-router';
import Login from './features/auth/pages/Login';
import Register from './features/auth/pages/Register';
import Protected from './features/auth/components/Protected';
import DashBoard from './features/chat/pages/DashBoard';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Protected><DashBoard/></Protected>,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
]);

export default router;
