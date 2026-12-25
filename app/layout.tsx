import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { cn } from '@/lib/utils';
const display = localFont({ src: './fonts/anybody-latin-wdth-normal.woff2', weight: '100 900', declarations: [{ prop: 'font-stretch', value: '50% 150%' }], variable: '--font-display' });
const body = localFont({ src: './fonts/nunito-sans-latin-wght-normal.woff2', weight: '200 1000', variable: '--font-body' });
export const metadata: Metadata = { title: 'Aahaan Singh — AI / ML Engineering Student', description: 'Portfolio of Aahaan Singh, B.Tech CSE (AI & ML) student, Universal AI University.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={cn('font-sans', display.variable, body.variable)}><body className="font-sans antialiased" data-intro="1">{children}</body></html>;
}
