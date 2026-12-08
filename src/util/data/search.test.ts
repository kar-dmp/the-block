import { searchVehicles } from './search.ts'
import { vehicles } from './vehicles.ts'

test('returns every vehicle when the query is blank', () => {
  expect(searchVehicles('')).toBe(vehicles)
  expect(searchVehicles('   ')).toBe(vehicles)
})

test('matches make, model, and city across words', () => {
  const results = searchVehicles('mazda cx-5 mississauga')

  expect(results.map((vehicle) => vehicle.id)).toContain(
    '4e3cd74f-bb88-4efe-b234-bcb2f7474b40',
  )
  expect(results.every((vehicle) => vehicle.make === 'Mazda' && vehicle.city === 'Mississauga')).toBe(
    true,
  )
})

test('treats cx5 and cx-5 as the same model', () => {
  const withHyphen = searchVehicles('CX-5').map((vehicle) => vehicle.id)
  const withoutHyphen = searchVehicles('cx5').map((vehicle) => vehicle.id)

  expect(withoutHyphen).toEqual(withHyphen)
  expect(withHyphen.length).toBeGreaterThan(0)
})

test('matches a partial vin', () => {
  const results = searchVehicles('CG2UAF4T')

  expect(results).toHaveLength(1)
  expect(results[0]?.vin).toBe('CG2UAF4T8LRBBVWJY')
})

test('returns no vehicles when nothing matches', () => {
  expect(searchVehicles('not-a-real-vehicle')).toEqual([])
})
