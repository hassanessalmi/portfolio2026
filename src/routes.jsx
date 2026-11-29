import { createBrowserRouter } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import CV from './pages/CV';
import Certifications from './pages/Certifications';
import Skills from './pages/Skills';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'projects', element: <Projects /> },
      { path: 'cv', element: <CV /> },
      { path: 'certifications', element: <Certifications /> },
      { path: 'skills', element: <Skills /> },
    ],
  },
]);