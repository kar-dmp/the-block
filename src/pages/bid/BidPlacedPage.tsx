import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { Link as RouterLink, Navigate, useOutletContext } from 'react-router'
import { latestUserBid } from '../../util/bids.ts'
import { formatMoney } from '../../util/data/vehicles.ts'
import { useSession } from '../../util/session/store.ts'
import type { BidOutletContext } from './BidFlowLayout.tsx'

export function BidPlacedPage() {
  const { vehicle } = useOutletContext<BidOutletContext>()
  const bids = useSession((state) => state.bids)
  const latest = latestUserBid(bids, vehicle.id)

  if (!latest) return <Navigate to={`/vehicles/${vehicle.id}`} replace />

  return (
    <Card>
      <CardContent sx={{ display: 'grid', gap: 2 }}>
        <Typography
          variant="body2"
          sx={{
            justifySelf: 'start',
            px: 1,
            py: 0.5,
            borderRadius: 999,
            bgcolor: 'secondary.light',
            color: 'secondary.contrastText',
          }}
        >
          Bid recorded
        </Typography>
        <Box>
          <Typography color="text.secondary">Your bid</Typography>
          <Typography variant="h3" component="p" sx={{ m: 0 }}>
            {formatMoney(latest.amount)}
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          Watch current bids to see whether your offer is still the highest. No real bid or payment
          was submitted.
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1 }}>
          <Button
            component={RouterLink}
            to={`/vehicles/${vehicle.id}/bids`}
            variant="contained"
            sx={{ flex: 1 }}
          >
            View current bids
          </Button>
          <Button
            component={RouterLink}
            to={`/vehicles/${vehicle.id}`}
            variant="outlined"
            sx={{ flex: 1 }}
          >
            Back to vehicle
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}
