import type { RouteObject } from 'react-router'
import { Layout } from './components/Layout.tsx'
import { BidFlowLayout } from './pages/bid/BidFlowLayout.tsx'
import { BidPlacedPage } from './pages/bid/BidPlacedPage.tsx'
import { ChooseBidPage } from './pages/bid/ChooseBidPage.tsx'
import { ReviewBidPage } from './pages/bid/ReviewBidPage.tsx'
import { BidsPage } from './pages/BidsPage.tsx'
import { InventoryPage } from './pages/InventoryPage.tsx'
import { VehicleBidsPage } from './pages/VehicleBidsPage.tsx'
import { VehiclePage } from './pages/VehiclePage.tsx'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <InventoryPage /> },
      { path: 'vehicles/:id', element: <VehiclePage /> },
      { path: 'vehicles/:id/bids', element: <VehicleBidsPage /> },
      {
        path: 'vehicles/:id/bid',
        element: <BidFlowLayout />,
        children: [
          { index: true, element: <ChooseBidPage /> },
          { path: 'review', element: <ReviewBidPage /> },
          { path: 'done', element: <BidPlacedPage /> },
        ],
      },
      { path: 'bids', element: <BidsPage /> },
    ],
  },
]
