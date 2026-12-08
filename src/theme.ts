import { alpha, createTheme } from '@mui/material/styles'

const navy = '#0a1b60'
const blue = '#00448f'
const ocean = '#006db1'
const steel = '#163e62'
const denim = '#2f6f9f'
const mist = '#7eafd4'
const ink = '#1c2433'
const muted = '#4e5d73'
const page = '#f6f6f0'
const surface = '#ffffff'
const danger = '#b42318'
const warning = '#b54708'
const success = '#067647'
const cardRadius = 12
const appBarHeight = 64

export const theme = createTheme({
  palette: {
    primary: {
      dark: navy,
      main: blue,
      light: ocean,
      contrastText: surface,
    },
    secondary: {
      dark: steel,
      main: denim,
      light: mist,
      contrastText: surface,
    },
    error: {
      dark: '#7a1a12',
      main: danger,
      light: '#f6d0cb',
      contrastText: surface,
    },
    warning: {
      dark: '#7a3004',
      main: warning,
      light: '#f8e6d4',
      contrastText: ink,
    },
    success: {
      dark: '#054f30',
      main: success,
      light: '#d1eddf',
      contrastText: surface,
    },
    info: {
      dark: navy,
      main: ocean,
      light: '#d3e7f6',
      contrastText: surface,
    },
    grey: {
      50: page,
      100: '#ecebe4',
      200: '#e0ded6',
      300: '#cfcbc0',
      400: '#a8a496',
      500: '#7d7a70',
      600: '#5e5b53',
      700: '#45433d',
      800: '#2c2b27',
      900: ink,
    },
    background: {
      default: page,
      paper: surface,
    },
    text: {
      primary: navy,
      secondary: muted,
    },
    divider: alpha(navy, 0.16),
    action: {
      hover: alpha(blue, 0.08),
      selected: alpha(blue, 0.14),
    },
  },
  typography: {
    fontFamily: '"Segoe UI", system-ui, sans-serif',
    h1: {
      fontSize: '1.75rem',
      fontWeight: 700,
      lineHeight: 1.25,
    },
    h2: {
      fontSize: '1.5rem',
      fontWeight: 700,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.25rem',
      fontWeight: 650,
      lineHeight: 1.35,
    },
    subtitle1: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: cardRadius,
  },
  spacing: 8,
  components: {
    MuiAppBar: {
      defaultProps: {
        color: 'primary',
        elevation: 0,
        position: 'sticky',
      },
      styleOverrides: {
        root: {
          '& .MuiToolbar-root': {
            minHeight: appBarHeight,
          },
        },
      },
    },
    MuiCard: {
      defaultProps: {
        elevation: 0,
        variant: 'outlined',
      },
      styleOverrides: {
        root: {
          backgroundColor: surface,
          borderRadius: cardRadius,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 600,
          textTransform: 'none',
        },
        contained: {
          transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease, background-color 180ms ease',
          '&:hover:not(.Mui-disabled)': {
            transform: 'translateY(-1px)',
            boxShadow: '0 10px 24px rgba(10, 27, 96, 0.18)',
          },
          '&:active:not(.Mui-disabled)': {
            transform: 'translateY(0)',
            boxShadow: 'none',
          },
        },
      },
    },
  },
})
