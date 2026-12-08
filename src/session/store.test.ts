import { vehicles } from '../util/data/vehicles.ts'
import { useSession } from './store.ts'

const first = vehicles[0]
const second = vehicles[1]

if (!first || !second) {
  throw new Error('Expected the vehicle catalog to include at least two vehicles')
}

beforeEach(() => {
  useSession.setState(useSession.getInitialState(), true)
})

test('starts with no vehicles bid on', () => {
  expect(useSession.getState().bidVehicles).toEqual([])
})

test('records a vehicle when the user places a bid', () => {
  useSession.getState().placeBid(first)

  expect(useSession.getState().bidVehicles).toEqual([first])
})

test('keeps one entry when the user bids on the same vehicle again', () => {
  useSession.getState().placeBid(first)
  useSession.getState().placeBid(first)

  expect(useSession.getState().bidVehicles).toEqual([first])
})

test('keeps bids in the order they were placed', () => {
  useSession.getState().placeBid(first)
  useSession.getState().placeBid(second)

  expect(useSession.getState().bidVehicles).toEqual([first, second])
})
