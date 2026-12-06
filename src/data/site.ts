/** Central business information. Update these values when the shop details change. */
export const SITE = {
  name: 'Shri Ram Nutrition',
  shortName: 'SRN',
  tagline: 'Weight Gain & Weight Loss Experts',
  hindiTagline: 'Sahi Nutrition, Asli Result',
  phoneDisplay: '+91 98444 60555',
  phoneRaw: '+919844460555',
  whatsappNumber: '919844460555',
  email: 'care@shriramnutrition.in',
  address: {
    line1: 'Main Market, Near Bus Stand',
    line2: 'Narwana, Jind',
    state: 'Haryana',
    pincode: '126116',
    full: 'Main Market, Near Bus Stand, Narwana, Jind, Haryana 126116',
  },
  hours: 'Mon–Sun · 9:00 AM – 9:00 PM',
  instagram: 'https://www.instagram.com/shriram.nutrition',
  instagramHandle: '@shriram.nutrition',
  foundedYear: 2018,
  deliveryNote: 'All India delivery · COD available',
  gstNote: 'GSTIN available on invoice',
} as const

export const NAV_LINKS = [
  { label: 'Shop all', to: '/shop' },
  { label: 'Weight gain', to: '/shop?goal=gain' },
  { label: 'Weight loss', to: '/shop?goal=loss' },
  { label: 'Real results', to: '/#results' },
  { label: 'Diet plans', to: '/diet-plans' },
  { label: 'About', to: '/about' },
] as const

export const ANNOUNCEMENTS = [
  'All India Delivery',
  'COD Available',
  '100% Authentic Products',
  'Free Diet Consultation',
] as const
