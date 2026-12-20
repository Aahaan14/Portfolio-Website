import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo' });
export const metadata: Metadata = { title: 'Aahaan Singh — AI / ML Engineering Student', description: 'Portfolio of Aahaan Singh, B.Tech CSE (AI & ML) student, Universal AI University.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={cn('font-sans', archivo.variable)}><body className="font-sans antialiased" data-intro="1">{children}</body></html>;
}
