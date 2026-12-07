import type { RouteObject } from 'react-router'
import { Layout } from './components/Layout.tsx'
import { BidsPage } from './pages/BidsPage.tsx'
import { InventoryPage } from './pages/InventoryPage.tsx'
import { VehiclePage } from './pages/VehiclePage.tsx'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <InventoryPage /> },
      { path: 'vehicles/:id', element: <VehiclePage /> },
      { path: 'bids', element: <BidsPage /> },
    ],
  },
]
