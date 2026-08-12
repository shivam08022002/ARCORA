import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatArea(sqft: number): string {
  return sqft.toLocaleString() + ' sq ft';
}

export function formatYear(year: number | null): string {
  if (!year) return 'In Progress';
  return year.toString();
}

export function padIndex(index: number): string {
  return String(index + 1).padStart(2, '0');
}
