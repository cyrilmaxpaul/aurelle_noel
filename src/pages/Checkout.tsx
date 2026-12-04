import { useEffect, useMemo, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Grid,
  InputAdornment,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import type { CountryCode } from 'libphonenumber-js'
import { products, formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'
import {
  COUNTRY_OPTIONS,
  formatPhoneE164,
  validateAllFields,
  validateField,
  type CheckoutFormState,
  type FormErrors,
  type ValidatedField,
} from '../utils/checkoutValidation'

const empty: CheckoutFormState = {
  name: '',
  email: '',
  phoneCountry: 'IN',
  phone: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  payment: 'UPI (demo)',
}

export default function Checkout() {
  const { items, clear } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState<CheckoutFormState>(empty)
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({})
  const [pincodeStatus, setPincodeStatus] = useState<'idle' | 'loading' | 'not_found' | 'error'>('idle')
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const lines = useMemo(
    () => items.map((line) => ({ line, product: products.find((p) => p.id === line.productId) })).filter((x) => x.product),
    [items],
  )
  const subtotal = lines.reduce((sum, x) => sum + x.product!.price * x.line.quantity, 0)
  const discount = promoApplied && subtotal >= 500 ? 100 : 0
  const total = subtotal - discount

  // Auto-fill City and State from India Post PIN code API when a valid 6-digit PIN is entered.
  useEffect(() => {
    if (!/^[1-9][0-9]{5}$/.test(form.pincode)) {
      setPincodeStatus('idle')
      return
    }

    const controller = new AbortController()
    setPincodeStatus('loading')

    fetch(`https://api.postalpincode.in/pincode/${form.pincode}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('PIN lookup failed')
        return res.json()
      })
      .then((data) => {
        const entry = Array.isArray(data) ? data[0] : null
        const postOffice = entry?.Status === 'Success' && Array.isArray(entry.PostOffice) ? entry.PostOffice[0] : null
        if (!postOffice) {
          setPincodeStatus('not_found')
          return
        }
        const detectedCity = postOffice.District || postOffice.Block || postOffice.Region || ''
        const detectedState = postOffice.State || ''
        setForm((prev) => ({
          ...prev,
          city: detectedCity || prev.city,
          state: detectedState || prev.state,
        }))
        setFieldErrors((prev) => ({
          ...prev,
          pincode: undefined,
          city: detectedCity ? undefined : prev.city,
          state: detectedState ? undefined : prev.state,
        }))
        setPincodeStatus('idle')
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setPincodeStatus('error')
      })

    return () => controller.abort()
  }, [form.pincode])

  const updateField = (field: ValidatedField, value: string) => {
    const nextForm = { ...form, [field]: value }
    setForm(nextForm)
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: validateField(field, nextForm) || undefined }))
    }
  }

  const handleBlur = (field: ValidatedField) => {
    const message = validateField(field, form)
    setFieldErrors((prev) => ({ ...prev, [field]: message || undefined }))
  }

  const handlePhoneCountryChange = (country: CountryCode) => {
    const maxLen = country === 'IN' ? 10 : 15
    const nextPhone = form.phone.replace(/\D/g, '').slice(0, maxLen)
    const nextForm: CheckoutFormState = { ...form, phoneCountry: country, phone: nextPhone }
    setForm(nextForm)
    if (fieldErrors.phone || nextPhone) {
      setFieldErrors((prev) => ({ ...prev, phone: validateField('phone', nextForm) || undefined }))
    }
  }

  const handlePhoneChange = (raw: string) => {
    const maxLen = form.phoneCountry === 'IN' ? 10 : 15
    const digits = raw.replace(/\D/g, '').slice(0, maxLen)
    updateField('phone', digits)
  }

  const handlePincodeChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 6)
    updateField('pincode', digits)
  }

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === 'NOEL100' && subtotal >= 500) {
      setPromoApplied(true)
      setPromoError('')
    } else {
      setPromoApplied(false)
      setPromoError(subtotal < 500 ? 'Your order must be at least ₹500.' : 'That promo code is not valid. Try NOEL100.')
    }
  }

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (!lines.length) {
      setError('Your bag is empty. Add a product before checkout.')
      return
    }
    const errors = validateAllFields(form)
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      setError('Please fix the highlighted delivery fields before placing your order.')
      return
    }

    setError('')
    setBusy(true)
    const customerPayload = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: formatPhoneE164(form.phone, form.phoneCountry),
      address: form.address.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode.trim(),
    }

    window.setTimeout(() => {
      const order = {
        id: `AUR-${Date.now().toString().slice(-8)}`,
        createdAt: new Date().toISOString(),
        customer: customerPayload,
        lines: lines.map((x) => ({
          productId: x.product!.id,
          name: x.product!.name,
          price: x.product!.price,
          quantity: x.line.quantity,
          image: x.product!.image,
        })),
        subtotal,
        discount,
        total,
        status: 'Order Placed',
        demo: true,
      }
      localStorage.setItem('aurelle-last-order', JSON.stringify(order))
      clear()
      navigate('/order-success')
    }, 900)
  }

  const selectedCountry = COUNTRY_OPTIONS.find((c) => c.code === form.phoneCountry)

  if (!lines.length) {
    return (
      <Container sx={{ py: 10 }}>
        <Typography variant="h3">Your bag is empty</Typography>
        <Button onClick={() => navigate('/shop')}>Shop the collection</Button>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography className="eyebrow">A SECURE-LOOKING DEMO CHECKOUT</Typography>
      <Typography variant="h2" sx={{ mb: 4 }}>Make it yours.</Typography>
      <Alert severity="warning" sx={{ mb: 3 }}>
        Demonstration checkout only. No payment is processed and no real order is placed. Do not enter real payment details.
      </Alert>
      <Grid container spacing={5}>
        <Grid item xs={12} md={7}>
          <Box component="form" noValidate onSubmit={placeOrder} sx={{ display: 'grid', gap: 2 }}>
            <Typography variant="h4">Delivery details</Typography>
            <TextField
              label="Full name"
              required
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              error={Boolean(fieldErrors.name)}
              helperText={fieldErrors.name}
            />
            <TextField
              label="Email address"
              type="email"
              required
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              error={Boolean(fieldErrors.email)}
              helperText={fieldErrors.email}
            />
            <Grid container spacing={2}>
              <Grid item xs={12} sm={5}>
                <TextField
                  fullWidth
                  select
                  label="Country"
                  value={form.phoneCountry}
                  onChange={(e) => handlePhoneCountryChange(e.target.value as CountryCode)}
                >
                  {COUNTRY_OPTIONS.map((c) => (
                    <MenuItem key={c.code} value={c.code}>
                      {c.name} (+{c.callingCode})
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={7}>
                <TextField
                  fullWidth
                  label="Phone number"
                  required
                  value={form.phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  onBlur={() => handleBlur('phone')}
                  error={Boolean(fieldErrors.phone)}
                  helperText={
                    fieldErrors.phone ||
                    (form.phoneCountry === 'IN' ? '10-digit Indian mobile number' : 'Digits only')
                  }
                  inputProps={{
                    maxLength: form.phoneCountry === 'IN' ? 10 : 15,
                    inputMode: 'numeric',
                  }}
                  InputProps={{
                    startAdornment: selectedCountry ? (
                      <InputAdornment position="start">+{selectedCountry.callingCode}</InputAdornment>
                    ) : undefined,
                  }}
                />
              </Grid>
            </Grid>
            <TextField
              label="Address"
              required
              multiline
              minRows={2}
              value={form.address}
              onChange={(e) => updateField('address', e.target.value)}
              onBlur={() => handleBlur('address')}
              error={Boolean(fieldErrors.address)}
              helperText={fieldErrors.address}
            />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="PIN code"
                  required
                  value={form.pincode}
                  onChange={(e) => handlePincodeChange(e.target.value)}
                  onBlur={() => handleBlur('pincode')}
                  error={Boolean(fieldErrors.pincode) || pincodeStatus === 'not_found'}
                  helperText={
                    fieldErrors.pincode ||
                    (pincodeStatus === 'loading'
                      ? 'Looking up city & state…'
                      : pincodeStatus === 'not_found'
                        ? 'PIN code not found. Enter city and state manually.'
                        : pincodeStatus === 'error'
                          ? 'Could not auto-fill PIN code. Enter city and state manually.'
                          : 'Enter 6-digit PIN to auto-fill city & state')
                  }
                  inputProps={{ maxLength: 6, inputMode: 'numeric' }}
                  InputProps={{
                    endAdornment:
                      pincodeStatus === 'loading' ? (
                        <InputAdornment position="end">
                          <CircularProgress size={16} />
                        </InputAdornment>
                      ) : undefined,
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  select
                  label="Demo payment method"
                  value={form.payment}
                  onChange={(e) => setForm({ ...form, payment: e.target.value })}
                >
                  <MenuItem value="UPI (demo)">UPI (demo)</MenuItem>
                  <MenuItem value="Card (demo)">Card (demo)</MenuItem>
                  <MenuItem value="Cash on delivery (demo)">Cash on delivery (demo)</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="City"
                  required
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  onBlur={() => handleBlur('city')}
                  error={Boolean(fieldErrors.city)}
                  helperText={fieldErrors.city}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="State"
                  required
                  value={form.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  onBlur={() => handleBlur('state')}
                  error={Boolean(fieldErrors.state)}
                  helperText={fieldErrors.state}
                />
              </Grid>
            </Grid>
            {error && <Alert severity="error">{error}</Alert>}
            <Button type="submit" variant="contained" size="large" disabled={busy}>
              {busy ? 'Preparing your demo order…' : `Place demo order · ${formatPrice(total)}`}
            </Button>
          </Box>
        </Grid>
        <Grid item xs={12} md={5}>
          <Box className="order-summary">
            <Typography variant="h4" sx={{ mb: 2 }}>Your selection</Typography>
            {lines.map(({ line, product }) => (
              <Box key={line.productId} className="summary-line">
                <Typography>{product!.name} × {line.quantity}</Typography>
                <Typography>{formatPrice(product!.price * line.quantity)}</Typography>
              </Box>
            ))}
            <Box sx={{ display: 'flex', gap: 1, mt: 3 }}>
              <TextField size="small" fullWidth label="Promo code" value={promo} onChange={(e) => setPromo(e.target.value)} />
              <Button variant="outlined" onClick={applyPromo}>Apply</Button>
            </Box>
            {promoApplied && <Alert severity="success" sx={{ mt: 1 }}>NOEL100 applied — ₹100 off.</Alert>}
            {promoError && <Alert severity="error" sx={{ mt: 1 }}>{promoError}</Alert>}
            <Box className="summary-line">
              <Typography color="text.secondary">Subtotal</Typography>
              <Typography>{formatPrice(subtotal)}</Typography>
            </Box>
            <Box className="summary-line">
              <Typography color="text.secondary">Discount</Typography>
              <Typography color="success.main">−{formatPrice(discount)}</Typography>
            </Box>
            <Box className="summary-line total-line">
              <Typography fontWeight={700}>Total</Typography>
              <Typography fontWeight={700}>{formatPrice(total)}</Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Container>
  )
}
