import entries from './products.json';

export const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path: string) => {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${baseUrl}${clean}` || '/';
};

export type ProductGroup = 'Stoves' | 'Steel kadais' | 'Cast iron tawas';

export type StoveSeries =
  | 'Nano'
  | 'Economy'
  | 'Premium Regular'
  | 'Premium Top Feeder'
  | 'Kadai Stove'
  | 'Steel Kadai'
  | 'Cast Iron Tawa';

export interface Product {
  name: string;
  slug: string;
  group: ProductGroup;
  price: number;
  gst: number;
  specs: Record<string, string>;
  summary: string;
  image: string | null;
}

export const products = entries as Product[];

export const GROUPS: ProductGroup[] = ['Stoves', 'Steel kadais', 'Cast iron tawas'];

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export const totalWithGst = (price: number, gst: number, qty = 1) =>
  (price * qty * (100 + gst)) / 100;

export const formatTotal = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

export const contact = {
  brand: 'Eagle Wood Stove',
  parentCompany: 'Visa Machine Tools',
  sisterCompany: 'Sri Krishna Equipment',
  email: 'eaglewoodstove@gmail.com',
  phones: ['+91 98422 36081', '+91 93632 02433'],
  primaryPhoneHref: 'tel:+919842236081',
  whatsapp: '919842236081', // Primary contact in international format (digits only). Swap to '919363202433' if needed.
  address: 'No. 23, Lakshmi Nagar, Vadavalli Road, Edayarpalayam, Coimbatore – 641025',
};

export function getProductSeries(p: Product): StoveSeries {
  if (p.group === 'Steel kadais') return 'Steel Kadai';
  if (p.group === 'Cast iron tawas') return 'Cast Iron Tawa';
  if (p.name.startsWith('Nano')) return 'Nano';
  if (p.name.startsWith('Economy')) return 'Economy';
  if (p.name.includes('Top Feeder')) return 'Premium Top Feeder';
  if (p.name.includes('Regular')) return 'Premium Regular';
  return 'Kadai Stove';
}

export function getProductCode(p: Product): string {
  if (p.name.includes('KS-')) {
    const match = p.name.match(/KS-\d+/);
    return match ? match[0] : p.slug.toUpperCase();
  }
  if (p.group === 'Stoves') {
    const num = p.name.match(/\b(0\d+)\b/);
    const prefix = p.name.startsWith('Nano')
      ? 'NANO'
      : p.name.startsWith('Economy')
        ? 'ECO'
        : p.name.includes('Top Feeder')
          ? 'PRM-TF'
          : 'PRM';
    return num ? `${prefix}-${num[1]}` : prefix;
  }
  if (p.group === 'Steel kadais') {
    const size = p.specs['Size']?.replace(/\s+/g, '').toUpperCase() || '';
    return `SK-${size}`;
  }
  const tawaTag = p.name.includes('4 ft') ? '4FT' : p.name.includes('3 ft') ? '3FT' : '18IN';
  return `CIT-${tawaTag}`;
}

export function getFeedLabel(p: Product): string | null {
  if (p.group !== 'Stoves') return null;
  if (p.name.includes('Top Feeder')) return 'Top feeder';
  if (p.name.startsWith('Kadai Stove')) return '32" standing';
  if (p.name.includes('Regular')) return 'Regular feed';
  return 'Compact body';
}

export function getFootprintLabel(p: Product): string {
  const { Length, Width, Height, Size, Thickness } = p.specs;
  if (Length && Width && Height) {
    return `${Length.replace(' in', '')} × ${Width.replace(' in', '')} × ${Height.replace(' in', '')}${Length.includes('in') ? ' in' : ''}`;
  }
  if (Length && Width) return `${Length} × ${Width}`;
  if (Size && Thickness) return `${Size} · ${Thickness} wall`;
  return p.summary;
}

export function getCardMeta(p: Product): string[] {
  const items: string[] = [];
  if (p.specs['Burner size']) items.push(`${p.specs['Burner size']} burner`);
  if (p.specs['Length'] && p.specs['Width'] && p.specs['Height']) {
    items.push(
      `${p.specs['Length'].replace(' in', '"')} × ${p.specs['Width'].replace(' in', '"')} × ${p.specs['Height'].replace(' in', '"')}`
    );
  } else if (p.specs['Length'] && p.specs['Width']) {
    items.push(`${p.specs['Length']} × ${p.specs['Width']}`);
  } else if (p.specs['Size']) {
    items.push(`${p.specs['Size']} dia`);
  }
  if (p.specs['Weight']) items.push(p.specs['Weight']);
  if (p.specs['Ceramic lining']) items.push(`${p.specs['Ceramic lining']} lining`);
  if (p.specs['Thickness']) items.push(`${p.specs['Thickness']} thick`);
  return items;
}

export function getCompatibleCookware(p: Product): Product[] {
  if (p.group !== 'Stoves') return [];
  const burner = p.specs['Burner size'];
  if (burner === '6 in') return products.filter((x) => x.slug === 'steel-kadai-17-in');
  if (burner === '7 in') {
    return products.filter((x) => x.slug === 'steel-kadai-20-in' || x.slug === 'steel-kadai-17-in');
  }
  if (burner === '9 in') {
    return products.filter((x) => x.slug === 'steel-kadai-24-in' || x.slug === 'steel-kadai-26-in');
  }
  return products.filter((x) => x.slug === 'steel-kadai-26-in');
}

export const seriesComparison = [
  {
    series: 'Nano',
    burners: '6"',
    height: '15"',
    weights: '30 kg',
    lining: 'Standard (unlisted)',
    startingPrice: 12000,
    idealFor: 'Home kitchens & small-batch cooking',
    anchorSlug: 'nano',
  },
  {
    series: 'Economy',
    burners: '7", 9", 12"',
    height: '19" – 24"',
    weights: '55 – 110 kg',
    lining: '50 mm on 012',
    startingPrice: 16500,
    idealFor: 'Value-focused homes, tea shops & small kitchens',
    anchorSlug: 'economy-07',
  },
  {
    series: 'Premium Regular',
    burners: '7", 9"',
    height: '24"',
    weights: '70 – 85 kg',
    lining: '25 mm – 50 mm',
    startingPrice: 26000,
    idealFor: 'Daily commercial cooking with heavier build & lining',
    anchorSlug: 'premium-07-regular',
  },
  {
    series: 'Premium Top Feeder',
    burners: '7", 9", 12"',
    height: '22" – 25"',
    weights: '70 – 110 kg',
    lining: '25 mm – 50 mm',
    startingPrice: 28000,
    idealFor: 'Continuous service needing convenient top wood feed',
    anchorSlug: 'premium-07-top-feeder',
  },
  {
    series: 'Kadai Stove (KS)',
    burners: '6", 7", 9"',
    height: '32" standing',
    weights: '55 – 150 kg',
    lining: '25 mm – 50 mm',
    startingPrice: 18500,
    idealFor: 'Dedicated standing-height hotel & catering kadai stations',
    anchorSlug: 'kadai-stove-ks-15',
  },
];
