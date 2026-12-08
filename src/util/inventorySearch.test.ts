import type { Vehicle } from '../types/vehicle.ts'
import {
  drawerFilterCount,
  emptyFilters,
  filterVehicles,
  formatFilterLabel,
  hasActiveFilters,
  inventoryFilterOptions,
  type InventoryFilterState,
} from './inventorySearch.ts'

function vehicle(overrides: Partial<Vehicle> = {}): Vehicle {
  return {
    id: 'mazda',
    vin: 'CG2UAF4T8LRBBVWJY',
    year: 2025,
    make: 'Mazda',
    model: 'CX-5',
    trim: 'Turbo',
    body_style: 'SUV',
    exterior_color: 'Blue',
    interior_color: 'Black',
    engine: '2.5L I4',
    transmission: 'automatic',
    drivetrain: 'AWD',
    odometer_km: 10_000,
    fuel_type: 'gasoline',
    condition_grade: 4,
    condition_report: '',
    damage_notes: [],
    title_status: 'clean',
    province: 'Ontario',
    city: 'Toronto',
    auction_start: '2026-12-11T19:00:00',
    starting_bid: 20_000,
    reserve_price: null,
    buy_now_price: null,
    images: [],
    selling_dealership: 'Highway 7 Auto Sales',
    lot: 'A-1',
    current_bid: null,
    bid_count: 0,
    ...overrides,
  }
}

const mazda = vehicle()
const equinox = vehicle({
  id: 'equinox',
  vin: 'D9V7RWMW31KR4Z96R',
  year: 2019,
  make: 'Chevrolet',
  model: 'Equinox',
  trim: 'LS',
  body_style: 'sedan',
  transmission: 'manual',
  drivetrain: 'FWD',
  odometer_km: 80_000,
  fuel_type: 'diesel',
  province: 'Quebec',
})
const fleet = [mazda, equinox]

function filters(overrides: Partial<InventoryFilterState> = {}): InventoryFilterState {
  return { ...emptyFilters, ...overrides }
}

test('blank filters keep every vehicle', () => {
  expect(filterVehicles(fleet, filters({ query: '   ' }))).toEqual(fleet)
  expect(hasActiveFilters(filters({ query: '   ' }))).toBe(false)
})

test('search matches make, model, VIN, or make and model together', () => {
  expect(filterVehicles(fleet, filters({ query: 'mazda' }))).toEqual([mazda])
  expect(filterVehicles(fleet, filters({ query: 'equinox' }))).toEqual([equinox])
  expect(filterVehicles(fleet, filters({ query: 'cg2uaf' }))).toEqual([mazda])
  expect(filterVehicles(fleet, filters({ query: 'Mazda   CX-5' }))).toEqual([mazda])
})

test('search ignores year and trim', () => {
  expect(filterVehicles(fleet, filters({ query: '2025' }))).toEqual([])
  expect(filterVehicles(fleet, filters({ query: 'Turbo' }))).toEqual([])
})

test('search with no match returns nothing', () => {
  expect(filterVehicles(fleet, filters({ query: 'nomatch-xyz' }))).toEqual([])
})

test('make, body style, and year filters are exact', () => {
  expect(filterVehicles(fleet, filters({ make: 'Mazda' }))).toEqual([mazda])
  expect(filterVehicles(fleet, filters({ make: 'Maz' }))).toEqual([])
  expect(filterVehicles(fleet, filters({ bodyStyle: 'sedan' }))).toEqual([equinox])
  expect(filterVehicles(fleet, filters({ bodyStyle: 'SUV' }))).toEqual([mazda])
  expect(filterVehicles(fleet, filters({ year: 2019 }))).toEqual([equinox])
})

test('mileage buckets do not overlap', () => {
  const readings = [24_999, 25_000, 50_000, 50_001, 100_000, 100_001, 150_000, 150_001]
  const listed = readings.map((odometer_km, index) =>
    vehicle({ id: String(index), odometer_km }),
  )

  expect(filterVehicles(listed, filters({ mileage: 'under-25' })).map((item) => item.odometer_km)).toEqual([
    24_999,
  ])
  expect(filterVehicles(listed, filters({ mileage: '25-50' })).map((item) => item.odometer_km)).toEqual([
    25_000, 50_000,
  ])
  expect(filterVehicles(listed, filters({ mileage: '50-100' })).map((item) => item.odometer_km)).toEqual([
    50_001, 100_000,
  ])
  expect(filterVehicles(listed, filters({ mileage: '100-150' })).map((item) => item.odometer_km)).toEqual([
    100_001, 150_000,
  ])
  expect(filterVehicles(listed, filters({ mileage: 'over-150' })).map((item) => item.odometer_km)).toEqual([
    150_001,
  ])
})

test('drawer filters match fuel, drivetrain, transmission, and province', () => {
  expect(filterVehicles(fleet, filters({ fuel: 'diesel' }))).toEqual([equinox])
  expect(filterVehicles(fleet, filters({ drivetrain: 'AWD' }))).toEqual([mazda])
  expect(filterVehicles(fleet, filters({ transmission: 'manual' }))).toEqual([equinox])
  expect(filterVehicles(fleet, filters({ province: 'Ontario' }))).toEqual([mazda])
})

test('filters combine so every selected field has to match', () => {
  const matched = filterVehicles(
    fleet,
    filters({
      query: 'cx-5',
      make: 'Mazda',
      bodyStyle: 'SUV',
      year: 2025,
      mileage: 'under-25',
      fuel: 'gasoline',
      drivetrain: 'AWD',
      transmission: 'automatic',
      province: 'Ontario',
    }),
  )
  const blocked = filterVehicles(
    fleet,
    filters({
      query: 'cx-5',
      make: 'Mazda',
      province: 'Quebec',
    }),
  )

  expect(matched).toEqual([mazda])
  expect(blocked).toEqual([])
})

test('drawer count ignores the bar filters', () => {
  expect(drawerFilterCount(filters({ make: 'Mazda', year: 2025, query: 'cx' }))).toBe(0)
  expect(drawerFilterCount(filters({ fuel: 'gasoline', province: 'Ontario' }))).toBe(2)
  expect(hasActiveFilters(filters({ mileage: 'over-150' }))).toBe(true)
})

test('options are unique, labeled, and years run newest first', () => {
  expect(formatFilterLabel('SUV')).toBe('SUV')
  expect(formatFilterLabel('single-speed')).toBe('Single-speed')
  expect(
    inventoryFilterOptions([
      mazda,
      equinox,
      vehicle({ id: 'copy', make: 'Mazda', year: 2025, body_style: 'SUV' }),
    ]),
  ).toMatchObject({
    makes: ['Chevrolet', 'Mazda'],
    bodyStyles: ['sedan', 'SUV'],
    years: [2025, 2019],
    fuels: ['diesel', 'gasoline'],
    drivetrains: ['AWD', 'FWD'],
    transmissions: ['automatic', 'manual'],
    provinces: ['Ontario', 'Quebec'],
  })
})
