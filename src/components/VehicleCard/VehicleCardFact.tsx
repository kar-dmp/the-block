import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

type VehicleCardFactProps = {
  label: string
  value: string
}

export function VehicleCardFact({ label, value }: VehicleCardFactProps) {
  return (
    <Box>
      <Typography variant="body2" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2">{value}</Typography>
    </Box>
  )
}
