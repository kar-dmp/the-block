import { useState } from 'react'
import GridViewIcon from '@mui/icons-material/GridView'
import ViewListIcon from '@mui/icons-material/ViewList'
import Box from '@mui/material/Box'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import { VehicleCard, type VehicleCardLayout } from '../components/VehicleCard/index.ts'
import { vehicles } from '../util/data/vehicles.ts'

export function InventoryPage() {
  const [layout, setLayout] = useState<VehicleCardLayout>('grid')

  return (
    <section>
      <Box
        component="header"
        className="page-header"
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}
      >
        <div>
          <h1>Inventory</h1>
          <p>{vehicles.length} vehicles listed by selling dealerships.</p>
        </div>
        <ToggleButtonGroup
          exclusive
          value={layout}
          aria-label="Inventory layout"
          onChange={(_, next: VehicleCardLayout | null) => {
            if (next) setLayout(next)
          }}
          sx={{
            flexShrink: 0,
            bgcolor: 'background.paper',
            border: 1,
            borderColor: 'divider',
            borderRadius: 3,
            p: 0.5,
            gap: 0.5,
            '& .MuiToggleButtonGroup-grouped, & .MuiToggleButtonGroup-grouped:not(:first-of-type), & .MuiToggleButtonGroup-grouped:not(:last-of-type)': {
              border: 0,
              borderRadius: 2,
              m: 0,
            },
            '& .MuiToggleButton-root': {
              color: '#24332c',
              px: 1.25,
              py: 1,
              '&:hover': {
                bgcolor: 'action.hover',
              },
              '&.Mui-selected': {
                bgcolor: '#e7f0e1',
                color: '#24332c',
                '&:hover': {
                  bgcolor: '#dce8d4',
                },
              },
            },
          }}
        >
          <ToggleButton value="grid" aria-label="Grid">
            <GridViewIcon />
          </ToggleButton>
          <ToggleButton value="list" aria-label="List">
            <ViewListIcon />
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
            layout === 'list' ? '1fr' : { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
        }}
      >
        {vehicles.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} layout={layout} />
        ))}
      </Box>
    </section>
  )
}
