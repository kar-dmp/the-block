import { useState } from 'react'
import GridViewIcon from '@mui/icons-material/GridView'
import ViewListIcon from '@mui/icons-material/ViewList'
import Box from '@mui/material/Box'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import { VehicleCard, type VehicleCardLayout } from '../components/VehicleCard/index.ts'
import { vehicles } from '../util/data/vehicles.ts'

export function InventoryPage() {
  const [layout, setLayout] = useState<VehicleCardLayout>('list')

  return (
    <section>
      <Box
        component="header"
        className="page-header"
        sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}
      >
        <div>
          <h1>Inventory</h1>
          <p>{vehicles.length} vehicles listed by selling dealerships.</p>
        </div>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={layout}
          aria-label="Inventory layout"
          onChange={(_, next: VehicleCardLayout | null) => {
            if (next) setLayout(next)
          }}
          sx={{ flexShrink: 0 }}
        >
          <ToggleButton value="list" aria-label="List" sx={{ gap: 0.75, textTransform: 'none' }}>
            <ViewListIcon sx={{ fontSize: 16 }} />
            List
          </ToggleButton>
          <ToggleButton value="grid" aria-label="Grid" sx={{ gap: 0.75, textTransform: 'none' }}>
            <GridViewIcon sx={{ fontSize: 16 }} />
            Grid
          </ToggleButton>
        </ToggleButtonGroup>
      </Box>
      <Box
        component="ul"
        sx={{
          listStyle: 'none',
          m: 0,
          mt: 2,
          p: 0,
          display: 'grid',
          gap: 2,
          alignItems: 'stretch',
          gridTemplateColumns:
            layout === 'list' ? '1fr' : { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
        }}
      >
        {vehicles.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} layout={layout} />
        ))}
      </Box>
    </section>
  )
}
