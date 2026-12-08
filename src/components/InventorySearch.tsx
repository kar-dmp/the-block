import { useId, useState } from 'react'
import CloseIcon from '@mui/icons-material/Close'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import SearchIcon from '@mui/icons-material/Search'
import TuneIcon from '@mui/icons-material/Tune'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import {
  drawerFilterCount,
  emptyFilters,
  formatFilterLabel,
  hasActiveFilters,
  isMileageBucket,
  mileageBuckets,
  type InventoryFilterOptions,
  type InventoryFilterState,
} from '../util/inventorySearch.ts'

const barFields = ['make', 'bodyStyle', 'year', 'mileage'] as const
const drawerFields = [
  ...barFields,
  'fuel',
  'drivetrain',
  'transmission',
  'province',
] as const

type FilterField = (typeof drawerFields)[number]

type FilterChoice = {
  value: string
  label: string
}

const fieldMeta: Record<FilterField, { label: string; anyLabel: string }> = {
  make: { label: 'Make', anyLabel: 'Any make' },
  bodyStyle: { label: 'Body style', anyLabel: 'Any body style' },
  year: { label: 'Year', anyLabel: 'Any year' },
  mileage: { label: 'Mileage', anyLabel: 'Any mileage' },
  fuel: { label: 'Fuel', anyLabel: 'Any fuel' },
  drivetrain: { label: 'Drivetrain', anyLabel: 'Any drivetrain' },
  transmission: { label: 'Transmission', anyLabel: 'Any transmission' },
  province: { label: 'Province', anyLabel: 'Any province' },
}

const controlSx = {
  '&&': { borderRadius: '12px' },
  height: 44,
  transition: 'border-color 180ms ease, background-color 180ms ease',
  bgcolor: 'background.paper',
  borderColor: 'grey.300',
  color: 'text.primary',
  fontWeight: 500,
  fontSize: '0.9375rem',
  lineHeight: 1,
  px: 1.75,
  whiteSpace: 'nowrap',
  '&:hover': {
    bgcolor: 'background.paper',
    borderColor: 'grey.400',
  },
} as const

export function InventorySearch({
  filters,
  options,
  resultCount,
  onChange,
}: {
  filters: InventoryFilterState
  options: InventoryFilterOptions
  resultCount: number
  onChange: (filters: InventoryFilterState) => void
}) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const titleId = useId()
  const extraCount = drawerFilterCount(filters)
  const noun = resultCount === 1 ? 'vehicle' : 'vehicles'

  return (
    <>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
        <TextField
          value={filters.query}
          placeholder="Search by make, model, or VIN"
          onChange={(event) => onChange({ ...filters, query: event.target.value })}
          sx={{
            flex: '1 1 16rem',
            minWidth: { xs: '100%', sm: '16rem' },
            '& .MuiOutlinedInput-root': {
              height: 44,
              borderRadius: '12px',
              bgcolor: 'background.paper',
              '& .MuiOutlinedInput-input': { py: 0 },
              '& .MuiInputBase-input::placeholder': { color: 'grey.500', opacity: 1 },
              '& fieldset': { borderColor: 'grey.300', borderRadius: '12px' },
              '&:hover fieldset': { borderColor: 'grey.400' },
              '&.Mui-focused fieldset': { borderColor: 'primary.main', borderWidth: 1 },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'grey.500', fontSize: 20 }} />
                </InputAdornment>
              ),
            },
            htmlInput: { 'aria-label': 'Search by make, model, or VIN' },
          }}
        />
        {barFields.map((field) => (
          <FilterMenu
            key={field}
            field={field}
            filters={filters}
            options={options}
            onChange={onChange}
          />
        ))}
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<TuneIcon sx={{ fontSize: 18 }} />}
          aria-haspopup="dialog"
          aria-expanded={drawerOpen}
          aria-label={extraCount > 0 ? `All filters, ${extraCount} selected` : 'All filters'}
          onClick={() => setDrawerOpen(true)}
          sx={{ ...controlSx, flexShrink: 0 }}
        >
          All filters
          {extraCount > 0 ? (
            <Box
              component="span"
              sx={{
                ml: 1,
                minWidth: 20,
                height: 20,
                px: 0.5,
                borderRadius: 999,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                fontSize: '0.75rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {extraCount}
            </Box>
          ) : null}
        </Button>
      </Box>
      {drawerOpen ? (
        <Drawer
          anchor="right"
          open
          onClose={() => setDrawerOpen(false)}
          aria-labelledby={titleId}
          slotProps={{ paper: { sx: { width: 'min(100%, 22.5rem)', p: 3 } } }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
              <div>
                <Typography id={titleId} variant="h3" component="h2">
                  All filters
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {resultCount} {noun}
                </Typography>
              </div>
              <IconButton aria-label="Close filters" onClick={() => setDrawerOpen(false)} sx={{ mt: -0.5, mr: -1 }}>
                <CloseIcon />
              </IconButton>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {drawerFields.map((field) => (
                <FilterMenu
                  key={field}
                  field={field}
                  filters={filters}
                  options={options}
                  onChange={onChange}
                  fullWidth
                />
              ))}
            </Box>
            <Button
              variant="outlined"
              disabled={!hasActiveFilters(filters)}
              onClick={() => onChange({ ...emptyFilters })}
            >
              Clear filters
            </Button>
          </Box>
        </Drawer>
      ) : null}
    </>
  )
}

function FilterMenu({
  field,
  filters,
  options,
  onChange,
  fullWidth = false,
}: {
  field: FilterField
  filters: InventoryFilterState
  options: InventoryFilterOptions
  onChange: (filters: InventoryFilterState) => void
  fullWidth?: boolean
}) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const meta = fieldMeta[field]
  const choices = choicesFor(field, options)
  const value = valueFor(field, filters)
  const selected = choices.find((choice) => choice.value === value)
  const open = Boolean(anchor)

  function select(next: string | null) {
    onChange(withField(filters, field, next))
    setAnchor(null)
  }

  return (
    <>
      <Button
        variant="outlined"
        color="inherit"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={selected ? `${meta.label}: ${selected.label}` : meta.label}
        endIcon={
          <KeyboardArrowDownIcon
            sx={{
              fontSize: 20,
              color: 'grey.600',
              transform: open ? 'rotate(180deg)' : 'none',
              transition: 'transform 150ms ease',
            }}
          />
        }
        onClick={(event) => setAnchor(event.currentTarget)}
        sx={{
          ...controlSx,
          ...(fullWidth ? { width: '100%', justifyContent: 'space-between' } : { flexShrink: 0 }),
        }}
      >
        {selected?.label ?? meta.label}
      </Button>
      {anchor ? (
        <Menu
          anchorEl={anchor}
          open
          onClose={() => setAnchor(null)}
          slotProps={{ paper: { sx: { maxHeight: 320, borderRadius: '12px', mt: 0.5 } } }}
        >
          <MenuItem selected={value === null} onClick={() => select(null)}>
            {meta.anyLabel}
          </MenuItem>
          {choices.map((choice) => (
            <MenuItem key={choice.value} selected={choice.value === value} onClick={() => select(choice.value)}>
              {choice.label}
            </MenuItem>
          ))}
        </Menu>
      ) : null}
    </>
  )
}

function choicesFor(field: FilterField, options: InventoryFilterOptions): FilterChoice[] {
  switch (field) {
    case 'make':
      return labeled(options.makes)
    case 'bodyStyle':
      return labeled(options.bodyStyles)
    case 'year':
      return options.years.map((year) => ({ value: String(year), label: String(year) }))
    case 'mileage':
      return mileageBuckets.map((bucket) => ({ value: bucket.id, label: bucket.label }))
    case 'fuel':
      return labeled(options.fuels)
    case 'drivetrain':
      return labeled(options.drivetrains)
    case 'transmission':
      return labeled(options.transmissions)
    case 'province':
      return labeled(options.provinces)
  }
}

function labeled(values: string[]): FilterChoice[] {
  return values.map((value) => ({ value, label: formatFilterLabel(value) }))
}

function valueFor(field: FilterField, filters: InventoryFilterState) {
  switch (field) {
    case 'year':
      return filters.year === null ? null : String(filters.year)
    case 'mileage':
      return filters.mileage
    case 'make':
      return filters.make
    case 'bodyStyle':
      return filters.bodyStyle
    case 'fuel':
      return filters.fuel
    case 'drivetrain':
      return filters.drivetrain
    case 'transmission':
      return filters.transmission
    case 'province':
      return filters.province
  }
}

function withField(filters: InventoryFilterState, field: FilterField, value: string | null): InventoryFilterState {
  if (field === 'year') {
    if (value === null) return { ...filters, year: null }
    const year = Number(value)
    return { ...filters, year: Number.isInteger(year) ? year : null }
  }
  if (field === 'mileage') {
    return { ...filters, mileage: value !== null && isMileageBucket(value) ? value : null }
  }
  return { ...filters, [field]: value }
}
