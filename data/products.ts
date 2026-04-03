export interface HachiProduct {
  id: string
  name: string
  description: string
  price: string
  rating: number
  image: string
  features: string[]
}

export interface FeatureHighlight {
  title: string
  description: string
  position: 'left' | 'right'
  image: string
}

export const hachiProducts: HachiProduct[] = [
  {
    id: 'veg-ramen',
    name: 'Veg Ramen',
    description: 'Curly noodles in rich spicy broth, topped with corn, capsicum, spring onions & sesame seeds. Spice levels 🌶️ 1–3.',
    price: '₹90',
    rating: 4.9,
    image: '/hachi/veg-ramen.jpg',
    features: ['Curly Noodles', 'Spicy Broth', 'Fresh Veggies']
  },
  {
    id: 'cheese-ramen',
    name: 'Cheese Ramen',
    description: 'All the goodness of Veg Ramen with a generous melted cheese layer on top.',
    price: '₹100',
    rating: 4.8,
    image: '/hachi/cheese-ramen.jpg',
    features: ['Melted Cheese', 'Spicy Broth', 'Corn & Capsicum']
  },
  {
    id: 'paneer-momo',
    name: 'Paneer Momo',
    description: 'Handcrafted dumplings stuffed with spiced paneer, served with fiery red chutney and cooling mayo.',
    price: '₹60 / ₹90',
    rating: 4.7,
    image: '/hachi/momo.jpg',
    features: ['Handmade', 'Red Chutney', 'Mayo']
  },
  {
    id: 'kurkure-momo',
    name: 'Kurkure Momo',
    description: 'Crispy, crunchy twisted momos with a bold spiced coating. The crowd favourite.',
    price: '₹60 / ₹90',
    rating: 4.9,
    image: '/hachi/kurkure-momo.jpg',
    features: ['Crispy Shell', 'Spice Dusted', 'Street Style']
  },
  {
    id: 'cheese-maggi',
    name: 'Cheese Maggi',
    description: 'Classic Maggi elevated with generous cheese pull, loaded with veggies.',
    price: '₹70',
    rating: 4.6,
    image: '/hachi/maggi.jpg',
    features: ['Cheese Pull', 'Loaded Veggies', 'Street Comfort']
  }
]

export const hachiFeatures: FeatureHighlight[] = [
  {
    title: 'Fairy Light Ambience',
    description: 'Dine under cascading wisteria and warm fairy lights in Gwalior\'s most dreamy outdoor setup.',
    position: 'left',
    image: '/hachi/exterior-1.jpg'
  },
  {
    title: 'Handcrafted Every Bowl',
    description: 'Every ramen bowl is assembled fresh — real curly noodles, real broth, real toppings. No shortcuts.',
    position: 'right',
    image: '/hachi/ramen-overhead.jpg'
  },
  {
    title: 'Spice Your Way',
    description: 'Ramen comes in 3 spice levels. Whether you\'re mild or fire-tongued, we\'ve got your bowl.',
    position: 'left',
    image: '/hachi/ramen-bowl-2.jpg'
  },
  {
    title: 'Gwalior\'s Hidden Gem',
    description: 'Sector 3, Vinay Nagar. Tucked away, worth finding. Rated 4.9 by 39 visitors and counting.',
    position: 'right',
    image: '/hachi/welcome-banner.jpg'
  }
]
