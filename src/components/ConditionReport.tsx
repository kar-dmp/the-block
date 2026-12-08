import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import type { Vehicle } from '../types/vehicle.ts'

export function ConditionReport({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Box
      component="section"
      sx={{
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.paper',
        p: { xs: 2, sm: 2.5 },
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mb: 1.5 }}>
        <Typography variant="h2" component="h2">
          Condition report
        </Typography>
        <Typography
          variant="body2"
          sx={{
            flexShrink: 0,
            px: 1,
            py: 0.25,
            borderRadius: 999,
            bgcolor: 'info.light',
            color: 'primary.dark',
            fontWeight: 700,
          }}
        >
          Grade {vehicle.condition_grade}
        </Typography>
      </Box>
      <Typography>{vehicle.condition_report}</Typography>
      <Divider sx={{ my: 2 }} />
      <Typography sx={{ fontWeight: 700, mb: 0.5 }}>Damage notes</Typography>
      {vehicle.damage_notes.length === 0 ? (
        <Typography color="text.secondary">No damage notes provided.</Typography>
      ) : (
        <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
          {vehicle.damage_notes.map((note, index) => (
            <Typography component="li" key={`${note}-${index}`}>
              {note}
            </Typography>
          ))}
        </Box>
      )}
    </Box>
  )
}
