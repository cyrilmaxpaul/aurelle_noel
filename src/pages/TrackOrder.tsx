import { Alert, Box, Button, Container, Step, StepLabel, Stepper, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

const stages = ['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered']

export default function TrackOrder() {
  let order: any = null
  try { order = JSON.parse(localStorage.getItem('aurelle-last-order') || 'null') } catch { order = null }
  return <Container maxWidth="md" sx={{ py: 9 }}>
    <Typography className="eyebrow">AURELLE ORDER CARE</Typography><Typography variant="h2" sx={{ mb: 2 }}>Follow the journey.</Typography>
    {!order ? <Alert severity="info">No demo order found in this browser yet.</Alert> : <>
      <Box className="order-summary" sx={{ mb: 4 }}><Typography variant="h5">Order {order.id}</Typography><Typography color="text.secondary" variant="body2">Placed {new Date(order.createdAt).toLocaleString()}</Typography><Typography sx={{ mt: 1 }}>Current demo status: <b>Order Placed</b></Typography></Box>
      <Alert severity="warning" sx={{ mb: 3 }}>This is a visual demo timeline, not live courier tracking. The order is not actually being shipped.</Alert>
      <Stepper activeStep={0} orientation="vertical">{stages.map(stage => <Step key={stage}><StepLabel>{stage}</StepLabel></Step>)}</Stepper>
      <Typography color="text.secondary" variant="body2" sx={{ mt: 3 }}>The remaining stages are shown to demonstrate the intended tracking interface.</Typography>
    </>}
    <Button component={RouterLink} to="/shop" variant="contained" sx={{ mt: 4 }}>Back to the collection</Button>
  </Container>
}
