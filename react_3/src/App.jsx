import { RouterProvider, createBrowserRouter } from 'react-router';

import Home from './pages/HomePage.jsx';
import About from './pages/About.jsx';
import Contact from './pages/ContactUs.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/about',
    element: <About />,
  },
  {
    path: '/contact',
    element: <Contact />,
  }
])

function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;