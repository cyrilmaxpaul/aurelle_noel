import { Container, Grid, Typography } from '@mui/material'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

export default function Shop() {
  return <Container maxWidth="lg" sx={{ py: 8 }}>
    <Typography className="eyebrow">AURELLE · NOËL 2026</Typography>
    <Typography variant="h2" sx={{ mb: 1 }}>The collection</Typography>
    <Typography color="text.secondary" sx={{ mb: 4 }}>Discover the two signature pieces in our festive edit.</Typography>
    <Grid container spacing={3}>{products.map(product => <Grid item xs={12} sm={6} key={product.id}><ProductCard product={product}/></Grid>)}</Grid>
  </Container>
}
