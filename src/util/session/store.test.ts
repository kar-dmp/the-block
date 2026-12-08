import { parseSession, sessionStorageKey, useSession } from './store.ts'

beforeEach(() => {
  useSession.getState().resetSession()
})

test('starts with no bids', () => {
  const { bids, biddingOpensAt } = useSession.getState()
  expect(bids).toEqual([])
  expect(biddingOpensAt).toEqual({})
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

test('remembers when bidding opens and does not restart the countdown', () => {
  const { rememberBiddingOpensAt } = useSession.getState()
  rememberBiddingOpensAt('mazda', 100)
  rememberBiddingOpensAt('mazda', 999)

  expect(useSession.getState().biddingOpensAt).toEqual({ mazda: 100 })
})

test('persists the session so a refresh keeps the bids', () => {
  const { placeBid, rememberBiddingOpensAt } = useSession.getState()
  placeBid('jeep', 16000, 't1')
  rememberBiddingOpensAt('mazda', 100)

  expect(parseSession(sessionStorage.getItem(sessionStorageKey))).toEqual({
    bids: [{ vehicleId: 'jeep', amount: 16000, placedAt: 't1' }],
    biddingOpensAt: { mazda: 100 },
  })
})

test('ignores stored session data that is not a bid list', () => {
  expect(parseSession('not json')).toEqual({ bids: [], biddingOpensAt: {} })
  expect(parseSession(JSON.stringify({ bids: [{ amount: 10 }], biddingOpensAt: { jeep: 'soon' } }))).toEqual({
    bids: [],
    biddingOpensAt: {},
  })
})
