import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { Link as RouterLink, useOutletContext, useSearchParams } from 'react-router'
import { adjustBid, highestBid, minimumBid, readBidAmount } from '../../util/bids.ts'
import { formatMoney } from '../../util/data/vehicles.ts'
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

export function ChooseBidPage() {
  const { vehicle } = useOutletContext<BidOutletContext>()
  const bids = useSession((state) => state.bids)
  const [params] = useSearchParams()
  const minimum = minimumBid(vehicle, bids)
  const queried = readBidAmount(params.get('amount'))
  const [amount, setAmount] = useState(() =>
    queried != null && queried >= minimum ? queried : minimum,
  )
  const highest = highestBid(vehicle, bids)

  return (
    <Card>
      <CardContent sx={{ display: 'grid', gap: 2 }}>
        <Typography variant="h3" component="h2">
          Your bid amount
        </Typography>
        <AmountRow
          label="Current bid"
          value={highest != null ? formatMoney(highest) : 'No bids yet'}
        />
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button
            variant="outlined"
            aria-label="Decrease bid by $500"
            disabled={amount <= minimum}
            onClick={() => setAmount((current) => adjustBid(current, minimum, -1))}
          >
            −
          </Button>
          <Typography variant="h3" component="p" sx={{ m: 0, flex: 1, textAlign: 'center' }} aria-live="polite">
            <Box key={amount} component="span" className="amount-tick">
              {formatMoney(amount)}
            </Box>
          </Typography>
          <Button
            variant="outlined"
            aria-label="Increase bid by $500"
            onClick={() => setAmount((current) => adjustBid(current, minimum, 1))}
          >
            +
          </Button>
        </Box>
        <AmountRow label="Minimum demo bid" value={formatMoney(minimum)} />
        <Typography variant="body2" color="text.secondary">
          Use − or + to adjust by $500 in this preview.
        </Typography>
        <Button
          component={RouterLink}
          to={`/vehicles/${vehicle.id}/bid/review?amount=${amount}`}
          variant="contained"
        >
          Review bid
        </Button>
      </CardContent>
    </Card>
  )
}
