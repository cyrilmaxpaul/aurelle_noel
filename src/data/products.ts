export type Product = {
  id: string
  slug: string
  name: string
  shortName: string
  category: string
  price: number
  originalPrice: number
  rating: number
  reviewCount: number
  description: string
  story: string
  features: string[]
  specifications: { label: string; value: string }[]
  image: string
  gallery: string[]
  tag: string
}

export const products: Product[] = [
  {
    id: 'hydraelite',
    slug: 'hydraelite',
    name: 'HydraElite Signature Bottle',
    shortName: 'HydraElite Bottle',
    category: 'Everyday Rituals',
    price: 5000,
    originalPrice: 5500,
    rating: 4.9,
    reviewCount: 128,
    description: 'A familiar everyday companion, presented with a little Noël-season ceremony.',
    story: 'Meet the bottle that turns an everyday pause into a considered ritual. Its clear silhouette, orange flip-lock detail and integrated straw make it instantly recognisable. For the Noël Collection, we celebrate the beauty of useful objects.',
    features: ['Flip-lock drinking lid', 'Integrated drinking straw', 'Transparent bottle body', 'Carry-friendly side loops'],
    specifications: [
      { label: 'Product type', value: 'Reusable water bottle' },
      { label: 'Colour', value: 'Clear, grey and orange' },
      { label: 'Design', value: 'Flip-lock lid with straw' },
      { label: 'Care', value: 'Clean according to the product maker’s instructions' }
    ],
    image: '/images/bottle.jpg',
    gallery: ['/images/bottle.jpg'],
    tag: 'BESTSELLER'
  },
  {
    id: 'aromaglow',
    slug: 'aromaglow',
    name: 'AromaGlow Ceramic Burner',
    shortName: 'AromaGlow Burner',
    category: 'Atmosphere & Décor',
    price: 3500,
    originalPrice: 3900,
    rating: 4.8,
    reviewCount: 86,
    description: 'A sculptural ceramic accent that brings warmth and character to a quiet corner.',
    story: 'A soft, sculptural silhouette with a tactile ceramic finish. The AromaGlow burner is styled as a small centrepiece for slow evenings, thoughtful gifting and seasonal interiors.',
    features: ['Sculptural ceramic form', 'Open central chamber', 'Decorative cut-out details', 'Designed as a tabletop accent'],
    specifications: [
      { label: 'Product type', value: 'Ceramic aroma/oil burner' },
      { label: 'Colour', value: 'Warm natural beige' },
      { label: 'Material', value: 'Ceramic (as presented)' },
      { label: 'Care', value: 'Handle gently; follow safe-use instructions' }
    ],
    image: '/images/aromaglow.jpg',
    gallery: ['/images/aromaglow.jpg'],
    tag: 'NOËL EDITION'
  }
]

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
