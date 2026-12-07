import { alpha, createTheme } from '@mui/material/styles'

const navy = '#0a1b60'
const blue = '#00448f'
const ocean = '#006db1'
const cyan = '#0095c2'
const teal = '#00bdc1'
const mint = '#00e3b5'
const surface = '#ffffff'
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
      dark: cyan,
      main: teal,
      light: mint,
      contrastText: navy,
    },
    background: {
      default: surface,
      paper: surface,
    },
    text: {
      primary: navy,
      secondary: ocean,
    },
    divider: alpha(navy, 0.16),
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
      },
    },
  },
})
