import type { Metadata } from 'next';
import './globals.css';
import { CartCount } from '@/components/CartCount';

export const metadata: Metadata = {
  title: '刺繡設計配置器 | 客製化服裝設計',
  description: '將您的創意變成現實 - 客製化刺繡服裝設計平台',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">
        <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
            <a href="/" className="flex items-center gap-2 font-bold text-xl">
              <span className="rounded-lg bg-amber-500 px-2 py-1 text-white">
                刺繡工坊
              </span>
            </a>
            <nav className="flex items-center gap-6">
              <a href="/" className="text-stone-600 hover:text-stone-900">
                首頁
              </a>
              <a href="/designer" className="text-stone-600 hover:text-stone-900">
                開始設計
              </a>
              <a href="/products" className="text-stone-600 hover:text-stone-900">
                產品目錄
              </a>
              <a href="/cart" className="relative text-stone-600 hover:text-stone-900">
                購物車
                <span id="cart-count" className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-xs text-white">
                  0
                </span>
              </a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <CartCount />
        <footer className="border-t border-stone-200 bg-stone-100 py-12">
          <div className="mx-auto max-w-7xl px-4 text-center text-stone-600">
            <p>© 2025 刺繡工坊 - 客製化刺繡服裝設計服務</p>
            <p className="mt-2 text-sm">參考 Printify、Printful、Custom Ink 等國際平台設計</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
