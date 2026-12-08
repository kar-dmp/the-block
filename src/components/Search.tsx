import { useState } from 'react'
import Autocomplete from '@mui/material/Autocomplete'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useNavigate } from 'react-router'
import { searchVehicles } from '../util/data/search.ts'
import type { Vehicle } from '../types/vehicle.ts'

function vehicleLabel(vehicle: Vehicle) {
  return `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`
}

export function Search() {
  const navigate = useNavigate()
  const [inputValue, setInputValue] = useState('')
  const [open, setOpen] = useState(false)
  const query = inputValue.trim()
  const options = query ? searchVehicles(inputValue) : []

  return (
    <Autocomplete
      sx={{ width: '100%' }}
      size="small"
      open={open && query.length > 0}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      options={options}
      filterOptions={(found) => found}
      getOptionLabel={vehicleLabel}
      getOptionKey={(vehicle) => vehicle.id}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      inputValue={inputValue}
      onInputChange={(_, value) => setInputValue(value)}
      value={null}
      onChange={(_, vehicle) => {
        if (!vehicle) return
        setInputValue('')
        navigate(`/vehicles/${vehicle.id}`)
      }}
      autoHighlight
      forcePopupIcon={false}
      clearOnBlur={false}
      noOptionsText="No vehicles found"
      renderOption={(props, vehicle) => {
        const { key, ...optionProps } = props
        return (
          <li key={key} {...optionProps}>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2">{vehicleLabel(vehicle)}</Typography>
              <Typography variant="body2" color="text.secondary">
                {vehicle.city}, {vehicle.province}
              </Typography>
            </Box>
          </li>
        )
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Search vehicles"
          slotProps={{
            ...params.slotProps,
            htmlInput: {
              ...params.slotProps.htmlInput,
              'aria-label': 'Search vehicles',
            },
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              bgcolor: 'background.paper',
              borderRadius: '999px',
            },
          }}
        />
      )}
      slotProps={{
        listbox: {
          sx: { maxHeight: 320 },
        },
      }}
    />
  )
}
