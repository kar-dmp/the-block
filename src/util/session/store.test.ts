import { parseSession, sessionStorageKey, useSession } from './store.ts'

beforeEach(() => {
  useSession.getState().resetSession()
})

test('starts with no bids', () => {
  expect(useSession.getState().bids).toEqual([])
})

test('records bids in the order they were placed, including another bid on the same vehicle', () => {
  const { placeBid } = useSession.getState()
  placeBid('jeep', 16000, 't1')
  placeBid('mazda', 21500, 't2')
  placeBid('jeep', 16500, 't3')

  expect(useSession.getState().bids).toEqual([
    { vehicleId: 'jeep', amount: 16000, placedAt: 't1' },
    { vehicleId: 'mazda', amount: 21500, placedAt: 't2' },
    { vehicleId: 'jeep', amount: 16500, placedAt: 't3' },
  ])
})

test('persists the session so a refresh keeps the bids', () => {
  const { placeBid } = useSession.getState()
  placeBid('jeep', 16000, 't1')

  expect(parseSession(sessionStorage.getItem(sessionStorageKey))).toEqual({
    bids: [{ vehicleId: 'jeep', amount: 16000, placedAt: 't1' }],
  })
})

test('ignores stored session data that is not a bid list', () => {
  expect(parseSession('not json')).toEqual({ bids: [] })
  expect(parseSession(JSON.stringify({ bids: [{ amount: 10 }], biddingOpensAt: { jeep: 'soon' } }))).toEqual({
    bids: [],
  })
})
