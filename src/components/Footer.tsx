import { Box, Container, Divider, Grid, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

export default function Footer() {
  return <Box component="footer" className="footer">
    <Container maxWidth="lg">
      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <Typography className="footer-brand">AURELLE</Typography>
          <Typography variant="body2" sx={{ maxWidth: 340, color: 'rgba(255,255,255,.68)', mt: 1 }}>
            Everyday essentials, reimagined for the extraordinary. Discover the Noël Collection.
          </Typography>
        </Grid>
        <Grid item xs={6} md={3}>
          <Typography className="footer-label">EXPLORE</Typography>
          <Typography component={RouterLink} to="/shop" className="footer-link">The Collection</Typography>
          <Typography component={RouterLink} to="/cart" className="footer-link">Shopping Bag</Typography>
        </Grid>
        <Grid item xs={6} md={4}>
          <Typography className="footer-label">THE FINE PRINT</Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,.65)' }}>Demo store · No real payments · Sample reviews and order tracking.</Typography>
        </Grid>
      </Grid>
      <Divider sx={{ borderColor: 'rgba(255,255,255,.18)', my: 4 }} />
      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,.55)' }}>© 2026 AURELLE HOME & LIFESTYLE · A FICTIONAL ADVERTISING CONCEPT</Typography>
    </Container>
  </Box>
}
