import { useSyncExternalStore } from 'react'

export type PlacedBid = {
  vehicleId: string
  amount: number
  placedAt: string
}

export type SessionState = {
  bids: PlacedBid[]
  biddingOpensAt: Record<string, number>
}

export const sessionStorageKey = 'the-block.session'

function isPlacedBid(value: unknown): value is PlacedBid {
  if (!value || typeof value !== 'object') return false
  const bid = value as PlacedBid
  return (
    typeof bid.vehicleId === 'string' &&
    typeof bid.amount === 'number' &&
    typeof bid.placedAt === 'string'
  )
}

function isOpensMap(value: unknown): value is Record<string, number> {
  if (!value || typeof value !== 'object') return false
  return Object.values(value).every((opensAt) => typeof opensAt === 'number')
}

export function parseSession(raw: string | null): SessionState {
  if (!raw) return { bids: [], biddingOpensAt: {} }
  try {
    const value = JSON.parse(raw) as Partial<SessionState>
    return {
      bids: Array.isArray(value.bids) ? value.bids.filter(isPlacedBid) : [],
      biddingOpensAt: isOpensMap(value.biddingOpensAt) ? { ...value.biddingOpensAt } : {},
    }
  } catch {
    return { bids: [], biddingOpensAt: {} }
  }
}

function readStorage() {
  try {
    return parseSession(sessionStorage.getItem(sessionStorageKey))
  } catch {
    return { bids: [], biddingOpensAt: {} }
  }
}

function writeStorage(next: SessionState) {
  try {
    sessionStorage.setItem(sessionStorageKey, JSON.stringify(next))
  } catch {
    // Ignore private-mode and quota failures. The in-memory session still works.
  }
}

let state = readStorage()
const listeners = new Set<() => void>()

function setState(next: SessionState) {
  state = next
  writeStorage(state)
  listeners.forEach((listener) => listener())
}

export function getSessionState() {
  return state
}

export function subscribeSession(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useSession() {
  return useSyncExternalStore(subscribeSession, getSessionState, getSessionState)
}

export function resetSession() {
  setState({ bids: [], biddingOpensAt: {} })
}

export function placeBid(vehicleId: string, amount: number, placedAt = new Date().toISOString()) {
  setState({
    ...state,
    bids: [...state.bids, { vehicleId, amount, placedAt }],
  })
}

export function rememberBiddingOpensAt(vehicleId: string, opensAt: number) {
  if (state.biddingOpensAt[vehicleId] != null) return
  setState({
    ...state,
    biddingOpensAt: { ...state.biddingOpensAt, [vehicleId]: opensAt },
  })
}
