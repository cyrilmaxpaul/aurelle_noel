import {
  getCountries,
  getCountryCallingCode,
  parsePhoneNumberFromString,
  type CountryCode,
} from 'libphonenumber-js'

export interface CheckoutFormState {
  name: string
  email: string
  phoneCountry: CountryCode
  phone: string
  address: string
  city: string
  state: string
  pincode: string
  payment: string
}

export type ValidatedField = 'name' | 'email' | 'phone' | 'address' | 'city' | 'state' | 'pincode'
export type FormErrors = Partial<Record<ValidatedField, string>>

export interface CountryOption {
  code: CountryCode
  name: string
  callingCode: string
}

const regionNames =
  typeof Intl !== 'undefined' && 'DisplayNames' in Intl
    ? new Intl.DisplayNames(['en'], { type: 'region' })
    : null

/** All countries supported by libphonenumber-js, with India pinned first. */
export const COUNTRY_OPTIONS: CountryOption[] = getCountries()
  .map((code) => ({
    code,
    name: regionNames?.of(code) ?? code,
    callingCode: getCountryCallingCode(code),
  }))
  .sort((a, b) => {
    if (a.code === 'IN') return -1
    if (b.code === 'IN') return 1
    return a.name.localeCompare(b.name)
  })

/** Validates a single delivery form field and returns an error message or empty string. */
export function validateField(field: ValidatedField, form: CheckoutFormState): string {
  const value = form[field].trim()

  switch (field) {
    case 'name':
      if (!value) return 'Full name is required.'
      if (value.length < 2) return 'Enter at least 2 characters.'
      if (!/^[A-Za-z\s.'-]+$/.test(value)) return 'Use letters, spaces, or . \' - only.'
      return ''

    case 'email':
      if (!value) return 'Email address is required.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.'
      return ''

    case 'phone': {
      if (!value) return 'Phone number is required.'
      if (form.phoneCountry === 'IN' && value.length !== 10) {
        return 'Enter a 10-digit Indian mobile number.'
      }
      const parsed = parsePhoneNumberFromString(value, form.phoneCountry)
      if (!parsed || !parsed.isValid()) {
        return form.phoneCountry === 'IN'
          ? 'Enter a valid 10-digit Indian phone number.'
          : 'Enter a valid phone number for the selected country.'
      }
      return ''
    }

    case 'address':
      if (!value) return 'Delivery address is required.'
      if (value.length < 10) return 'Enter a complete address (at least 10 characters).'
      if (!/[A-Za-z0-9]/.test(value)) return 'Address must include street or building details.'
      return ''

    case 'pincode':
      if (!value) return 'PIN code is required.'
      if (!/^[1-9][0-9]{5}$/.test(value)) return 'Enter a valid 6-digit Indian PIN code.'
      return ''

    case 'city':
      if (!value) return 'City is required.'
      return ''

    case 'state':
      if (!value) return 'State is required.'
      return ''
  }
}

const VALIDATED_FIELDS: ValidatedField[] = ['name', 'email', 'phone', 'address', 'pincode', 'city', 'state']

/** Validates all delivery fields and returns a map of field errors. */
export function validateAllFields(form: CheckoutFormState): FormErrors {
  const errors: FormErrors = {}
  for (const field of VALIDATED_FIELDS) {
    const message = validateField(field, form)
    if (message) errors[field] = message
  }
  return errors
}

/** Formats a valid phone number into E.164 (e.g. +919876543210). */
export function formatPhoneE164(phone: string, country: CountryCode): string {
  return parsePhoneNumberFromString(phone, country)?.number ?? phone
}
