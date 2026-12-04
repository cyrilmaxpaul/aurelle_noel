import { useEffect, useState } from 'react'
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom'
import { Alert, Box, Button, Chip, Container, Grid, IconButton, Rating, Stack, Typography } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import { products, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = products.find(p => p.slug === slug)
  const { add } = useCart()
  const navigate = useNavigate()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    setQty(1)
    setAdded(false)
  }, [slug])
  if (!product) return <Container sx={{ py: 10 }}><Typography variant="h3">Product not found</Typography><Button component={RouterLink} to="/shop">Return to collection</Button></Container>
  const others = products.filter(p => p.id !== product.id)
  const addToBag = () => { add(product, qty); setAdded(true) }
  return <Container maxWidth="lg" sx={{ py: 7 }}>
    <Typography className="eyebrow"><RouterLink to="/shop">THE COLLECTION</RouterLink> / {product.shortName.toUpperCase()}</Typography>
    <Grid container spacing={{ xs: 4, md: 7 }} sx={{ mt: 1 }}>
      <Grid item xs={12} md={6}>
        <Box className="detail-image-wrap">
          <img src={product.image} alt={product.name} className="detail-image"
            onError={e => { (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000&q=90' }}/>
          <Chip label="NOËL COLLECTION 2026" className="detail-image-label"/>
        </Box>
      </Grid>
      <Grid item xs={12} md={6}>
        <Typography className="eyebrow">{product.category}</Typography>
        <Typography variant="h2" sx={{ lineHeight: 1.05, mb: 2 }}>{product.name}</Typography>
        <Stack direction="row" spacing={1} alignItems="center"><Rating value={product.rating} precision={0.1} readOnly size="small"/><Typography variant="body2" color="text.secondary">{product.rating} · {product.reviewCount} demo reviews</Typography></Stack>
        <Typography variant="h5" sx={{ mt: 3 }}>{formatPrice(product.price)} <Typography component="span" color="text.secondary" sx={{ textDecoration: 'line-through', ml: 1 }}>{formatPrice(product.originalPrice)}</Typography></Typography>
        <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.9 }}>{product.story}</Typography>
        <Box sx={{ my: 3 }}><Typography fontWeight={700} sx={{ mb: 1 }}>A few details</Typography>{product.features.map(f => <Typography key={f} color="text.secondary" sx={{ mb: .7 }}>✦ &nbsp;{f}</Typography>)}</Box>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
          <Typography variant="body2" fontWeight={700}>Quantity</Typography>
          <IconButton size="small" onClick={() => setQty(v => Math.max(1, v-1))}><RemoveIcon/></IconButton>
          <Typography>{qty}</Typography>
          <IconButton size="small" onClick={() => setQty(v => Math.min(10, v+1))}><AddIcon/></IconButton>
        </Stack>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          <Button variant="contained" fullWidth startIcon={<ShoppingBagOutlinedIcon/>} onClick={addToBag}>Add to bag</Button>
          <Button variant="outlined" fullWidth onClick={() => { add(product, qty); navigate('/checkout') }}>Buy now</Button>
        </Stack>
        {added && <Alert severity="success" sx={{ mt: 2 }}>Added to your shopping bag.</Alert>}
        <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 2 }}>Demo product listing. Confirm actual material, capacity and care instructions before making a real purchase claim.</Typography>
        <Box sx={{ mt: 4, borderTop: '1px solid #e7e0d2', pt: 2 }}>
          {product.specifications.map(s => <Stack key={s.label} direction="row" justifyContent="space-between" sx={{ py: 1, borderBottom: '1px solid #eee9df' }}><Typography variant="body2" color="text.secondary">{s.label}</Typography><Typography variant="body2">{s.value}</Typography></Stack>)}
        </Box>
      </Grid>
    </Grid>
    <Box sx={{ mt: 9 }}><Typography variant="h3" sx={{ mb: 3 }}>You may also adore</Typography><Grid container spacing={3}>{others.map(p => <Grid item xs={12} sm={6} key={p.id}><ProductCard product={p}/></Grid>)}</Grid></Box>
    <Box sx={{ mt: 8, p: 3, bgcolor: '#f3efe5' }}><Typography variant="h4">A note from AURELLE</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>Ratings and reviews on this concept store are illustrative sample content. No customer purchases or verified reviews are represented.</Typography></Box>
  </Container>
}
