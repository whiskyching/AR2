# 刺繡設計配置器 - 託管與部署指南

本文件說明如何託管此網站、推薦的託管平台，以及如何讓客人下單訂購。

---

## 一、託管平台推薦

### 1. Vercel（最推薦，免費方案即可）

**優點：**
- Next.js 官方推薦，一鍵部署
- 免費方案包含：100GB 頻寬、無限靜態資源
- 自動 HTTPS、全球 CDN
- 支援 Serverless Functions（可擴展後端 API）

**部署步驟：**
```bash
# 1. 安裝 Vercel CLI
npm i -g vercel

# 2. 在專案目錄執行
cd clothing-configurator
vercel

# 3. 依提示登入/註冊，選擇專案設定
# 4. 部署完成後會得到 https://your-project.vercel.app
```

或透過 **GitHub 整合**：
1. 將程式碼推送到 GitHub
2. 前往 [vercel.com](https://vercel.com) 登入
3. 點擊 "Import Project" → 選擇 GitHub 倉庫
4. 自動偵測 Next.js，點擊 Deploy
5. 每次 push 到 main 分支會自動重新部署

---

### 2. Netlify

**優點：**
- 免費方案友善
- 表單處理、身份驗證等內建功能
- 適合靜態 + 邊緣函數

**部署步驟：**
```bash
# 建置
npm run build

# 在 Netlify 後台：
# - 建置指令：npm run build
# - 發佈目錄：.next
# 或使用 @netlify/plugin-nextjs 自動處理
```

---

### 3. Railway

**優點：**
- 適合需要資料庫的完整應用
- 可部署 PostgreSQL、Redis
- 月付 $5 起，按用量計費

---

### 4. 自架 VPS（AWS、DigitalOcean、Linode）

**適用情境：**
- 需要完整控制權
- 已有後端 API、資料庫
- 預算較高、流量大

**基本步驟：**
```bash
# 在 VPS 上
git clone <your-repo>
cd clothing-configurator
npm install
npm run build
npm start  # 或使用 PM2
# 搭配 Nginx 反向代理
```

---

## 二、讓客人下單訂購的完整流程

### 目前狀態（示範版）

- ✅ 設計器：文字、圖片輸入、即時預覽
- ✅ 購物車、結帳表單
- ⚠️ 訂單儲存於瀏覽器 localStorage（僅示範）

### 正式上線需完成的項目

#### 1. 金流整合

**台灣常用選項：**

| 服務 | 特點 | 官網 |
|------|------|------|
| **綠界 ECPay** | 信用卡、ATM、超商取貨 | ecpay.com.tw |
| **藍新 NewebPay** | 多種支付方式 | newebpay.com |
| **Stripe** | 國際信用卡，適合跨境 | stripe.com |

**整合範例（Stripe）：**
```bash
npm install stripe @stripe/stripe-js
```

在結帳頁面建立 Checkout Session，導向 Stripe 付款頁，完成後導回訂單確認頁。

#### 2. 後端 API 與資料庫

建議架構：
- **資料庫**：PostgreSQL（Supabase、PlanetScale）或 MongoDB（MongoDB Atlas）
- **後端**：Next.js API Routes 或獨立 Node.js 服務

**訂單資料表範例：**
```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY,
  customer_name VARCHAR(255),
  customer_email VARCHAR(255),
  customer_phone VARCHAR(50),
  address TEXT,
  total DECIMAL(10,2),
  status VARCHAR(50),
  design_data JSONB,  -- 儲存設計元素
  created_at TIMESTAMP
);
```

#### 3. 訂單通知

- **Email**：使用 SendGrid、Resend、或 AWS SES 發送訂單確認信
- **Line Notify**：訂單成立時通知您的 Line 帳號
- **後台管理**：可建立簡單的 `/admin` 頁面查看訂單列表

---

## 三、參考的國際平台

| 平台 | 特點 | 網址 |
|------|------|------|
| **Printify** | 印刷/刺繡 POD，整合多平台 | printify.com |
| **Printful** | 類似 Printify，自有倉儲 | printful.com |
| **Custom Ink** | 客製 T 恤設計器 | customink.com |
| **Zazzle** | 設計市集 + 客製化 | zazzle.com |
| **VistaPrint** | 商業印刷、刺繡 | vistaprint.com |

本專案設計參考了上述平台的：
- 所見即所得設計器
- 產品選擇（顏色、尺寸）
- 分級定價（刺繡等級）
- 購物車與結帳流程

---

## 四、快速部署檢查清單

- [ ] 將程式碼推送到 GitHub
- [ ] 在 Vercel 建立專案並部署
- [ ] 設定自訂網域（選用）
- [ ] 整合金流（綠界/Stripe）
- [ ] 建立後端 API 儲存訂單
- [ ] 設定訂單通知（Email/Line）
- [ ] 測試完整下單流程

---

## 五、環境變數範例

建立 `.env.local`（勿提交到 Git）：

```env
# 金流（以 Stripe 為例）
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_xxx
STRIPE_SECRET_KEY=sk_xxx

# 資料庫（以 Supabase 為例）
DATABASE_URL=postgresql://...

# Email 發送
RESEND_API_KEY=re_xxx
```

---

## 六、聯絡與支援

若需協助部署或功能擴充，可參考：
- [Next.js 部署文件](https://nextjs.org/docs/deployment)
- [Vercel 文件](https://vercel.com/docs)
- [Stripe 整合指南](https://stripe.com/docs/payments/checkout)
