'use client';
import { useEffect, useRef } from 'react';
import { magnetic } from '@/lib/animations';
export default function MagneticButton({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => magnetic(ref.current!), []);
  return <a ref={ref} href={href} data-cursor="link" className={`inline-block ${className}`}>{children}</a>;
}
