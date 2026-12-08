import { useLayoutEffect, useRef, useState } from 'react'
import Link from '@mui/material/Link'
import Typography, { type TypographyProps } from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router'
import type { Vehicle } from '../../types/vehicle.ts'

const minTitleSize = 13

type VehicleCardSummaryProps = {
  vehicle: Vehicle
  component?: 'h1' | 'h2'
  variant?: TypographyProps['variant']
  linked?: boolean
  includeTrim?: boolean
  fit?: boolean
}

export function VehicleCardSummary({
  vehicle,
  component = 'h2',
  variant = 'subtitle1',
  linked = true,
  includeTrim = true,
  fit = false,
}: VehicleCardSummaryProps) {
  const name = `${vehicle.year} ${vehicle.make} ${vehicle.model}`
  const title = includeTrim ? `${name} ${vehicle.trim}` : name
  const titleRef = useRef<HTMLHeadingElement>(null)
  const [fontSize, setFontSize] = useState<number | null>(null)
  const [wrap, setWrap] = useState(true)

  useLayoutEffect(() => {
    const el = titleRef.current
    if (!fit || !el) return

    const measure = () => {
      if (el.clientWidth === 0) return
      el.style.fontSize = ''
      el.style.whiteSpace = 'nowrap'
      const max = parseFloat(getComputedStyle(el).fontSize)
      if (Number.isNaN(max)) return
      const min = Math.min(max, minTitleSize)
      let size = max
      el.style.fontSize = `${size}px`
      while (size > min && el.scrollWidth > el.clientWidth + 1) {
        size = Math.max(min, size - 0.5)
        el.style.fontSize = `${size}px`
      }
      const stillOverflows = el.scrollWidth > el.clientWidth + 1
      el.style.fontSize = ''
      el.style.whiteSpace = ''
      setFontSize((current) => (current === size ? current : size))
      setWrap((current) => (current === stillOverflows ? current : stillOverflows))
    }

    measure()
    const parent = el.parentElement
    if (!parent || parent.clientWidth === 0 || typeof ResizeObserver === 'undefined') return
    let lastWidth = parent.clientWidth
    const observer = new ResizeObserver(() => {
      if (parent.clientWidth === lastWidth) return
      lastWidth = parent.clientWidth
      measure()
    })
    observer.observe(parent)
    return () => observer.disconnect()
  }, [fit, title])

  return (
    <Typography
      ref={titleRef}
      variant={variant}
      component={component}
      sx={
        fit
          ? {
              fontSize: fontSize == null ? undefined : `${fontSize}px`,
              whiteSpace: wrap ? 'normal' : 'nowrap',
            }
          : undefined
      }
    >
      {linked ? (
        <Link component={RouterLink} to={`/vehicles/${vehicle.id}`} underline="none" color="inherit">
          {title}
        </Link>
      ) : (
        title
      )}
    </Typography>
  )
}
