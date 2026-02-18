import Link from 'next/link';

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-stone-50 to-amber-100 py-24">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23f59e0b\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-stone-900 md:text-6xl">
            將您的創意
            <span className="text-amber-600"> 刺繡成真 </span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-stone-600">
            上傳圖案、輸入文字，或描述您的想法。我們提供專業刺繡服務，
            讓每件服飾都成為獨一無二的藝術品。
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/designer"
              className="rounded-xl bg-amber-500 px-8 py-4 font-semibold text-white shadow-lg transition hover:bg-amber-600"
            >
              開始設計
            </Link>
            <Link
              href="/products"
              className="rounded-xl border-2 border-stone-300 bg-white px-8 py-4 font-semibold text-stone-700 transition hover:border-amber-500 hover:text-amber-600"
            >
              瀏覽產品
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">
            參考國際頂尖平台設計
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
              <div className="mb-4 text-4xl">🎨</div>
              <h3 className="mb-2 font-semibold text-lg">直覺式設計器</h3>
              <p className="text-stone-600">
                類似 Printify、Custom Ink 的所見即所得介面，支援文字、圖片上傳，
                即時預覽刺繡效果。
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
              <div className="mb-4 text-4xl">🧵</div>
              <h3 className="mb-2 font-semibold text-lg">專業刺繡選項</h3>
              <p className="text-stone-600">
                提供標準、高級、3D 立體刺繡等級，滿足不同預算與質感需求，
                媲美 Printful 的客製化服務。
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
              <div className="mb-4 text-4xl">📦</div>
              <h3 className="mb-2 font-semibold text-lg">一鍵下單</h3>
              <p className="text-stone-600">
                整合購物車與結帳流程，支援訂單管理，讓您輕鬆接單、
                專注於創作與客戶服務。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone-100 py-20">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold">如何開始？</h2>
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-500 text-2xl font-bold text-white">
                1
              </div>
              <h3 className="mb-2 font-semibold">選擇產品</h3>
              <p className="text-sm text-stone-600">T 恤、帽 T、帽子、Polo 衫等</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-500 text-2xl font-bold text-white">
                2
              </div>
              <h3 className="mb-2 font-semibold">設計刺繡</h3>
              <p className="text-sm text-stone-600">輸入文字、上傳圖案或描述想法</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-500 text-2xl font-bold text-white">
                3
              </div>
              <h3 className="mb-2 font-semibold">下單完成</h3>
              <p className="text-sm text-stone-600">加入購物車、填寫資訊、完成訂單</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
