import { Alert, Button, Container, Typography, Box } from '@mui/material'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import { Link as RouterLink } from 'react-router-dom'

export default function OrderSuccess() {
  let order: any = null
  try { order = JSON.parse(localStorage.getItem('aurelle-last-order') || 'null') } catch { order = null }
  return <Container maxWidth="sm" sx={{ py: 12, textAlign: 'center' }}>
    <CheckCircleOutlineIcon color="success" sx={{ fontSize: 76 }}/>
    <Typography className="eyebrow" sx={{ mt: 2 }}>AURELLE · ORDER RECEIVED</Typography>
    <Typography variant="h2" sx={{ mt: 1 }}>A little joy is on its way.</Typography>
    <Typography color="text.secondary" sx={{ mt: 2 }}>Your demo order has been created successfully.</Typography>
    {order && <Box className="order-summary" sx={{ textAlign: 'left', mt: 4 }}><Typography variant="h6">Order {order.id}</Typography><Typography color="text.secondary" variant="body2">{new Date(order.createdAt).toLocaleString()}</Typography><Typography sx={{ mt: 2 }}>Demo total: <b>₹{order.total.toLocaleString('en-IN')}</b></Typography></Box>}
    <Alert severity="info" sx={{ mt: 3, textAlign: 'left' }}>This is a simulated order confirmation. No payment or shipment has occurred.</Alert>
    <Button component={RouterLink} to="/track-order" variant="contained" fullWidth sx={{ mt: 3 }}>View demo order tracking</Button>
    <Button component={RouterLink} to="/shop" fullWidth sx={{ mt: 1 }}>Continue exploring</Button>
  </Container>
}
