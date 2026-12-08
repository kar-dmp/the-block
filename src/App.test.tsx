import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { routes } from './routes.tsx'
import { useSession } from './util/session/store.ts'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return render(<RouterProvider router={router} />)
}

beforeEach(() => {
  useSession.getState().resetSession()
})

afterEach(() => {
  vi.useRealTimers()
})

test('shows inventory and opens a vehicle', async () => {
  const user = userEvent.setup()
  renderAt('/')

  expect(screen.getByRole('heading', { name: 'Inventory' })).toBeInTheDocument()

  await user.click(
    screen.getByRole('link', { name: /2025 Mazda CX-5 Turbo/ }),
  )

  expect(
    screen.getByRole('heading', { name: '2025 Mazda CX-5' }),
  ).toBeInTheDocument()
  expect(screen.getByText(/Highway 7 Auto Sales/)).toBeInTheDocument()
})

test('searches from the app bar and opens a vehicle', async () => {
  const user = userEvent.setup()
  renderAt('/')

  await user.type(screen.getByRole('combobox', { name: 'Search vehicles' }), 'CG2UAF4T')
  await user.click(screen.getByRole('option', { name: /2025 Mazda CX-5 Turbo/ }))

  expect(screen.getByRole('heading', { name: '2025 Mazda CX-5' })).toBeInTheDocument()
  expect(screen.getByText(/Highway 7 Auto Sales/)).toBeInTheDocument()
})

test('navigates to the bids page', async () => {
  const user = userEvent.setup()
  renderAt('/')

  await user.click(screen.getByRole('link', { name: 'Bids' }))

  expect(screen.getByRole('heading', { name: 'Bids' })).toBeInTheDocument()
  expect(screen.getByText(/Bids you place will show up here/)).toBeInTheDocument()
})

test('places a bid on an open auction and lists it', async () => {
  vi.setSystemTime(new Date('2026-12-08T15:00:00'))
  const user = userEvent.setup()
  renderAt('/vehicles/e51538f3-6a8a-45b7-8f17-77d3afb45af6')

  expect(screen.getByRole('heading', { name: '2020 Jeep Grand Cherokee' })).toBeInTheDocument()
  await user.click(screen.getByRole('link', { name: 'Place a bid' }))
  expect(screen.getByRole('heading', { name: 'Choose your bid' })).toBeInTheDocument()

  await user.click(screen.getByRole('link', { name: 'Review bid' }))
  expect(screen.getByRole('heading', { name: 'Review your bid' })).toBeInTheDocument()
  expect(screen.getByText(/does not meet the seller's minimum/)).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Confirm bid' }))
  expect(screen.getByRole('heading', { name: 'Bid placed' })).toBeInTheDocument()
  expect(screen.getByText('Bid recorded')).toBeInTheDocument()

  await user.click(screen.getByRole('link', { name: 'View current bids' }))
  expect(screen.getByRole('heading', { name: 'Current bids' })).toBeInTheDocument()
  expect(screen.getByText('You')).toBeInTheDocument()
  expect(screen.getByText('Your bid')).toBeInTheDocument()

  await user.click(screen.getByRole('link', { name: 'Back to vehicle' }))
  expect(screen.getByText('$16,000')).toBeInTheDocument()

  await user.click(screen.getByRole('link', { name: 'Bids' }))
  expect(screen.getByRole('heading', { name: 'Bids' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '2020 Jeep Grand Cherokee Overland' })).toBeInTheDocument()
  expect(screen.getByText('$16,000')).toBeInTheDocument()
})

test('keeps bidding closed until a future auction opens', async () => {
  vi.setSystemTime(new Date('2026-12-08T15:00:00'))
  const user = userEvent.setup()
  renderAt('/')

  await user.click(screen.getByRole('link', { name: /2025 Mazda CX-5 Turbo/ }))

  expect(screen.getByRole('button', { name: 'Bidding not open' })).toBeDisabled()
  expect(screen.queryByRole('link', { name: 'Place a bid' })).not.toBeInTheDocument()
  expect(screen.getByText(/Bidding opens automatically in this preview/)).toBeInTheDocument()
})
