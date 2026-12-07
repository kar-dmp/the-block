import { NavLink, Outlet } from 'react-router'

const links = [
  { to: '/', label: 'Inventory', end: true },
  { to: '/bids', label: 'Bids', end: false },
]

export function Layout() {
  return (
    <div className="app">
      <header className="site-header">
        <NavLink to="/" className="brand" end>
          The Block
        </NavLink>
        <nav aria-label="Primary">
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
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}
