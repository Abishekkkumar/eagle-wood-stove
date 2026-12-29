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

export interface GalleryImage {
  src: string;
  label: string;
}

export interface Product {
  name: string;
  slug: string;
  group: ProductGroup;
  price: number;
  gst: number;
  specs: Record<string, string>;
  summary: string;
  tagline?: string;
  image: string | null;
  gallery?: GalleryImage[];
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

export const toTelHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export const contact = {
  brand: 'Eagle Wood Stove',
  parentCompany: 'Visa Machine Tools',
  sisterCompany: 'Sri Krishna Equipment',
  email: 'eaglewoodstove@gmail.com',
  phones: ['+91 98422 36081', '+91 93632 02433'],
  primaryPhoneHref: 'tel:+919842236081',
  whatsapp: '919842236081',
  address: 'No. 23, Lakshmi Nagar, Vadavalli Road, Edayarpalayam, Coimbatore – 641025',
  streetAddress: 'No. 23, Lakshmi Nagar, Vadavalli Road, Edayarpalayam',
  city: 'Coimbatore',
  region: 'Tamil Nadu',
  postalCode: '641025',
  country: 'IN',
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
  if (p.specs['Burner size']) items.push(`${p.specs['Burner size'].replace(' in', '"')} burner`);
  else if (p.specs['Size']) items.push(`${p.specs['Size'].replace(' in', '"')} dia`);
  else if (p.specs['Length'] && p.specs['Width']) {
    items.push(`${p.specs['Length']} × ${p.specs['Width']}`);
  }
  if (p.specs['Weight']) items.push(p.specs['Weight']);
  if (p.specs['Ceramic lining']) items.push(`${p.specs['Ceramic lining']} lining`);
  else if (p.specs['Thickness']) items.push(`${p.specs['Thickness']} gauge`);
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
