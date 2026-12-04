import { Button, Card, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material'
import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined'
import { Link as RouterLink } from 'react-router-dom'
import type { Product } from '../data/products'
import { formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  return <Card className="product-card">
    <RouterLink to={`/product/${product.slug}`} className="product-image-link">
      <CardMedia component="img" image={product.image} alt={product.name} className="product-card-image"
        onError={e => { (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900&q=85' }} />
      <Chip label={product.tag} size="small" className="product-chip" />
    </RouterLink>
    <CardContent sx={{ p: 2.5 }}>
      <Typography className="eyebrow">{product.category}</Typography>
      <Typography component={RouterLink} to={`/product/${product.slug}`} variant="h5" className="product-title">{product.name}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ minHeight: 42, mt: 1 }}>{product.description}</Typography>
      <Stack direction="row" spacing={1} alignItems="baseline" sx={{ mt: 2 }}>
        <Typography fontWeight={700}>{formatPrice(product.price)}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>{formatPrice(product.originalPrice)}</Typography>
      </Stack>
      <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
        <Button fullWidth variant="outlined" component={RouterLink} to={`/product/${product.slug}`}>Discover</Button>
        <Button variant="contained" onClick={() => add(product)} aria-label={`Add ${product.name} to cart`}><AddShoppingCartOutlinedIcon /></Button>
      </Stack>
    </CardContent>
  </Card>
}
