import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined'
import { Link as RouterLink } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

export default function Home() {
  return <>
    <Box className="hero">
      <div className="hero-glow" />
      <Container maxWidth="lg" className="hero-inner">
        <Typography className="hero-kicker">AURELLE PRESENTS · THE NOËL COLLECTION 2026</Typography>
        <Typography variant="h1" className="hero-title">A little wonder<br/><em>in the everyday.</em></Typography>
        <Typography className="hero-copy">Thoughtful essentials. A festive point of view.<br/>A collection made for giving — and keeping.</Typography>
        <Stack direction="row" spacing={2} flexWrap="wrap" sx={{ mt: 4 }}>
          <Button component={RouterLink} to="/shop" variant="contained" color="secondary" endIcon={<ArrowForwardIcon />}>Explore the collection</Button>
          <Button component={RouterLink} to="/#story" variant="outlined" className="hero-outline">Our Christmas story</Button>
        </Stack>
        <Box className="hero-seal"><AutoAwesomeOutlinedIcon /><span>THE<br/>GIFTING<br/>EDITION</span></Box>
      </Container>
      <div className="hero-bottom">GIVE SOMETHING ORDINARY A LITTLE EXTRAORDINARY</div>
    </Box>

    <Container maxWidth="lg" sx={{ py: { xs: 7, md: 11 } }}>
      <Box className="section-heading">
        <Typography className="eyebrow">CURATED FOR THE SEASON</Typography>
        <Typography variant="h2">The Noël edit</Typography>
        <Typography color="text.secondary">Two everyday objects. A new way to see them.</Typography>
      </Box>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        {products.map(product => <Grid item xs={12} sm={6} key={product.id}><ProductCard product={product}/></Grid>)}
      </Grid>
    </Container>

    <Box className="story-band" id="story">
      <Container maxWidth="lg">
        <Grid container spacing={5} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography className="eyebrow light">THE AURELLE POINT OF VIEW</Typography>
            <Typography variant="h2" className="story-title">Luxury is not always<br/><em>what you own.</em></Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography className="story-copy">Sometimes, it is the care with which an everyday object is chosen, presented and gifted. AURELLE celebrates familiar essentials through the lens of festive design — reminding us that a little imagination can make the everyday feel special.</Typography>
            <Button component={RouterLink} to="/shop" color="secondary" variant="outlined" sx={{ mt: 3 }}>Shop the Noël edit</Button>
          </Grid>
        </Grid>
      </Container>
    </Box>

    <Container maxWidth="lg" sx={{ py: 9 }}>
      <Grid container spacing={2}>
        {['A thoughtful little ritual', 'A gift with a story', 'A festive point of view'].map((item, i) =>
          <Grid item xs={12} md={4} key={item}>
            <Box className="value-card"><Typography className="value-number">0{i+1}</Typography><Typography variant="h5">{item}</Typography><Typography color="text.secondary" variant="body2" sx={{ mt: 1 }}>Everyday essentials, styled for the season and made memorable through presentation.</Typography></Box>
          </Grid>
        )}
      </Grid>
    </Container>
  </>
}
