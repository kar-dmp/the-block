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

test('navigates to the bids page', async () => {
  const user = userEvent.setup()
  renderAt('/')

  await user.click(screen.getByRole('link', { name: 'Bids' }))

  expect(screen.getByRole('heading', { name: 'Bids' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '2025 Mazda CX-5 Turbo' })).toBeInTheDocument()
  expect(screen.getByText(/current bids/)).toBeInTheDocument()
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
  expect(screen.getByRole('heading', { name: 'Bids' })).toBeInTheDocument()

  const jeep = screen.getByRole('link', { name: '2020 Jeep Grand Cherokee Overland' })
  expect(jeep.closest('li')).toHaveTextContent('Your bid')
  expect(jeep.closest('li')).toHaveTextContent('$16,000')
})

test('keeps bidding closed until a future auction opens', async () => {
  vi.setSystemTime(new Date('2026-12-08T15:00:00'))
  const user = userEvent.setup()
  renderAt('/')

  await user.click(screen.getByRole('link', { name: /2025 Mazda CX-5 Turbo/ }))

  expect(screen.getByRole('button', { name: 'Bidding not open' })).toBeDisabled()
  expect(screen.queryByRole('link', { name: 'Place a bid' })).not.toBeInTheDocument()
  expect(screen.getByText('Bidding opens in')).toBeInTheDocument()
  expect(screen.getByText('3 days 4 hours')).toBeInTheDocument()
}, 15_000)
