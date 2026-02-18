import Link from 'next/link';
import { products } from '@/lib/products';

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-stone-50 py-12">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="mb-8 text-3xl font-bold">產品目錄</h1>
        <p className="mb-12 text-stone-600">
          選擇您想要的產品，點擊「開始設計」即可進入配置器進行刺繡設計。
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div
                className="flex h-64 items-center justify-center bg-stone-100"
                style={{ backgroundColor: product.colors[0]?.hex || '#f5f5f4' }}
              >
                <div className="text-center text-6xl opacity-80">
                  {product.category === 'tshirt' && '👕'}
                  {product.category === 'hoodie' && '🧥'}
                  {product.category === 'cap' && '🧢'}
                  {product.category === 'polo' && '👔'}
                  {product.category === 'tote' && '👜'}
                </div>
              </div>
              <div className="p-6">
                <h2 className="mb-2 font-semibold text-xl">{product.name}</h2>
                <p className="mb-4 text-stone-600">{product.nameEn}</p>
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-semibold text-amber-600">
                    NT$ {product.basePrice} 起
                  </span>
                  <span className="text-sm text-stone-500">
                    {product.colors.length} 種顏色
                  </span>
                </div>
                <Link
                  href={`/designer?product=${product.id}`}
                  className="block w-full rounded-lg bg-amber-500 py-3 text-center font-medium text-white transition hover:bg-amber-600"
                >
                  開始設計
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
