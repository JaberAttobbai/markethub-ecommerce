# 🚀 تحويل مشروع MarketHub إلى Vite

## 📋 نظرة عامة

تم تحويل المشروع من Next.js إلى Vite + React + Express (backend منفصل).

## 🔄 التغييرات الرئيسية

### 1. إزالة Next.js
- ✅ إزالة الاعتماديات الخاصة بـ Next.js
- ✅ إزالة App Router و Server Components
- ✅ إزالة API routes المدمجة

### 2. إضافة Vite
- ✅ إضافة Vite كـ build tool
- ✅ إضافة @vitejs/plugin-react
- ✅ إضافة Express للـ backend
- ✅ إضافة React Router للـ routing
- ✅ إضافة CORS للـ API
- ✅ إضافة concurrently لتشغيل frontend و backend معاً

### 3. هيكل المشروع الجديد

```
src/
├── server/              # Express backend (منفصل)
│   ├── index.ts        # نقطة الدخول للخادم
│   └── routes/        # API routes
│       ├── auth.ts     # /api/auth/*
│       ├── stores.ts   # /api/stores/*
│       ├── products.ts  # /api/products/*
│       └── categories.ts # /api/categories/*
├── pages/             # React pages (بديل لـ app/)
│   └── Home.tsx      # الصفحة الرئيسية
├── components/        # React components
│   ├── auth/
│   ├── dashboard/
│   └── ui/
├── lib/              # Utility functions
├── store/            # State management (Zustand)
└── hooks/            # Custom hooks

الملفات الجذر:
├── index.html         # نقطة دخول Vite
├── vite.config.ts     # تكوين Vite
├── package.json       # محدث لـ Vite
└── tsconfig.json      # محدث لـ Vite
```

## 📜 أوامر NPM الجديدة

```bash
# تطوير (تشغيل Frontend + Backend معاً)
npm run dev

# تطوير Frontend فقط
npm run dev:frontend

# تطوير Backend فقط
npm run dev:server

# بناء كامل
npm run build

# بناء Frontend فقط
npm run build:client

# بناء Backend فقط
npm run build:server

# معاينة البناء
npm run preview
```

## 🔧 إعداد التطوير

### 1. تثبيت الاعتماديات
```bash
npm install
```

### 2. إعداد قاعدة البيانات
```bash
npm run db:push
```

### 3. تشغيل المشروع
```bash
# سيقوم هذا بتشغيل:
# - Frontend على http://localhost:5173
# - Backend API على http://localhost:3001
npm run dev
```

## 🌐 التوجيه (Routing)

### Frontend (React Router)
```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'

<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/dashboard" element={<Dashboard />} />
  </Routes>
</BrowserRouter>
```

### Backend (Express Routes)
```typescript
// Frontend: http://localhost:5173/api/...
// Backend: http://localhost:3001/api/...

// Vite proxy سيتكفل بتحويل /api إلى http://localhost:3001
```

## 🔐 المصادقة

الـ JWT tokens تعمل بنفس الطريقة:
- POST `/api/auth/register` - تسجيل مستخدم جديد
- POST `/api/auth/login` - تسجيل الدخول
- GET `/api/auth/me` - الحصول على المستخدم الحالي

## 📝 ملاحظات مهمة

1. **API Routes منفصلة:**
   - Express backend على port 3001
   - Frontend على port 5173
   - Vite proxy يعيد توجيه `/api` إلى backend

2. **إزالة Next.js Features:**
   - لا توجد Server Components
   - لا يوجد `use server` directive
   - لا يوجد Next.js Image component
   - كل شيء Client-side rendering

3. **التوافق:**
   - جميع مكونات UI تعمل بشكل ممتاز
   - Zustand store يعمل بنفس الطريقة
   - Prisma works identically

4. **البناء:**
   - Frontend يبني إلى `dist/`
   - Backend يستخدم Express في الإنتاج
   - يخدم static files من Express

## 🐛 حل المشاكل الشائعة

### مشكلة: "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### مشكلة: Port مستخدم
```bash
# تغيير المنفذ في vite.config.ts
server: {
  port: 5174  // أو أي منفذ آخر
}
```

### مشكلة: API لا يعمل
```bash
# تأكد من تشغيل الـ backend
npm run dev:server

# تحقق من صحة الخادم
curl http://localhost:3001/api/health
```

## 📦 التحضير للنشر

```bash
# بناء كل شيء
npm run build

# الملفات الجاهزة:
# dist/ - Frontend build
# TypeScript files للـ backend
```

## 🚀 مميزات التحويل لـ Vite

✅ **أسرع HMR:** تحديثات فورية أثناء التطوير
✅ **بناء أسرع:** وقت بناء أقل بكثير
✅ **أصغر:** حجم bundle أصغر
✅ **بسيط:** أقل تعقيداً من Next.js
✅ **مرونة:** يمكن استخدام أي framework للـ backend
✅ **توافق:** جميع React components تعمل بدون تعديل

## 📚 موارد إضافية

- [Vite Documentation](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [Express](https://expressjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
