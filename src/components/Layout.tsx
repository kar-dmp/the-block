import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import { NavLink, Outlet } from 'react-router'
import { Search } from './Search.tsx'

const links = [
  { to: '/', label: 'Inventory', end: true },
  { to: '/bids', label: 'Bids', end: false },
]

export function Layout() {
  return (
    <div className="app">
      <AppBar position="sticky" color="primary" elevation={0}>
        <Toolbar
          sx={{
            display: 'grid',
            alignItems: 'center',
            columnGap: 2,
            rowGap: 1,
            gridTemplateColumns: { xs: '1fr auto', sm: '1fr minmax(0, 28rem) 1fr' },
            gridTemplateAreas: {
              xs: '"brand nav" "search search"',
              sm: '"brand search nav"',
            },
          }}
        >
          <Box sx={{ gridArea: 'brand', minWidth: 0 }}>
            <NavLink to="/" className="brand" end>
              <img
                src={`${import.meta.env.BASE_URL}logo-light.svg`}
                alt="The Block"
                width={175}
                height={24}
              />
            </NavLink>
          </Box>
          <Box sx={{ gridArea: 'search', minWidth: 0 }}>
            <Search />
          </Box>
          <nav aria-label="Primary" style={{ gridArea: 'nav', justifySelf: 'end' }}>
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </Toolbar>
      </AppBar>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
