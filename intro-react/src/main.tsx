import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'; 
import RegisterPage from '../src/register/index.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import LoginPage from './pages/login/index.tsx';
import TodosPage from './pages/login/todos/index.tsx';
import StatePage from './pages/login/state/index.tsx'
import RefPage from './pages/login/ref/index.tsx';
import SideEffectPage from './pages/login/side-effect/index.tsx';

const router = createBrowserRouter([
  {
    path: '/', 
    element: <App />
  }, 
  {
    path: '/register', 
    element: <RegisterPage />
  }, 
  {
    path: '/login', 
    element: <LoginPage />
  },
  {
    path: '/todos',
    element: <TodosPage />
  },
  {
    path:'/state',
    element: <StatePage />
  },
  {
    path:'/ref',
    element: <RefPage />
  },
  {
    path:'/side-effect',
    element: <SideEffectPage />
  }
])

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)