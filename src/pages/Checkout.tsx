import { useMemo, useState } from 'react'
import { Alert, Box, Button, Container, Grid, MenuItem, TextField, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { products, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'

type FormState = { name: string; email: string; phone: string; address: string; city: string; state: string; pincode: string; payment: string }
const empty: FormState = { name: '', email: '', phone: '', address: '', city: '', state: '', pincode: '', payment: 'UPI (demo)' }

export default function Checkout() {
  const { items, clear } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState<FormState>(empty)
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const lines = useMemo(() => items.map(line => ({ line, product: products.find(p => p.id === line.productId) })).filter(x => x.product), [items])
  const subtotal = lines.reduce((sum, x) => sum + x.product!.price * x.line.quantity, 0)
  const discount = promoApplied && subtotal >= 500 ? 100 : 0
  const total = subtotal - discount

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === 'NOEL100' && subtotal >= 500) { setPromoApplied(true); setPromoError('') }
    else { setPromoApplied(false); setPromoError(subtotal < 500 ? 'Your order must be at least ₹500.' : 'That promo code is not valid. Try NOEL100.') }
  }

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (!lines.length) { setError('Your bag is empty. Add a product before checkout.'); return }
    if (Object.entries(form).some(([key, value]) => key !== 'payment' && !value.trim())) { setError('Please complete all delivery fields.'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError('Enter a valid email address.'); return }
    if (!/^[0-9]{6}$/.test(form.pincode)) { setError('Enter a valid 6-digit postal code.'); return }
    setError(''); setBusy(true)
    window.setTimeout(() => {
      const order = { id: `AUR-${Date.now().toString().slice(-8)}`, createdAt: new Date().toISOString(), customer: form, lines: lines.map(x => ({ productId: x.product!.id, name: x.product!.name, price: x.product!.price, quantity: x.line.quantity, image: x.product!.image })), subtotal, discount, total, status: 'Order Placed', demo: true }
      localStorage.setItem('aurelle-last-order', JSON.stringify(order))
      clear()
      navigate('/order-success')
    }, 900)
  }

  if (!lines.length) return <Container sx={{ py: 10 }}><Typography variant="h3">Your bag is empty</Typography><Button onClick={() => navigate('/shop')}>Shop the collection</Button></Container>
  return <Container maxWidth="lg" sx={{ py: 8 }}>
    <Typography className="eyebrow">A SECURE-LOOKING DEMO CHECKOUT</Typography><Typography variant="h2" sx={{ mb: 4 }}>Make it yours.</Typography>
    <Alert severity="warning" sx={{ mb: 3 }}>Demonstration checkout only. No payment is processed and no real order is placed. Do not enter real payment details.</Alert>
    <Grid container spacing={5}>
      <Grid item xs={12} md={7}>
        <Box component="form" onSubmit={placeOrder} sx={{ display: 'grid', gap: 2 }}>
          <Typography variant="h4">Delivery details</Typography>
          <TextField label="Full name" required value={form.name} onChange={e => setForm({...form,name:e.target.value})}/>
          <TextField label="Email address" type="email" required value={form.email} onChange={e => setForm({...form,email:e.target.value})}/>
          <TextField label="Phone number" required value={form.phone} onChange={e => setForm({...form,phone:e.target.value})}/>
          <TextField label="Address" required multiline minRows={2} value={form.address} onChange={e => setForm({...form,address:e.target.value})}/>
          <Grid container spacing={2}>
            <Grid item xs={6}><TextField fullWidth label="City" required value={form.city} onChange={e => setForm({...form,city:e.target.value})}/></Grid>
            <Grid item xs={6}><TextField fullWidth label="State" required value={form.state} onChange={e => setForm({...form,state:e.target.value})}/></Grid>
            <Grid item xs={6}><TextField fullWidth label="PIN code" required value={form.pincode} onChange={e => setForm({...form,pincode:e.target.value})}/></Grid>
            <Grid item xs={6}><TextField fullWidth select label="Demo payment method" value={form.payment} onChange={e => setForm({...form,payment:e.target.value})}><MenuItem value="UPI (demo)">UPI (demo)</MenuItem><MenuItem value="Card (demo)">Card (demo)</MenuItem><MenuItem value="Cash on delivery (demo)">Cash on delivery (demo)</MenuItem></TextField></Grid>
          </Grid>
          {error && <Alert severity="error">{error}</Alert>}
          <Button type="submit" variant="contained" size="large" disabled={busy}>{busy ? 'Preparing your demo order…' : `Place demo order · ${formatPrice(total)}`}</Button>
        </Box>
      </Grid>
      <Grid item xs={12} md={5}>
        <Box className="order-summary">
          <Typography variant="h4" sx={{ mb: 2 }}>Your selection</Typography>
          {lines.map(({line,product}) => <Box key={line.productId} className="summary-line"><Typography>{product!.name} × {line.quantity}</Typography><Typography>{formatPrice(product!.price*line.quantity)}</Typography></Box>)}
          <Box sx={{ display: 'flex', gap: 1, mt: 3 }}><TextField size="small" fullWidth label="Promo code" value={promo} onChange={e => setPromo(e.target.value)} /><Button variant="outlined" onClick={applyPromo}>Apply</Button></Box>
          {promoApplied && <Alert severity="success" sx={{ mt: 1 }}>NOEL100 applied — ₹100 off.</Alert>}
          {promoError && <Alert severity="error" sx={{ mt: 1 }}>{promoError}</Alert>}
          <Box className="summary-line"><Typography color="text.secondary">Subtotal</Typography><Typography>{formatPrice(subtotal)}</Typography></Box>
          <Box className="summary-line"><Typography color="text.secondary">Discount</Typography><Typography color="success.main">−{formatPrice(discount)}</Typography></Box>
          <Box className="summary-line total-line"><Typography fontWeight={700}>Total</Typography><Typography fontWeight={700}>{formatPrice(total)}</Typography></Box>
        </Box>
      </Grid>
    </Grid>
  </Container>
}
