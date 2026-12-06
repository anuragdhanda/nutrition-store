import { SITE } from '@/data/site'

/** Build a WhatsApp deep link with a pre-filled, URL-encoded message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function productEnquiryLink(productName: string, price?: string) {
  return whatsappLink(
    `Hi Shri Ram Nutrition! I want to order ${productName}${price ? ` (${price})` : ''}. Please share availability and delivery details.`,
  )
}
