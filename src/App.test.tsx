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
}, 15_000)

test('navigates to the bids page', async () => {
  const user = userEvent.setup()
  renderAt('/')

  await user.click(screen.getByRole('link', { name: 'Bids' }))

  expect(screen.getByRole('heading', { name: 'Bids' })).toBeInTheDocument()
  expect(screen.getByText('No current bids yet.')).toBeInTheDocument()
  expect(screen.queryByRole('link', { name: /2025 Mazda CX-5 Turbo/ })).not.toBeInTheDocument()
  expect(screen.queryByRole('textbox', { name: 'Search by make, model, or VIN' })).not.toBeInTheDocument()
}, 15_000)

test('searches and filters inventory', async () => {
  const user = userEvent.setup()
  renderAt('/')

  const search = screen.getByRole('textbox', { name: 'Search by make, model, or VIN' })
  await user.click(search)
  await user.paste('CG2UAF4T8LRBBVWJY')

  expect(screen.getByRole('link', { name: /2025 Mazda CX-5/ })).toBeInTheDocument()
  expect(screen.queryByRole('link', { name: /Equinox/ })).not.toBeInTheDocument()
  expect(screen.getByText('1 vehicle listed by selling dealerships.')).toBeInTheDocument()

  await user.clear(search)
  await user.paste('nomatch-xyz')

  expect(screen.getByText('No vehicles match your search.')).toBeInTheDocument()
  expect(screen.getByText('0 vehicles listed by selling dealerships.')).toBeInTheDocument()
  expect(screen.queryByRole('link', { name: /Mazda CX-5/ })).not.toBeInTheDocument()

  await user.clear(search)
  await user.click(screen.getByRole('button', { name: 'Make' }))
  await user.click(screen.getByRole('menuitem', { name: 'Mazda' }))

  expect(screen.getByRole('button', { name: 'Make: Mazda' })).toBeInTheDocument()
  expect(screen.getAllByRole('link', { name: /Mazda/ }).length).toBeGreaterThan(1)
  expect(screen.queryByRole('link', { name: /Equinox/ })).not.toBeInTheDocument()
}, 15_000)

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
  expect(screen.getByRole('heading', { name: 'Bid recorded' })).toBeInTheDocument()
  expect(screen.getByText('Your bid')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Back to inventory' })).toHaveAttribute('href', '/')

  await user.click(screen.getByRole('link', { name: 'View your current bids' }))
  expect(screen.getByRole('heading', { name: 'Bids' })).toBeInTheDocument()

  const jeep = screen.getByRole('link', { name: /2020 Jeep Grand Cherokee/ })
  expect(jeep).toHaveTextContent('Your bid')
  expect(jeep).toHaveTextContent('$16,000')
  expect(jeep).toHaveTextContent('Previous bid')
  expect(jeep).toHaveTextContent('$15,500')
  expect(screen.queryByRole('link', { name: /2025 Mazda CX-5/ })).not.toBeInTheDocument()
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
