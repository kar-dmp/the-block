import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type PlacedBid = {
  vehicleId: string
  amount: number
  placedAt: string
}

export type SessionData = {
  bids: PlacedBid[]
  biddingOpensAt: Record<string, number>
}

type SessionStore = SessionData & {
  placeBid: (vehicleId: string, amount: number, placedAt?: string) => void
  rememberBiddingOpensAt: (vehicleId: string, opensAt: number) => void
  resetSession: () => void
}

export const sessionStorageKey = 'the-block.session'

const emptySession = (): SessionData => ({
  bids: [],
  biddingOpensAt: {},
})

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

export function parseSession(raw: unknown): SessionData {
  let value = raw
  if (typeof raw === 'string') {
    if (!raw) return emptySession()
    try {
      value = JSON.parse(raw) as unknown
    } catch {
      return emptySession()
    }
  }

  if (!value || typeof value !== 'object') return emptySession()

  const record = value as Record<string, unknown>
  const source =
    record.state && typeof record.state === 'object'
      ? (record.state as Record<string, unknown>)
      : record

  return {
    bids: Array.isArray(source.bids) ? source.bids.filter(isPlacedBid) : [],
    biddingOpensAt: isOpensMap(source.biddingOpensAt) ? { ...source.biddingOpensAt } : {},
  }
}

export const useSession = create<SessionStore>()(
  persist(
    (set, get) => ({
      ...emptySession(),
      placeBid: (vehicleId, amount, placedAt = new Date().toISOString()) => {
        set({ bids: [...get().bids, { vehicleId, amount, placedAt }] })
      },
      rememberBiddingOpensAt: (vehicleId, opensAt) => {
        if (get().biddingOpensAt[vehicleId] != null) return
        set({
          biddingOpensAt: { ...get().biddingOpensAt, [vehicleId]: opensAt },
        })
      },
      resetSession: () => {
        set(emptySession())
      },
    }),
    {
      name: sessionStorageKey,
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        bids: state.bids,
        biddingOpensAt: state.biddingOpensAt,
      }),
      merge: (persisted, current) => ({
        ...current,
        ...parseSession(persisted),
      }),
    },
  ),
)
