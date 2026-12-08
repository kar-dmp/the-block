import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { latestBidsByVehicle } from '../util/bids.ts'
import { formatMoney, getVehicle } from '../util/data/vehicles.ts'
import { useSession } from '../util/session/store.ts'

export function BidsPage() {
  const bids = useSession((state) => state.bids)
  const rows = latestBidsByVehicle(bids).flatMap((bid) => {
    const vehicle = getVehicle(bid.vehicleId)
    return vehicle ? [{ bid, vehicle }] : []
  })

  return (
    <section>
      <header className="page-header">
        <h1>Bids</h1>
        {rows.length === 0 ? <p>Bids you place will show up here.</p> : null}
      </header>
      {rows.length > 0 ? (
        <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 2, p: 0, display: 'grid', gap: 1.5 }}>
          {rows.map(({ bid, vehicle }) => (
            <Box
              component="li"
              key={vehicle.id}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 2,
                alignItems: 'baseline',
              }}
            >
              <Link to={`/vehicles/${vehicle.id}`}>
                {vehicle.year} {vehicle.make} {vehicle.model} {vehicle.trim}
              </Link>
              <Typography component="span">{formatMoney(bid.amount)}</Typography>
            </Box>
          ))}
        </Box>
      ) : null}
    </section>
  )
}
