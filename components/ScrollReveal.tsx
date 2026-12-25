'use client';
import { useEffect } from 'react';
import { scrollReveal } from '@/lib/animations';
export default function ScrollReveal() {
  useEffect(() => scrollReveal(Array.from(document.querySelectorAll<HTMLElement>('main [data-r], main [data-split]'))), []);
  return null;
}
