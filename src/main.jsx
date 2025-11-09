import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import "./App.css"

import Home from './Pages/Home';
import Perfil from './Pages/Perfil';
import Ranking from './Pages/Ranking';
import Administer from './Pages/Administer';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/perfil",
    element: <Perfil />
  },
  {
    path: "/ranking",
    element: <Ranking />
  },
  {
    path: "/adm",
    element: <Administer />
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
