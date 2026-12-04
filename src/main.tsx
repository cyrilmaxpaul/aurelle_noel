import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { CssBaseline, ThemeProvider } from '@mui/material'
import App from './App'
import { CartProvider } from './context/CartContext'
import { theme } from './theme/theme'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline/>
      <BrowserRouter>
        <CartProvider><App/></CartProvider>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
)
