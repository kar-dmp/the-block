import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeProvider } from '@mui/material/styles'
import { theme } from '../theme.ts'
import {
  emptyFilters,
  mileageBuckets,
  type InventoryFilterOptions,
  type InventoryFilterState,
} from '../util/inventorySearch.ts'
import { InventorySearch } from './InventorySearch.tsx'

const options: InventoryFilterOptions = {
  makes: ['Mazda', 'Toyota'],
  bodyStyles: ['SUV', 'sedan'],
  years: [2025, 2020],
  fuels: ['gasoline', 'electric'],
  drivetrains: ['AWD', 'FWD'],
  transmissions: ['automatic', 'manual'],
  provinces: ['Ontario', 'Quebec'],
}

function renderSearch(filters: InventoryFilterState = emptyFilters) {
  const onChange = vi.fn()
  render(
    <ThemeProvider theme={theme}>
      <InventorySearch filters={filters} options={options} resultCount={4} onChange={onChange} />
    </ThemeProvider>,
  )
  return { onChange }
}

test('shows the search field and bar filters', () => {
  renderSearch()

  expect(screen.getByRole('textbox', { name: 'Search by make, model, or VIN' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Make' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Body style' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Year' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Mileage' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'All filters' })).toBeInTheDocument()
})

test('chooses and clears a make', async () => {
  const user = userEvent.setup()
  const { onChange } = renderSearch()

  await user.click(screen.getByRole('button', { name: 'Make' }))
  await user.click(screen.getByRole('menuitem', { name: 'Mazda' }))

  expect(onChange).toHaveBeenCalledWith({ ...emptyFilters, make: 'Mazda' })
})

test('any item clears the selected year', async () => {
  const user = userEvent.setup()
  const { onChange } = renderSearch({ ...emptyFilters, year: 2025 })

  await user.click(screen.getByRole('button', { name: 'Year: 2025' }))
  await user.click(screen.getByRole('menuitem', { name: 'Any year' }))

  expect(onChange).toHaveBeenCalledWith({ ...emptyFilters, year: null })
})

test('mileage menu reports the bucket id', async () => {
  const user = userEvent.setup()
  const { onChange } = renderSearch()

  await user.click(screen.getByRole('button', { name: 'Mileage' }))
  await user.click(screen.getByRole('menuitem', { name: mileageBuckets[0].label }))

  expect(onChange).toHaveBeenCalledWith({ ...emptyFilters, mileage: 'under-25' })
})

test('all filters sets a drawer filter and can clear everything', async () => {
  const user = userEvent.setup()
  const { onChange } = renderSearch({ ...emptyFilters, query: 'cx-5', fuel: 'gasoline' })

  expect(screen.getByRole('button', { name: 'All filters, 1 selected' })).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'All filters, 1 selected' }))
  expect(screen.getByRole('heading', { name: 'All filters' })).toBeInTheDocument()
  expect(screen.getByText('4 vehicles')).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Province' }))
  await user.click(screen.getByRole('menuitem', { name: 'Ontario' }))
  expect(onChange).toHaveBeenCalledWith({ ...emptyFilters, query: 'cx-5', fuel: 'gasoline', province: 'Ontario' })

  await user.click(screen.getByRole('button', { name: 'Clear filters' }))
  expect(onChange).toHaveBeenCalledWith(emptyFilters)
})
