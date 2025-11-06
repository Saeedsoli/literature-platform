import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'اکوسیستم ادبیات | بستری برای خلق روایت',
    template: '%s | اکوسیستم ادبیات',
  },
  description: 'پلتفرمی برای علاقه‌مندان به ادبیات، شامل محتوای تکمیلی کتاب معماری روایت، مقالات، پادکست‌ها و انجمن گفتگو.',
  keywords: [
    'ادبیات',
    'روایت',
    'نویسندگی',
    'داستان نویسی',
    'پادکست ادبی',
    'معماری روایت',
  ],
  authors: [{ name: 'Your Name', url: siteUrl }],
  creator: 'Your Name',
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: siteUrl,
    siteName: 'اکوسیستم ادبیات',
    title: 'اکوسیستم ادبیات | بستری برای خلق روایت',
    description: 'پلتفرمی برای علاقه‌مندان به ادبیات.',
    // images: [
    //   {
    //     url: '/og-image.png', // You should create this image later
    //     width: 1200,
    //     height: 630,
    //     alt: 'Literature Platform',
    //   },
    // ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'اکوسیستم ادبیات',
    description: 'پلتفرمی برای علاقه‌مندان به ادبیات.',
    // creator: '@your_twitter_handle',
    // images: ['/twitter-image.png'], // You should create this image later
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * A utility function to merge Tailwind CSS classes conditionally.
 * It resolves conflicts between classes.
 * @param inputs - A list of class names.
 * @returns A single string of merged class names.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formats a date string or Date object into a readable Persian date.
 * @param date - The date to format.
 * @returns A formatted date string (e.g., "۱ فروردین ۱۴۰۳").
 */
export function formatDate(date: string | Date): string {
  if (!date) return ''
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(d)
}

/**
 * Converts a number of seconds into a "MM:SS" format.
 * @param seconds - The total number of seconds.
 * @returns A formatted time string (e.g., "05:32").
 */
export function formatDuration(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  const formattedMinutes = String(minutes).padStart(2, '0');
  const formattedSeconds = String(remainingSeconds).padStart(2, '0');
  return `${formattedMinutes}:${formattedSeconds}`;
}