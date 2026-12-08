import { useEffect } from 'react'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import { Link as RouterLink, useNavigate, useOutletContext } from 'react-router'
import { VehicleCard } from '../../components/VehicleCard/index.ts'
import { latestUserBid } from '../../util/bids.ts'
import { formatMoney } from '../../util/data/vehicles.ts'
import { useSession } from '../../util/session/store.ts'
import type { BidOutletContext } from './BidFlowLayout.tsx'

export function BidRecordedPage() {
  const { vehicle } = useOutletContext<BidOutletContext>()
  const bids = useSession((state) => state.bids)
  const bid = latestUserBid(bids, vehicle.id)
  const navigate = useNavigate()

  useEffect(() => {
    if (bid) return
    navigate(`/vehicles/${vehicle.id}/bid`, { replace: true })
  }, [bid, navigate, vehicle.id])

  if (!bid) return null

  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2,
        maxWidth: 480,
        mx: 'auto',
        justifyItems: 'center',
        textAlign: 'center',
      }}
    >
      <Chip className="pop-in" icon={<CheckCircleIcon />} label="Bid recorded" color="success" sx={{ fontWeight: 600 }} />
      <Box>
        <Typography color="text.secondary">Your bid</Typography>
        <Typography variant="h3" component="p" sx={{ m: 0 }}>
          {formatMoney(bid.amount)}
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1, width: '100%' }}>
        <Button component={RouterLink} to="/bids" variant="contained" sx={{ flex: 1 }}>
          View your current bids
        </Button>
        <Button component={RouterLink} to="/" variant="outlined" sx={{ flex: 1 }}>
          Back to inventory
        </Button>
      </Box>
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, width: '100%', textAlign: 'left' }}>
        <VehicleCard vehicle={vehicle} layout="grid" />
      </Box>
    </Box>
  )
}
