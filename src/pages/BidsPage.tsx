import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { currentBids } from '../util/bids.ts'
import { formatMoney, vehicles } from '../util/data/vehicles.ts'
import { useSession } from '../util/session/store.ts'

export function BidsPage() {
  const bids = useSession((state) => state.bids)
  const rows = currentBids(vehicles, bids).flatMap((bid) => {
    const vehicle = vehicles.find((item) => item.id === bid.vehicleId)
    return vehicle ? [{ ...bid, vehicle }] : []
  })

  return (
    <section>
      <header className="page-header">
        <h1>Bids</h1>
        <p>
          {rows.length === 0
            ? 'No current bids yet.'
            : `${rows.length} current ${rows.length === 1 ? 'bid' : 'bids'}.`}
        </p>
      </header>
      {rows.length > 0 ? (
        <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 2, p: 0, display: 'grid', gap: 1.5 }}>
          {rows.map(({ vehicle, amount, yours }) => (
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
              <Box sx={{ display: 'grid' }}>
                <Link to={`/vehicles/${vehicle.id}`}>
                  {vehicle.year} {vehicle.make} {vehicle.model} {vehicle.trim}
                </Link>
                {yours ? (
                  <Typography variant="body2" color="text.secondary">
                    Your bid
                  </Typography>
                ) : null}
              </Box>
              <Typography component="span">{formatMoney(amount)}</Typography>
            </Box>
          ))}
        </Box>
      ) : null}
    </section>
  )
}
