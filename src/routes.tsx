import type { RouteObject } from 'react-router'
import { Layout } from './components/Layout.tsx'
import { BidFlowLayout } from './pages/bids-flow/BidFlowLayout.tsx'
import { BidRecordedPage } from './pages/bids-flow/BidRecordedPage.tsx'
import { ChooseBidPage } from './pages/bids-flow/ChooseBidPage.tsx'
import { ReviewBidPage } from './pages/bids-flow/ReviewBidPage.tsx'
import { BidsPage } from './pages/BidsPage.tsx'
import { InventoryPage } from './pages/InventoryPage.tsx'
import { VehicleDetailsPage } from './pages/VehicleDetailsPage.tsx'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <InventoryPage /> },
      { path: 'vehicles/:id', element: <VehicleDetailsPage /> },
      {
        path: 'vehicles/:id/bid',
        element: <BidFlowLayout />,
        children: [
          { index: true, element: <ChooseBidPage /> },
          { path: 'review', element: <ReviewBidPage /> },
          { path: 'recorded', element: <BidRecordedPage /> },
        ],
      },
      { path: 'bids', element: <BidsPage /> },
    ],
  },
]
