import { withBase } from '../data/catalogue';

export interface RecChipItem {
  name: string;
  slug: string;
  price: string;
  meta: string;
}

/**
 * Create a clickable recommendation chip without HTML string interpolation.
 */
export function buildRecChips(items: RecChipItem[]): DocumentFragment {
  const fragment = document.createDocumentFragment();
  for (const item of items) {
    const link = document.createElement('a');
    link.className = 'rec-chip';
    link.href = withBase(`/products/${item.slug}/`);
    link.dataset.openProduct = item.slug;

    const strong = document.createElement('strong');
    strong.textContent = item.name;

    const span = document.createElement('span');
    span.className = 'tabular';
    span.textContent = `${item.meta} · ${item.price}`;

    link.append(strong, span);
    fragment.append(link);
  }
  return fragment;
}
