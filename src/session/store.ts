import { create } from 'zustand'
import type { Vehicle } from '../types/vehicle.ts'

export type SessionState = {
  bidVehicles: Vehicle[]
  placeBid: (vehicle: Vehicle) => void
}

export const useSession = create<SessionState>((set) => ({
  bidVehicles: [],
  placeBid: (vehicle) =>
    set((state) => {
      if (state.bidVehicles.some((bidVehicle) => bidVehicle.id === vehicle.id)) {
        return state
      }

      return { bidVehicles: [...state.bidVehicles, vehicle] }
    }),
}))
