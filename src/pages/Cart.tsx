import { Alert, Box, Button, Container, Divider, IconButton, Stack, Typography } from '@mui/material'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import { Link as RouterLink } from 'react-router-dom'
import { products, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, setQuantity, remove } = useCart()
  const lines = items.map(line => ({ line, product: products.find(p => p.id === line.productId) })).filter(x => x.product)
  const subtotal = lines.reduce((sum, x) => sum + x.product!.price * x.line.quantity, 0)
  if (!lines.length) return <Container maxWidth="md" sx={{ py: 12, textAlign: 'center' }}><Typography className="eyebrow">YOUR AURELLE BAG</Typography><Typography variant="h2" sx={{ mt: 1 }}>A little room for wonder.</Typography><Typography color="text.secondary" sx={{ my: 2 }}>Your shopping bag is currently empty.</Typography><Button component={RouterLink} to="/shop" variant="contained">Discover the collection</Button></Container>
  return <Container maxWidth="lg" sx={{ py: 8 }}>
    <Typography className="eyebrow">YOUR AURELLE BAG</Typography><Typography variant="h2" sx={{ mb: 4 }}>Shopping bag</Typography>
    <Stack spacing={2}>
      {lines.map(({ line, product }) => <Box key={line.productId} className="cart-line">
        <img src={product!.image} alt={product!.name} onError={e => { (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300' }}/>
        <Box sx={{ flex: 1 }}><Typography variant="h5">{product!.name}</Typography><Typography color="text.secondary" variant="body2">{formatPrice(product!.price)} each</Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}><Button size="small" onClick={() => setQuantity(line.productId, line.quantity-1)}>−</Button><Typography>{line.quantity}</Typography><Button size="small" onClick={() => setQuantity(line.productId, line.quantity+1)}>+</Button></Stack>
        </Box>
        <Typography fontWeight={700}>{formatPrice(product!.price * line.quantity)}</Typography>
        <IconButton onClick={() => remove(line.productId)} aria-label="Remove item"><DeleteOutlineIcon/></IconButton>
      </Box>)}
    </Stack>
    <Divider sx={{ my: 4 }}/>
    <Box sx={{ maxWidth: 420, ml: 'auto' }}><Stack direction="row" justifyContent="space-between"><Typography color="text.secondary">Subtotal</Typography><Typography fontWeight={700}>{formatPrice(subtotal)}</Typography></Stack><Alert severity="info" sx={{ my: 2 }}>Use NOEL100 at checkout for ₹100 off eligible orders of ₹500 or more.</Alert><Button fullWidth variant="contained" component={RouterLink} to="/checkout">Continue to checkout</Button><Button fullWidth component={RouterLink} to="/shop" sx={{ mt: 1 }}>Continue shopping</Button></Box>
  </Container>
}
