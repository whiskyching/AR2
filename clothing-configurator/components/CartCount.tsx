'use client';

import { useEffect } from 'react';
import { useStore } from '@/lib/store';

export function CartCount() {
  const cart = useStore((s) => s.cart);

  useEffect(() => {
    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.textContent = String(cart.length);
  }, [cart]);

  return null;
}
