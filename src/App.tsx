import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { routes } from './routes.tsx'

export function App() {
  const [router] = useState(() =>
    createBrowserRouter(routes, {
      basename: import.meta.env.BASE_URL.replace(/\/$/, ''),
    }),
  )

  return <RouterProvider router={router} />
}
