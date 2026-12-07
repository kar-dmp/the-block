import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { routes } from './routes.tsx'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return render(<RouterProvider router={router} />)
}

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
