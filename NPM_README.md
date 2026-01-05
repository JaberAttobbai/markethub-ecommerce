# MarketHub - Multi-Vendor E-Commerce Platform

منصة تجارة إلكترونية متعددة البائعين مشابهة لـ Salla، تتيح للتجار إنشاء وإدارة متاجرهم الخاصة.

## 🚀 الميزات

- ✅ نظام مصادقة كامل (تسجيل، دخول، JWT)
- ✅ صفحة هبوط احترافية
- ✅ لوحة تحكم التاجر
- ✅ إدارة المتاجر والإعدادات
- ✅ إدارة المنتجات والفئات
- ✅ دعم متعدد اللغات (العربية والإنجليزية)
- ✅ تصميم متجاوب مع جميع الأجهزة

## 📋 المتطلبات

- Node.js >= 18.0.0
- NPM >= 9.0.0

## 🛠️ التثبيت والعمل مع NPM

### 1. استنساخ المشروع

```bash
git clone <repository-url>
cd my-project
```

### 2. تثبيت الحزم باستخدام NPM

```bash
npm install
```

### 3. إعداد قاعدة البيانات

```bash
# إنشاء قاعدة البيانات ورفع المخطط
npm run db:push

# أو (إذا كنت تريد تشغيل الترحيلات)
npm run db:migrate
```

### 4. تشغيل خادم التطوير

```bash
npm run dev
```

سيتم تشغيل التطبيق على [http://localhost:3000](http://localhost:3000)

## 📜 الأوامر المتاحة

```bash
# تشغيل خادم التطوير
npm run dev

# بناء المشروع للإنتاج
npm run build

# تشغيل المشروع في وضع الإنتاج
npm start

# فحص الكود باستخدام ESLint
npm run lint

# إدارة قاعدة البيانات
npm run db:push       # رفع المخطط إلى قاعدة البيانات
npm run db:generate   # إنشاء عميل Prisma
npm run db:migrate    # تشغيل الترحيلات
npm run db:reset     # إعادة تعيين قاعدة البيانات
```

## 📂 هيكل المشروع

```
src/
├── app/              # مسارات Next.js و API
│   ├── api/         # نقاط نهاية API
│   │   ├── auth/   # المصادقة
│   │   ├── stores/  # إدارة المتاجر
│   │   └── products/# إدارة المنتجات
│   ├── page.tsx     # الصفحة الرئيسية
│   └── layout.tsx   # التخطيط الرئيسي
├── components/       # مكونات React
│   ├── auth/        # مكونات المصادقة
│   ├── dashboard/   # مكونات لوحة التحكم
│   └── ui/          # مكونات واجهة المستخدم (shadcn/ui)
├── lib/             # المكتبات المساعدة
├── store/           # إدارة الحالة (Zustand)
└── hooks/           # React Hooks المخصصة

prisma/
└── schema.prisma     # مخطط قاعدة البيانات
```

## 🔐 المصادقة

النظام يستخدم JWT tokens للمصادقة:

- **تسجيل:** `/api/auth/register`
- **تسجيل الدخول:** `/api/auth/login`
- **الحصول على المستخدم الحالي:** `/api/auth/me`

## 🗄️ قاعدة البيانات

يستخدم المشروع Prisma ORM مع SQLite:

```bash
# تعديل المخطط
nano prisma/schema.prisma

# تطبيق التغييرات
npm run db:push
```

## 🎨 التقنيات المستخدمة

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **UI Components:** shadcn/ui (Radix UI)
- **Database:** Prisma ORM + SQLite
- **Authentication:** JWT (jose)
- **State Management:** Zustand
- **Forms:** React Hook Form + Zod
- **Notifications:** Sonner

## 📱 واجهة المستخدم

- تصميم متجاوب بالكامل
- دعم الوضع الليلي/النهاري
- دعم RTL للعربية
- مكونات UI جاهزة من shadcn/ui

## 🚀 الإنتاج

```bash
# بناء المشروع
npm run build

# تشغيل خادم الإنتاج
npm start
```

## 📄 الترخيص

هذا المشروع مرخص لأغراض تعليمية وتطويرية.

## 🤝 المساهمة

المساهمات مرحب بها! الرجاء فتح issue أو pull request.

## 📞 الدعم

إذا واجهت أي مشاكل، الرجاء فتح issue في المستودع.
