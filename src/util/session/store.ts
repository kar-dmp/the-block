import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type PlacedBid = {
  vehicleId: string
  amount: number
  placedAt: string
}

export type SessionData = {
  bids: PlacedBid[]
}

type SessionStore = SessionData & {
  placeBid: (vehicleId: string, amount: number, placedAt?: string) => void
  resetSession: () => void
}

export const sessionStorageKey = 'the-block.session'

const emptySession = (): SessionData => ({
  bids: [],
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
  }
}

export const useSession = create<SessionStore>()(
  persist(
    (set, get) => ({
      ...emptySession(),
      placeBid: (vehicleId, amount, placedAt = new Date().toISOString()) => {
        set({ bids: [...get().bids, { vehicleId, amount, placedAt }] })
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
      }),
      merge: (persisted, current) => ({
        ...current,
        ...parseSession(persisted),
      }),
    },
  ),
)
