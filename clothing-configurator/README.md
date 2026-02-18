# 刺繡設計配置器 - Embroidery Configurator

類似 Printify、Printful、Custom Ink 的客製化服裝設計平台，專注於**刺繡服務**。

## 功能特色

- **直覺式設計器**：輸入文字、上傳圖片，即時預覽刺繡效果
- **多種產品**：T 恤、連帽外套、棒球帽、Polo 衫、托特包
- **刺繡等級**：標準、高級、3D 立體刺繡
- **購物車與結帳**：完整下單流程

## 快速開始

```bash
# 安裝依賴
npm install

# 開發模式
npm run dev

# 建置
npm run build

# 正式環境
npm start
```

開啟 [http://localhost:3000](http://localhost:3000) 即可使用。

## 專案結構

```
clothing-configurator/
├── app/
│   ├── page.tsx          # 首頁
│   ├── designer/          # 設計器
│   ├── products/         # 產品目錄
│   ├── cart/             # 購物車
│   ├── checkout/         # 結帳
│   └── order-confirmation/  # 訂單確認
├── components/
│   ├── DesignCanvas.tsx   # 設計預覽畫布
│   ├── DesignerPanel.tsx  # 設計工具面板
│   └── CartCount.tsx      # 購物車數量
├── lib/
│   ├── types.ts          # 型別定義
│   ├── store.ts          # Zustand 狀態管理
│   └── products.ts       # 產品資料
└── DEPLOYMENT.md         # 託管與部署指南
```

## 託管與下單

詳見 [DEPLOYMENT.md](./DEPLOYMENT.md)，包含：

- 推薦託管平台（Vercel、Netlify、Railway）
- 金流整合（綠界、Stripe）
- 訂單管理與通知
- 環境變數設定

## 技術棧

- **Next.js 14** - React 框架
- **TypeScript** - 型別安全
- **Tailwind CSS** - 樣式
- **Zustand** - 狀態管理

## 參考平台

- [Printify](https://printify.com) - 印刷/刺繡 POD
- [Printful](https://printful.com) - 客製化服飾
- [Custom Ink](https://customink.com) - T 恤設計器
