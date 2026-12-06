import type { Category } from '@/types'

export const CATEGORIES: Category[] = [
  {
    slug: 'whey-protein',
    name: 'Whey Protein',
    tagline: 'Build lean muscle',
    icon: 'Zap',
    image: '/images/categories/whey-protein.svg',
  },
  {
    slug: 'mass-gainer',
    name: 'Mass Gainer',
    tagline: 'Add size & strength',
    icon: 'TrendingUp',
    image: '/images/categories/mass-gainer.svg',
  },
  {
    slug: 'creatine',
    name: 'Creatine',
    tagline: 'More power per rep',
    icon: 'Flame',
    image: '/images/categories/creatine.svg',
  },
  {
    slug: 'pre-workout',
    name: 'Pre-Workout',
    tagline: 'Train harder',
    icon: 'Bolt',
    image: '/images/categories/pre-workout.svg',
  },
  {
    slug: 'bcaa-eaa',
    name: 'BCAA / EAA',
    tagline: 'Recover faster',
    icon: 'Droplets',
    image: '/images/categories/bcaa-eaa.svg',
  },
  {
    slug: 'fat-burners',
    name: 'Fat Burners',
    tagline: 'Support fat loss',
    icon: 'Activity',
    image: '/images/categories/fat-burners.svg',
  },
  {
    slug: 'multivitamins',
    name: 'Multivitamins',
    tagline: 'Daily performance',
    icon: 'ShieldPlus',
    image: '/images/categories/multivitamins.svg',
  },
  {
    slug: 'ayurvedic-herbal',
    name: 'Ayurvedic / Herbal',
    tagline: 'Natural support',
    icon: 'Leaf',
    image: '/images/categories/ayurvedic-herbal.svg',
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    tagline: 'Train prepared',
    icon: 'Dumbbell',
    image: '/images/categories/accessories.svg',
  },
]

export const GOAL_CARDS = [
  {
    goal: 'gain' as const,
    eyebrow: 'Build size',
    title: 'Weight Gain',
    description: 'Mass gainers, whey and creatine picked for clean size, strength and recovery.',
    image: '/images/goals/gain.svg',
    cta: 'Shop weight gain',
  },
  {
    goal: 'loss' as const,
    eyebrow: 'Get lean',
    title: 'Weight Loss',
    description: 'Isolates, fat burners and daily essentials to support a leaner, stronger you.',
    image: '/images/goals/loss.svg',
    cta: 'Shop weight loss',
  },
]
