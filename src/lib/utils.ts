import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/** Keep in sync with fontSize in tailwind.preset.cjs. */
export const TYPE_SCALE = ['display', 'h1', 'h2', 'h3', 'h4', 'h5', 'body-lg', 'body-md', 'body-sm', 'caption', 'label-md', 'label-sm', 'overline', 'code', 'numeric'];
// Teach tailwind-merge the Agentdeck type scale, so `text-label-sm` and `text-fg-secondary` are not treated as conflicting colors.
const twMerge = extendTailwindMerge({ extend: { classGroups: { 'font-size': [{ text: TYPE_SCALE }] } } });

/** Merge Tailwind classes with conflict resolution (shadcn convention). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatNumber = (n: number) => n.toLocaleString('en-US');
export const formatCurrency = (n: number, digits = 2) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits });
