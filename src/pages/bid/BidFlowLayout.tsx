import Box from '@mui/material/Box'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Stepper from '@mui/material/Stepper'
import Typography from '@mui/material/Typography'
import { Link, Outlet, useLocation, useParams, useSearchParams } from 'react-router'
import { AuctionClosed } from '../../components/AuctionPanel.tsx'
import { getVehicle } from '../../util/data/vehicles.ts'
import { useAuction } from '../../util/useAuction.ts'
import { BidSummary } from './BidSummary.tsx'
import type { Vehicle } from '../../types/vehicle.ts'

const steps = [
  {
    label: 'Amount',
    title: 'Choose your bid',
    description: "Set your bid amount for this lot. You'll review it before placing it.",
  },
  {
    label: 'Review',
    title: 'Review your bid',
    description: 'Check the amount and the auction information before you confirm.',
  },
  {
    label: 'Done',
    title: 'Bid placed',
    description: "Your bid was recorded in this demo. It doesn't mean you've won the auction.",
  },
] as const

export type BidOutletContext = {
  vehicle: Vehicle
}

function stepIndex(pathname: string) {
  if (pathname.endsWith('/review')) return 1
  if (pathname.endsWith('/done')) return 2
  return 0
}

export function BidFlowLayout() {
  const { id } = useParams()
  const vehicle = id ? getVehicle(id) : undefined
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  const step = stepIndex(pathname)

  if (!vehicle) {
    return (
      <section>
        <h1>Vehicle not found</h1>
        <p>
          <Link to="/">Back to inventory</Link>
        </p>
      </section>
    )
  }

  return <BidFlow vehicle={vehicle} step={step} amount={params.get('amount')} />
}

function BidFlow({
  vehicle,
  step,
  amount,
}: {
  vehicle: Vehicle
  step: number
  amount: string | null
}) {
  const { live, secondsLeft } = useAuction(vehicle)
  const current = steps[step] ?? steps[0]
  const backTo =
    step === 1
      ? `/vehicles/${vehicle.id}/bid${amount ? `?amount=${amount}` : ''}`
      : `/vehicles/${vehicle.id}`

  return (
    <Box component="section" sx={{ display: 'grid', gap: 2 }}>
      <p>
        <Link to={backTo}>{step === 1 ? 'Back to bid amount' : 'Back to vehicle'}</Link>
      </p>
      <Stepper activeStep={step} alternativeLabel>
        {steps.map((item) => (
          <Step key={item.label}>
            <StepLabel>{item.label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <Box>
        <Typography variant="h1" component="h1">
          {current.title}
        </Typography>
        <Typography color="text.secondary">{current.description}</Typography>
      </Box>
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          alignItems: 'start',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 300px' },
        }}
      >
        <Box>
          {live ? <Outlet context={{ vehicle } satisfies BidOutletContext} /> : <AuctionClosed secondsLeft={secondsLeft} />}
        </Box>
        <BidSummary vehicle={vehicle} live={live} />
      </Box>
    </Box>
  )
}
