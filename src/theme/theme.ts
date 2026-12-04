import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#174735', dark: '#0d2c21', light: '#3f765d' },
    secondary: { main: '#b99a58' },
    background: { default: '#fbf8f0', paper: '#fffdf8' },
    text: { primary: '#1e2d25', secondary: '#73776e' },
    success: { main: '#347a52' }
  },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 500 },
    h2: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 500 },
    h3: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 500 },
    h4: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 500 },
    h5: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600 },
    h6: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 }
  },
  shape: { borderRadius: 4 },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 2, padding: '11px 22px', letterSpacing: '.08em' } } },
    MuiCard: { styleOverrides: { root: { borderRadius: 4, boxShadow: '0 10px 35px rgba(24,45,33,.07)' } } }
  }
})
