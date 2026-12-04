import { AppBar, Badge, Box, Button, IconButton, Toolbar, Typography } from '@mui/material'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import MenuIcon from '@mui/icons-material/Menu'
import { Link as RouterLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useState } from 'react'
import Drawer from '@mui/material/Drawer'

export default function Header() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)
  const links = [['Home', '/'], ['The Collection', '/shop'], ['Our Story', '/#story']]
  return <>
    <Box className="announcement">A NOËL CELEBRATION · COMPLIMENTARY FESTIVE WRAPPING ON DEMO ORDERS</Box>
    <AppBar position="sticky" elevation={0} className="main-header">
      <Toolbar className="header-toolbar">
        <IconButton sx={{ display: { md: 'none' }, color: 'inherit' }} onClick={() => setOpen(true)} aria-label="Open menu"><MenuIcon /></IconButton>
        <Typography component={RouterLink} to="/" className="brand-mark">AURELLE<span>HOME & LIFESTYLE</span></Typography>
        <Box className="desktop-nav">
          {links.map(([label, path]) => <Button key={label} component={RouterLink} to={path} color="inherit">{label}</Button>)}
        </Box>
        <IconButton component={RouterLink} to="/cart" color="inherit" aria-label="Shopping cart">
          <Badge badgeContent={count} color="secondary"><ShoppingBagOutlinedIcon /></Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
    <Drawer open={open} onClose={() => setOpen(false)}>
      <Box sx={{ width: 270, p: 3, display: 'grid', gap: 2 }}>
        <Typography variant="h4">AURELLE</Typography>
        {links.map(([label, path]) => <Button key={label} component={RouterLink} to={path} onClick={() => setOpen(false)}>{label}</Button>)}
        <Button component={RouterLink} to="/cart" onClick={() => setOpen(false)}>Shopping bag ({count})</Button>
      </Box>
    </Drawer>
  </>
}
