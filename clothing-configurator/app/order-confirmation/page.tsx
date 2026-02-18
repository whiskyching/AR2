'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<{
    id: string;
    total: number;
    customerInfo: { name: string; email: string };
  } | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const id = params.get('id');
      const lastOrder = localStorage.getItem('lastOrder');
      if (lastOrder && id) {
        const parsed = JSON.parse(lastOrder);
        if (parsed.id === id) {
          setOrder({
            id: parsed.id,
            total: parsed.total,
            customerInfo: parsed.customerInfo,
          });
        }
      }
    }
  }, []);

  if (!order) {
    return (
      <div className="min-h-screen bg-stone-50 py-24">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h1 className="mb-4 text-3xl font-bold">找不到訂單</h1>
          <Link
            href="/"
            className="text-amber-600 hover:underline"
          >
            返回首頁
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 py-24">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">
            ✓
          </div>
        </div>
        <h1 className="mb-4 text-3xl font-bold">訂單已確認！</h1>
        <p className="mb-2 text-stone-600">
          感謝您的訂購，{order.customerInfo.name}！
        </p>
        <p className="mb-8 text-stone-600">
          訂單編號：<strong>{order.id}</strong>
        </p>
        <p className="mb-8 text-lg font-semibold">
          訂單金額：NT$ {order.total}
        </p>
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-left">
          <p className="text-sm text-amber-800">
            我們已收到您的訂單，將盡快與您聯繫確認設計細節與寄送安排。
            若需查詢訂單狀態，請來信至 {order.customerInfo.email}。
          </p>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/designer"
            className="rounded-xl bg-amber-500 px-8 py-4 font-semibold text-white hover:bg-amber-600"
          >
            繼續設計
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-stone-300 px-8 py-4 font-semibold text-stone-700 hover:bg-stone-100"
          >
            返回首頁
          </Link>
        </div>
      </div>
    </div>
  );
}
