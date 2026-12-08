import { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { Link as RouterLink, useNavigate, useOutletContext, useSearchParams } from 'react-router'
import {
  canPlaceBid,
  highestBid,
  isBelowReserve,
  readBidAmount,
} from '../../util/bids.ts'
import { formatMoney } from '../../util/data/vehicles.ts'
import { moneyOr } from '../../util/moneyOr.ts'
import { useSession } from '../../util/session/store.ts'
import type { BidOutletContext } from './BidFlowLayout.tsx'

function AmountRow({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
      <Typography color="text.secondary">{label}</Typography>
      <Typography>{value}</Typography>
    </Box>
  )
}

export function ReviewBidPage() {
  const { vehicle } = useOutletContext<BidOutletContext>()
  const bids = useSession((state) => state.bids)
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const amount = readBidAmount(params.get('amount'))
  const valid = amount != null && canPlaceBid(vehicle, bids, amount, true)
  const [placing, setPlacing] = useState(false)
  const placed = useRef(false)

  useEffect(() => {
    if (placed.current || valid) return
    navigate(`/vehicles/${vehicle.id}/bid`, { replace: true })
  }, [navigate, valid, vehicle.id])

  if (!valid || amount == null) return null

  const offer = amount
  const highest = highestBid(vehicle, bids)
  const belowReserve = isBelowReserve(vehicle, offer)

  function confirm() {
    const session = useSession.getState()
    if (placed.current || !canPlaceBid(vehicle, session.bids, offer, true)) return
    placed.current = true
    setPlacing(true)
    session.placeBid(vehicle.id, offer)
    navigate(`/vehicles/${vehicle.id}/bid/recorded`, { replace: true })
  }

  return (
    <Card>
      <CardContent sx={{ display: 'grid', gap: 2 }}>
        <Box>
          <Typography color="text.secondary">You're offering</Typography>
          <Typography variant="h3" component="p" sx={{ m: 0 }}>
            {formatMoney(offer)}
          </Typography>
        </Box>
        <AmountRow
          label="Current bid"
          value={highest != null ? formatMoney(highest) : 'No bids yet'}
        />
        <AmountRow label="Reserve price" value={moneyOr(vehicle.reserve_price)} />
        <Typography variant="body2" color="text.secondary">
          {belowReserve
            ? "A bid below the reserve does not meet the seller's minimum. Confirming places your bid; it does not mean you've won."
            : "Confirming places your bid; it does not mean you've won."}
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1 }}>
          <Button variant="contained" onClick={confirm} disabled={placing} sx={{ flex: 1 }}>
            Confirm bid
          </Button>
          <Button
            component={RouterLink}
            to={`/vehicles/${vehicle.id}/bid?amount=${offer}`}
            variant="outlined"
            sx={{ flex: 1 }}
          >
            Edit amount
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}
