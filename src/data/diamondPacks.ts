
export interface DiamondPack {
  id: string;
  name: string;
  quantity: number;
  price: number;
  originalPrice: number;
  image: string;
  type: 'diamond';
}

export interface SpecialPass {
  id: string;
  name: string;
  description: string;
  price: number;
  badge: {
    text: string;
    variant: 'default' | 'error' | 'warning';
    icon: string;
  };
  buttonText: string;
  type: 'pass';
}

export interface EventBundle {
  id: string;
  name: string;
  description: string;
  badge: {
    text: string;
    variant: 'default' | 'error' | 'warning';
    icon: string;
  };
  buttonText: string;
  type: 'event';
}

export const diamondPacks: DiamondPack[] = [
  {
    id: 'diamond-1',
    name: '11 Diamonds',
    quantity: 11,
    price: 25,
    originalPrice: 29,
    image: '/placeholder.svg',
    type: 'diamond',
  },
  {
    id: 'diamond-2',
    name: '22 Diamonds',
    quantity: 22,
    price: 49,
    originalPrice: 59,
    image: '/placeholder.svg',
    type: 'diamond',
  },
  {
    id: 'diamond-3',
    name: '56 Diamonds',
    quantity: 56,
    price: 129,
    originalPrice: 149,
    image: '/placeholder.svg',
    type: 'diamond',
  },
  {
    id: 'diamond-4',
    name: '112 Diamonds',
    quantity: 112,
    price: 249,
    originalPrice: 299,
    image: '/placeholder.svg',
    type: 'diamond',
  },
  {
    id: 'diamond-5',
    name: '168 Diamonds',
    quantity: 168,
    price: 399,
    originalPrice: 449,
    image: '/placeholder.svg',
    type: 'diamond',
  },
  {
    id: 'diamond-6',
    name: '282 Diamonds',
    quantity: 282,
    price: 649,
    originalPrice: 749,
    image: '/placeholder.svg',
    type: 'diamond',
  },
  {
    id: 'diamond-7',
    name: '568 Diamonds',
    quantity: 568,
    price: 1299,
    originalPrice: 1499,
    image: '/placeholder.svg',
    type: 'diamond',
  },
  {
    id: 'diamond-8',
    name: '1156 Diamonds',
    quantity: 1156,
    price: 2599,
    originalPrice: 2999,
    image: '/placeholder.svg',
    type: 'diamond',
  },
  {
    id: 'diamond-9',
    name: '2312 Diamonds',
    quantity: 2312,
    price: 4999,
    originalPrice: 5999,
    image: '/placeholder.svg',
    type: 'diamond',
  },
];

export const specialPasses: SpecialPass[] = [
  {
    id: 'pass-1',
    name: 'Weekly Diamond Pass',
    description: 'Get bonus diamonds every day for a week',
    price: 249,
    badge: {
      text: 'Popular',
      variant: 'default',
      icon: 'star',
    },
    buttonText: 'Subscribe Now',
    type: 'pass',
  },
  {
    id: 'pass-2',
    name: 'Starlight Membership',
    description: 'Exclusive skins and weekly rewards',
    price: 799,
    badge: {
      text: 'Premium',
      variant: 'error',
      icon: 'crown',
    },
    buttonText: 'Get Membership',
    type: 'pass',
  },
  {
    id: 'pass-3',
    name: 'Twilight Pass',
    description: 'Premium rewards and exclusive content',
    price: 399,
    badge: {
      text: 'New',
      variant: 'warning',
      icon: 'moon',
    },
    buttonText: 'Get Pass',
    type: 'pass',
  },
];

export const eventBundles: EventBundle[] = [
  {
    id: 'event-1',
    name: 'Naruto Collaboration Bundle',
    description: 'Get exclusive Naruto skins with diamond purchases',
    badge: {
      text: 'Exclusive',
      variant: 'error',
      icon: 'zap',
    },
    buttonText: 'View Bundle',
    type: 'event',
  },
  {
    id: 'event-2',
    name: 'Neobeast Collection',
    description: 'Special diamond bundles with Neobeast skins',
    badge: {
      text: 'Featured',
      variant: 'warning',
      icon: 'star',
    },
    buttonText: 'View Collection',
    type: 'event',
  },
];
