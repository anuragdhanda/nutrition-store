import { Field } from '@/components/ui/Field'
import { cn } from '@/lib/utils'
import type { AddressValues } from '@/lib/validation'

export type AddressFormErrors = Partial<Record<keyof AddressValues, string>>

export const EMPTY_ADDRESS: AddressValues = {
  fullName: '',
  phone: '',
  line1: '',
  line2: '',
  city: '',
  state: 'Haryana',
  pincode: '',
}

interface AddressFormProps {
  value: AddressValues
  onChange: (patch: Partial<AddressValues>) => void
  errors?: AddressFormErrors
  idPrefix?: string
  className?: string
}

function fieldClass(invalid?: boolean) {
  return cn(
    'input-base',
    invalid && 'border-danger focus:border-danger focus:ring-danger dark:border-danger dark:focus:border-danger',
  )
}

/** Shared Indian delivery address fields used at checkout and in the account area. */
export function AddressForm({
  value,
  onChange,
  errors = {},
  idPrefix = 'address',
  className,
}: AddressFormProps) {
  const id = (name: string) => `${idPrefix}-${name}`
  const describedBy = (name: keyof AddressValues) => (errors[name] ? `${id(name)}-error` : undefined)

  return (
    <div className={cn('grid gap-4 sm:grid-cols-6', className)}>
      <Field id={id('fullName')} label="Full name" required error={errors.fullName} className="sm:col-span-4">
        <input
          id={id('fullName')}
          name="fullName"
          value={value.fullName}
          onChange={(event) => onChange({ fullName: event.target.value })}
          className={fieldClass(Boolean(errors.fullName))}
          placeholder="Name of the person receiving the order"
          autoComplete="name"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={describedBy('fullName')}
        />
      </Field>

      <Field id={id('phone')} label="Mobile number" required error={errors.phone} className="sm:col-span-2">
        <input
          id={id('phone')}
          name="phone"
          type="tel"
          inputMode="numeric"
          value={value.phone}
          onChange={(event) => onChange({ phone: event.target.value })}
          className={fieldClass(Boolean(errors.phone))}
          placeholder="10-digit mobile"
          autoComplete="tel"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={describedBy('phone')}
        />
      </Field>

      <Field id={id('line1')} label="Address line 1" required error={errors.line1} className="sm:col-span-6">
        <input
          id={id('line1')}
          name="line1"
          value={value.line1}
          onChange={(event) => onChange({ line1: event.target.value })}
          className={fieldClass(Boolean(errors.line1))}
          placeholder="House number, street, area or landmark"
          autoComplete="address-line1"
          aria-invalid={Boolean(errors.line1)}
          aria-describedby={describedBy('line1')}
        />
      </Field>

      <Field id={id('line2')} label="Address line 2" hint="Optional — apartment, floor or nearby landmark." className="sm:col-span-6">
        <input
          id={id('line2')}
          name="line2"
          value={value.line2 ?? ''}
          onChange={(event) => onChange({ line2: event.target.value })}
          className="input-base"
          placeholder="Optional"
          autoComplete="address-line2"
        />
      </Field>

      <Field id={id('city')} label="City / town" required error={errors.city} className="sm:col-span-2">
        <input
          id={id('city')}
          name="city"
          value={value.city}
          onChange={(event) => onChange({ city: event.target.value })}
          className={fieldClass(Boolean(errors.city))}
          placeholder="Narwana"
          autoComplete="address-level2"
          aria-invalid={Boolean(errors.city)}
          aria-describedby={describedBy('city')}
        />
      </Field>

      <Field id={id('state')} label="State" required error={errors.state} className="sm:col-span-2">
        <input
          id={id('state')}
          name="state"
          value={value.state}
          onChange={(event) => onChange({ state: event.target.value })}
          className={fieldClass(Boolean(errors.state))}
          placeholder="Haryana"
          autoComplete="address-level1"
          aria-invalid={Boolean(errors.state)}
          aria-describedby={describedBy('state')}
        />
      </Field>

      <Field id={id('pincode')} label="Pincode" required error={errors.pincode} className="sm:col-span-2">
        <input
          id={id('pincode')}
          name="pincode"
          inputMode="numeric"
          value={value.pincode}
          onChange={(event) => onChange({ pincode: event.target.value.replace(/\D/g, '').slice(0, 6) })}
          className={fieldClass(Boolean(errors.pincode))}
          placeholder="126116"
          autoComplete="postal-code"
          aria-invalid={Boolean(errors.pincode)}
          aria-describedby={describedBy('pincode')}
        />
      </Field>
    </div>
  )
}
