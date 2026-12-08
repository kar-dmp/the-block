import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Toolbar from '@mui/material/Toolbar'
import { NavLink, Outlet, useLocation } from 'react-router'

const links = [
  { to: '/', label: 'Inventory', end: true },
  { to: '/bids', label: 'Bids', end: false },
]

export function Layout() {
  const { pathname } = useLocation()

  return (
    <div className="app">
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          bgcolor: 'rgba(255, 255, 255, 0.82)',
          color: 'text.primary',
          borderBottom: 1,
          borderColor: 'divider',
          backdropFilter: 'saturate(1.4) blur(16px)',
        }}
      >
        <Toolbar sx={{ position: 'relative' }}>
          <Box sx={{ minWidth: 0 }}>
            <NavLink to="/" className="brand" end>
              <Box
                component="img"
                className="brand-wordmark"
                src={`${import.meta.env.BASE_URL}logo-light.svg`}
                alt="The Block"
                width={175}
                height={24}
                sx={{ display: { xs: 'none', sm: 'block' } }}
              />
              <Box
                component="img"
                className="brand-mark"
                src={`${import.meta.env.BASE_URL}OPENLANE_CircleMark1.svg`}
                alt="The Block"
                width={32}
                height={32}
                sx={{ display: { xs: 'block', sm: 'none' } }}
              />
            </NavLink>
          </Box>
          <Box
            component="nav"
            aria-label="Primary"
            sx={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              display: 'flex',
            }}
          >
            {links.map((link) => (
              <Button
                key={link.to}
                component={NavLink}
                to={link.to}
                end={link.end}
                color="inherit"
                disableElevation
                sx={{
                  position: 'relative',
                  px: 1.5,
                  color: 'grey.500',
                  fontSize: '1.0625rem',
                  fontWeight: 500,
                  transition: 'color 180ms ease, background-color 180ms ease',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    left: 14,
                    right: 14,
                    bottom: 6,
                    height: 2,
                    borderRadius: 999,
                    bgcolor: 'primary.main',
                    transform: 'scaleX(0)',
                    transition: 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
                  },
                  '&:hover': {
                    color: 'text.primary',
                    backgroundColor: 'transparent',
                  },
                  '&.active': {
                    color: 'text.primary',
                    fontWeight: 700,
                  },
                  '&.active::after': {
                    transform: 'scaleX(1)',
                  },
                }}
              >
                {link.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </AppBar>
      <main>
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
