import images from './placeholder-images.json';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  priceUnit: string;
  material: string;
  threadCount: string;
  tagline: string;
  description: string;
  bgGradient: string;
  tags: string[];
  badge?: string;
  priming: string;
  frame: string;
  depth: string;
  imageUrl: string;
}

const getImg = (id: string) => images.placeholderImages.find(img => img.id === id)?.imageUrl || '';

export const PRODUCTS: Product[] = [
  {
    id: 'belgian-linen-pro',
    name: 'Belgian Linen Pro',
    category: 'Heritage Series',
    price: 950,
    priceUnit: 'panel',
    material: 'Belgian linen, 100%',
    threadCount: '52 threads/cm²',
    tagline: 'The gold standard for portraiture and fine realism.',
    description: 'Our Heritage Series linen is sourced from the Flanders region, triple-primed with professional-grade acid-free titanium white gesso.',
    bgGradient: 'linear-gradient(135deg, #2c2520 0%, #1a1a18 100%)',
    imageUrl: getImg('linen-pro'),
    tags: ['Linen', 'Stretched', 'Heritage'],
    badge: 'Bestseller',
    priming: 'Triple Primed',
    frame: 'Kiln-Dried European Pine',
    depth: '22mm'
  },
  {
    id: 'cotton-duck-fine',
    name: 'Cotton Duck Fine',
    category: 'Studio Grade',
    price: 950,
    priceUnit: 'panel',
    material: 'Egyptian cotton duck',
    threadCount: '38 threads/cm²',
    tagline: 'Versatile, dependable, and beautifully responsive.',
    description: 'A robust fine-weave cotton canvas ideal for alla prima, impasto, and general studio practice.',
    bgGradient: 'linear-gradient(135deg, #242b35 0%, #1a1a18 100%)',
    imageUrl: getImg('cotton-fine'),
    tags: ['Cotton', 'Stretched', 'Studio'],
    priming: 'Double Primed',
    frame: 'Finger-Jointed Pine',
    depth: '18mm'
  },
  {
    id: 'raw-linen-unprimed',
    name: 'Raw Linen Unprimed',
    category: 'By the Roll',
    price: 950,
    priceUnit: 'metre',
    material: 'Raw Belgian linen',
    threadCount: '48 threads/cm²',
    tagline: 'Total control from size to final varnish.',
    description: 'Museum-grade raw linen for the artist who prefers to prepare their own surfaces with traditional rabbit-skin glue or archival size.',
    bgGradient: 'linear-gradient(135deg, #4a4238 0%, #2c2520 100%)',
    imageUrl: getImg('raw-linen'),
    tags: ['Linen', 'By the Roll'],
    priming: 'Unprimed',
    frame: 'N/A',
    depth: 'N/A'
  },
  {
    id: 'cotton-on-birch',
    name: 'Cotton on Birch Panel',
    category: 'Panel',
    price: 950,
    priceUnit: 'panel',
    material: 'Cotton on Baltic birch',
    threadCount: '42 threads/cm²',
    tagline: 'The rigidity of wood with the weave of cotton.',
    description: 'Double-primed cotton duck hand-mounted on 6mm Baltic birch plywood. Perfect for precision work and mixed media.',
    bgGradient: 'linear-gradient(135deg, #383e42 0%, #1a1a18 100%)',
    imageUrl: getImg('cotton-birch'),
    tags: ['Cotton', 'Panel'],
    badge: 'New',
    priming: 'Double Primed',
    frame: 'Baltic Birch Plywood',
    depth: '6mm'
  },
  {
    id: 'portrait-linen-fine',
    name: 'Portrait Linen Fine',
    category: 'Portrait Series',
    price: 950,
    priceUnit: 'panel',
    material: 'Fine Belgian linen',
    threadCount: '64 threads/cm²',
    tagline: 'Extra fine weave for the most delicate detail.',
    description: 'The finest weave in our collection, offering a near-smooth surface that allows for incredible precision in glazing and detail.',
    bgGradient: 'linear-gradient(135deg, #2c2520 0%, #000 100%)',
    imageUrl: getImg('portrait-fine'),
    tags: ['Linen', 'Stretched', 'Portrait'],
    priming: 'Triple Primed',
    frame: 'Premium Hardwood',
    depth: '22mm'
  },
  {
    id: 'jumbo-cotton-roll',
    name: 'Jumbo Cotton Roll',
    category: 'By the Roll',
    price: 950,
    priceUnit: 'metre',
    material: 'Heavy cotton duck',
    threadCount: '32 threads/cm²',
    tagline: 'Grand scale for grand visions.',
    description: 'Heavyweight cotton duck available in widths up to 3 metres. Triple-primed and ready for large-scale murals and expansive studio work.',
    bgGradient: 'linear-gradient(135deg, #1a1a18 0%, #333 100%)',
    imageUrl: getImg('jumbo-roll'),
    tags: ['Cotton', 'By the Roll'],
    priming: 'Triple Primed',
    frame: 'N/A',
    depth: 'N/A'
  }
];

export const formatPrice = (price: number) => {
  return `KSh ${price.toLocaleString()}`;
};