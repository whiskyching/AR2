'use client';

import { useState, useCallback, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DesignCanvas } from '@/components/DesignCanvas';
import { DesignerPanel } from '@/components/DesignerPanel';
import { products, embroideryPricing } from '@/lib/products';
import { useStore } from '@/lib/store';
import type { DesignElement } from '@/lib/types';
import type { Product, ProductColor } from '@/lib/types';

function DesignerContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const addToCart = useStore((s) => s.addToCart);

  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]);

  useEffect(() => {
    const productId = searchParams.get('product');
    if (productId) {
      const p = products.find((x) => x.id === productId);
      if (p) {
        setSelectedProduct(p);
        setSelectedColor(p.colors[0]);
        setSelectedSize(p.sizes[0]);
      }
    }
  }, [searchParams]);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    products[0].colors[0]
  );
  const [selectedSize, setSelectedSize] = useState(products[0].sizes[0]);
  const [embroideryType, setEmbroideryType] = useState<
    'standard' | 'premium' | '3d'
  >('standard');
  const [design, setDesign] = useState<DesignElement[]>([]);

  const handleProductChange = (product: Product) => {
    setSelectedProduct(product);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0]);
  };

  const price =
    selectedProduct.basePrice +
    embroideryPricing[embroideryType] +
    (design.length > 0 ? 0 : 0);

  const handleAddToCart = () => {
    if (design.length === 0) {
      alert('請先加入至少一個設計元素（文字或圖片）');
      return;
    }
    addToCart({
      id: '',
      product: selectedProduct,
      design: [...design],
      selectedColor,
      selectedSize,
      quantity: 1,
      embroideryType,
      price,
    });
    router.push('/cart');
  };

  return (
    <div className="min-h-screen bg-stone-50 py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="mb-8 text-3xl font-bold">刺繡設計配置器</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-semibold text-lg">產品預覽</h2>

              <div className="mb-6 flex flex-wrap gap-2">
                {products.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handleProductChange(p)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      selectedProduct.id === p.id
                        ? 'bg-amber-500 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {p.name}
                  </button>
                ))}
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {selectedProduct.colors.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedColor(c)}
                    title={c.name}
                    className={`h-10 w-10 rounded-full border-2 transition ${
                      selectedColor.id === c.id
                        ? 'border-amber-500 ring-2 ring-amber-500/30'
                        : 'border-stone-300 hover:border-stone-400'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {selectedProduct.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      selectedSize === s
                        ? 'bg-amber-500 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="flex justify-center">
                <DesignCanvas
                  design={design}
                  productColor={selectedColor.hex}
                  width={400}
                  height={480}
                  embroideryArea={selectedProduct.embroideryArea}
                />
              </div>

              <p className="mt-4 text-center text-sm text-stone-500">
                虛線框內為刺繡區域
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <DesignerPanel design={design} onDesignChange={setDesign} />

            <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 font-semibold text-lg">刺繡等級</h3>
              <div className="space-y-3">
                {(
                  [
                    {
                      id: 'standard' as const,
                      name: '標準刺繡',
                      desc: '適合一般文字與簡單圖案',
                      price: embroideryPricing.standard,
                    },
                    {
                      id: 'premium' as const,
                      name: '高級刺繡',
                      desc: '更精細的線條與細節',
                      price: embroideryPricing.premium,
                    },
                    {
                      id: '3d' as const,
                      name: '3D 立體刺繡',
                      desc: '立體凸起效果，質感最佳',
                      price: embroideryPricing['3d'],
                    },
                  ]
                ).map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-center justify-between rounded-lg border p-4 transition ${
                      embroideryType === opt.id
                        ? 'border-amber-500 bg-amber-50'
                        : 'border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="embroidery"
                        checked={embroideryType === opt.id}
                        onChange={() => setEmbroideryType(opt.id)}
                        className="h-4 w-4 text-amber-500"
                      />
                      <div>
                        <p className="font-medium">{opt.name}</p>
                        <p className="text-sm text-stone-500">{opt.desc}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-amber-600">
                      +${opt.price}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-stone-600">產品價格</span>
                <span>${selectedProduct.basePrice}</span>
              </div>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-stone-600">刺繡費用</span>
                <span>${embroideryPricing[embroideryType]}</span>
              </div>
              <div className="mb-4 border-t border-stone-200 pt-4">
                <div className="flex items-center justify-between font-bold text-lg">
                  <span>總計</span>
                  <span className="text-amber-600">${price}</span>
                </div>
              </div>
              <button
                onClick={handleAddToCart}
                className="w-full rounded-xl bg-amber-500 py-4 font-semibold text-white transition hover:bg-amber-600"
              >
                加入購物車
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DesignerPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-stone-50 py-24 flex items-center justify-center">載入中...</div>}>
      <DesignerContent />
    </Suspense>
  );
}
