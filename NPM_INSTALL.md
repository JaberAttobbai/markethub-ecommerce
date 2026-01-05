# 📦 MarketHub - دليل التثبيت باستخدام NPM

## المتطلبات
- Node.js (الإصدار 18 أو أحدث)
- NPM (الإصدار 9 أو أحدث)

## الخطوات

### 1️⃣ تثبيت التبعيات

```bash
npm install
```

### 2️⃣ إعداد قاعدة البيانات

```bash
npm run db:push
```

### 3️⃣ تشغيل خادم التطوير

```bash
npm run dev
```

افتح المتصفح على: http://localhost:3000

## 📜 الأوامر المتاحة

| الأمر | الوصف |
|--------|--------|
| `npm run dev` | تشغيل خادم التطوير |
| `npm run build` | بناء المشروع للإنتاج |
| `npm run start` | تشغيل المشروع في وضع الإنتاج |
| `npm run lint` | فحص الكود |
| `npm run db:push` | رفع مخطط قاعدة البيانات |
| `npm run db:generate` | إنشاء عميل Prisma |
| `npm run db:migrate` | تشغيل الترحيلات |
| `npm run db:reset` | إعادة تعيين قاعدة البيانات |
| `npm run db:studio` | فتح Prisma Studio |

## 🗄️ قاعدة البيانات

يستخدم المشروع SQLite كقاعدة بيانات افتراضية. سيتم إنشاء الملف تلقائياً في مجلد `db/`.

## 🔐 البيئة

قم بإنشاء ملف `.env` في جذر المشروع:

```
DATABASE_URL="file:../db/custom.db"
JWT_SECRET="your-secret-key-here"
```

## 🚀 النشر

```bash
# بناء المشروع
npm run build

# تشغيل المشروع
npm start
```

## ⚠️ المشاكل الشائعة

### مشكلة: "module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### مشكلة: قاعدة البيانات غير موجودة
```bash
npm run db:push
```

### مشكلة: منفذ 3000 مستخدم
```bash
npm run dev -p 3001
```
