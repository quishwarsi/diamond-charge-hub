
// Define the new diamond pack structure with categories
export interface DiamondPackNew {
  id: string;
  diamonds: number;
  price: number;
  imageUrl?: string;
  badge?: {
    text: string;
    variant: 'default' | 'error' | 'warning';
  };
}

export interface DiamondCategory {
  id: string;
  name: string;
  imageKey: string;
  packs: DiamondPackNew[];
}

// Low Diamond Packs
const lowPacks: DiamondPackNew[] = [
  { id: 'low-1', diamonds: 11, price: 20 },
  { id: 'low-2', diamonds: 14, price: 25 },
  { id: 'low-3', diamonds: 44, price: 75 },
  { id: 'low-4', diamonds: 56, price: 80 },
  { id: 'low-5', diamonds: 86, price: 110 },
  { id: 'low-6', diamonds: 112, price: 160 },
  { id: 'low-7', diamonds: 119, price: 170 },
  { id: 'low-8', diamonds: 140, price: 210 },
  { id: 'low-9', diamonds: 172, price: 220 },
];

// Medium Diamond Packs
const mediumPacks: DiamondPackNew[] = [
  { id: 'med-1', diamonds: 257, price: 320 },
  { id: 'med-2', diamonds: 275, price: 340 },
  { id: 'med-3', diamonds: 312, price: 399 },
  { id: 'med-4', diamonds: 361, price: 450 },
  { id: 'med-5', diamonds: 429, price: 540 },
  { id: 'med-6', diamonds: 514, price: 640, badge: { text: 'Popular', variant: 'default' } },
  { id: 'med-7', diamonds: 570, price: 720 },
  { id: 'med-8', diamonds: 706, price: 850, badge: { text: 'Best Deal', variant: 'error' } },
  { id: 'med-9', diamonds: 734, price: 899 },
  { id: 'med-10', diamonds: 803, price: 980 },
  { id: 'med-11', diamonds: 900, price: 1110 },
];

// High Packs (Divided into two categories)
const highPacks1: DiamondPackNew[] = [
  { id: 'high-1', diamonds: 1049, price: 1280 },
  { id: 'high-2', diamonds: 1412, price: 1700 },
  { id: 'high-3', diamonds: 1468, price: 1780 },
  { id: 'high-4', diamonds: 2195, price: 2600 },
  { id: 'high-5', diamonds: 2398, price: 2880 },
  { id: 'high-6', diamonds: 3009, price: 3600, badge: { text: 'Best Value', variant: 'warning' } },
  { id: 'high-7', diamonds: 3688, price: 4300 },
];

const highPacks2: DiamondPackNew[] = [
  { id: 'high-8', diamonds: 5532, price: 6400 },
  { id: 'high-9', diamonds: 6046, price: 7040 },
  { id: 'high-10', diamonds: 9288, price: 10500 },
];

export const diamondCategories: DiamondCategory[] = [
  { id: 'low', name: 'Low Packs (11 - 172 Diamonds)', imageKey: '11-172.png', packs: lowPacks },
  { id: 'medium', name: 'Medium Packs (257 - 900 Diamonds)', imageKey: '257-900.png', packs: mediumPacks },
  { id: 'high1', name: 'High Packs (1049 - 3688 Diamonds)', imageKey: '900-5000.png', packs: highPacks1 },
  { id: 'high2', name: 'Premium Packs (5532 - 9288 Diamonds)', imageKey: '5000-9288.png', packs: highPacks2 },
];

export interface SpecialPass {
  id: string;
  name: string;
  description: string;
  price: number;
  imageKey: string;
  buttonText: string;
  badge: {
    text: string;
    variant: 'default' | 'error' | 'warning';
    icon: string;
  };
}

export const specialPasses: SpecialPass[] = [
  {
    id: 'twilight',
    name: 'Twilight Pass',
    description: 'Get exclusive skins and weekly diamonds',
    price: 799,
    imageKey: 'ml-twilight.png',
    buttonText: 'Purchase Pass',
    badge: {
      text: 'Popular',
      variant: 'default',
      icon: 'star'
    }
  },
  {
    id: 'starlight',
    name: 'Starlight Membership',
    description: 'Unlock premium skins and rewards',
    price: 1099,
    imageKey: 'maxresdefault.png',
    buttonText: 'Join Now',
    badge: {
      text: 'Premium',
      variant: 'warning',
      icon: 'crown'
    }
  },
  {
    id: 'weekly',
    name: 'Weekly Diamond Pass',
    description: 'Claim 150 diamonds daily for a week',
    price: 499,
    imageKey: 'diamondpass.png',
    buttonText: 'Get Weekly Pass',
    badge: {
      text: 'Best Value',
      variant: 'error',
      icon: 'moon'
    }
  }
];
