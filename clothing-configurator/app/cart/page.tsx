'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { DesignCanvas } from '@/components/DesignCanvas';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useStore();

  useEffect(() => {
    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.textContent = String(cart.length);
  }, [cart]);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 py-24">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h1 className="mb-4 text-3xl font-bold">購物車是空的</h1>
          <p className="mb-8 text-stone-600">
            前往設計器開始創作您的刺繡作品吧！
          </p>
          <Link
            href="/designer"
            className="inline-block rounded-xl bg-amber-500 px-8 py-4 font-semibold text-white hover:bg-amber-600"
          >
            開始設計
          </Link>
        </div>
      </div>
    );
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-stone-50 py-12">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="mb-8 text-3xl font-bold">購物車</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-6 rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
              >
                <div className="flex-shrink-0">
                  <DesignCanvas
                    design={item.design}
                    productColor={item.selectedColor.hex}
                    width={120}
                    height={140}
                    embroideryArea={item.product.embroideryArea}
                    readOnly
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold text-lg">{item.product.name}</h2>
                  <p className="text-sm text-stone-500">
                    {item.selectedColor.name} / {item.selectedSize}
                  </p>
                  <p className="mt-2 text-sm">
                    刺繡：{item.embroideryType === 'standard' ? '標準' : item.embroideryType === 'premium' ? '高級' : '3D 立體'}
                  </p>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, Math.max(1, item.quantity - 1))
                        }
                        className="rounded border border-stone-300 px-2 py-1 hover:bg-stone-200"
                      >
                        -
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="rounded border border-stone-300 px-2 py-1 hover:bg-stone-200"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      移除
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-amber-600">
                    NT$ {item.price * item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-semibold text-lg">訂單摘要</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-600">小計</span>
                  <span>NT$ {total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-600">運費</span>
                  <span>結帳時計算</span>
                </div>
              </div>
              <div className="mt-4 border-t border-stone-200 pt-4">
                <div className="flex justify-between font-bold text-lg">
                  <span>總計</span>
                  <span className="text-amber-600">NT$ {total}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="mt-6 block w-full rounded-xl bg-amber-500 py-4 text-center font-semibold text-white transition hover:bg-amber-600"
              >
                前往結帳
              </Link>
              <Link
                href="/designer"
                className="mt-4 block text-center text-sm text-amber-600 hover:underline"
              >
                繼續設計
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
