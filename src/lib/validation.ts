import type { Address } from '@/types'

export type AddressValues = Omit<Address, 'id' | 'label'>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(value: string) {
  return EMAIL_PATTERN.test(value.trim())
}

/** Strip spaces, dashes and an optional +91 prefix, leaving a 10-digit Indian mobile number. */
export function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, '')
  if (digits.length > 10 && digits.startsWith('91')) return digits.slice(-10)
  return digits
}

export function isValidPhone(value: string) {
  return /^[6-9]\d{9}$/.test(normalizePhone(value))
}

export function isValidPincode(value: string) {
  return /^[1-9]\d{5}$/.test(value.trim())
}

/** Shared checkout/account address validation. */
export function validateAddress(values: AddressValues): Partial<Record<keyof AddressValues, string>> {
  const errors: Partial<Record<keyof AddressValues, string>> = {}

  if (values.fullName.trim().length < 2) errors.fullName = 'Enter the full name for delivery.'
  if (!isValidPhone(values.phone)) errors.phone = 'Enter a valid 10-digit mobile number.'
  if (values.line1.trim().length < 5) errors.line1 = 'Enter the house, street or landmark.'
  if (values.city.trim().length < 2) errors.city = 'Enter the city or town.'
  if (values.state.trim().length < 2) errors.state = 'Enter the state.'
  if (!isValidPincode(values.pincode)) errors.pincode = 'Enter a valid 6-digit pincode.'

  return errors
}
