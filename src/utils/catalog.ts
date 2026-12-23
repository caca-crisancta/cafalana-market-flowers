import { categories } from '../data/categories';
import type { Category, CategorySlug } from '../types/catalog';

export function getCategory(slug: string | null | undefined): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function categoryName(slug: CategorySlug | string): string {
  return getCategory(slug)?.name ?? slug;
}

export function isCategorySlug(value: string | null): value is CategorySlug {
  return !!value && categories.some((c) => c.slug === value);
}