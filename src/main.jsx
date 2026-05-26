import { createBrowserRouter, RouterProvider } from 'react-router'

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'
import Home from './pages/Home.jsx';
import routes from './routes.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: routes
  }
])

createRoot(document.querySelector('#root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
