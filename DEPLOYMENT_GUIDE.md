# 📚 دليل رفع وتعديل نظام التقارير اليومية

## 🚀 الجزء الأول: رفع النظام

### الطريقة الأولى: رفع على Manus (الأسهل والأسرع)

1. **انسخ رابط المشروع من Manus**
   - اذهب إلى لوحة التحكم الخاصة بك
   - ستجد زر "Publish" في الأعلى
   - اضغط عليه لنشر المشروع مباشرة

2. **سيحصل على رابط مثل:**
   ```
   https://xxx.manus.space
   ```

### الطريقة الثانية: رفع على GitHub

1. **أنشئ مستودع جديد على GitHub**
   ```bash
   # إذا لم تكن قد أنشأت مستودع بعد
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/researcher-reports-app.git
   git push -u origin main
   ```

2. **رابط المستودع:**
   ```
   https://github.com/YOUR_USERNAME/researcher-reports-app
   ```

### الطريقة الثالثة: رفع على Vercel أو Netlify

1. **على Vercel:**
   - اذهب إلى https://vercel.com
   - اضغط "New Project"
   - اختر مستودعك من GitHub
   - اضغط "Deploy"

2. **على Netlify:**
   - اذهب إلى https://netlify.com
   - اضغط "New site from Git"
   - اختر مستودعك من GitHub
   - اضغط "Deploy site"

---

## ✏️ الجزء الثاني: كيفية تعديل النظام

### تعديل الألوان والتصميم

**ملف التعديل:** `client/src/index.css`

```css
/* غير الألوان هنا */
:root {
  --background: oklch(0.141 0.005 285.823);  /* لون الخلفية */
  --foreground: oklch(0.85 0.005 65);         /* لون النص */
}
```

### تعديل الصفحة الرئيسية

**ملف التعديل:** `client/src/pages/Home.tsx`

```tsx
// غير النصوص والعناوين هنا
<h2 className="text-5xl md:text-6xl font-bold mb-6">
  اسم جديد للنظام
</h2>
```

### تعديل صفحة التقارير

**ملف التعديل:** `client/src/pages/DailyReports.tsx`

```tsx
// غير عدد الزيارات المستهدفة
const [formData, setFormData] = useState<Report>({
  assignedVisits: 13,  // غير هذا الرقم
  // ...
});
```

### تعديل إعدادات الإشعارات

**ملف التعديل:** `client/src/hooks/useRealtimeNotifications.ts`

```tsx
const DEFAULT_CONFIG: NotificationConfig = {
  checkInterval: 15000,  // غير الفترة الزمنية (بالميلي ثانية)
  enableSound: true,      // تشغيل/إيقاف الصوت
};
```

### تعديل روابط Google

**ملف التعديل:** `client/public/config.js`

```javascript
const SPREADSHEET_ID = '1ntOVdHp9ulj4HAnXv_WgPa9crcY-O4QQfjFJE_enphc';
const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwukHQIigVpk5gTVpPq4FI_o3GC8LsjVdWVTn6-uN0NF7jlxGxWTwVGcEqJh3QXOeNi/exec';
```

---

## 🔧 الجزء الثالث: تشغيل النظام محلياً

### المتطلبات:
- Node.js (الإصدار 16 أو أحدث)
- npm أو pnpm

### خطوات التشغيل:

1. **افتح Terminal/Command Prompt**

2. **انتقل إلى مجلد المشروع:**
   ```bash
   cd researcher-reports-app
   ```

3. **ثبّت المكتبات:**
   ```bash
   pnpm install
   # أو
   npm install
   ```

4. **شغّل النظام:**
   ```bash
   pnpm dev
   # أو
   npm run dev
   ```

5. **سيظهر رابط محلي مثل:**
   ```
   http://localhost:3000
   ```

6. **افتح الرابط في المتصفح**

---

## 📝 الجزء الرابع: الملفات الرئيسية

### هيكل المشروع:

```
researcher-reports-app/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx          ← الصفحة الرئيسية
│   │   │   ├── DailyReports.tsx  ← صفحة التقارير
│   │   │   └── NotFound.tsx
│   │   ├── components/
│   │   │   ├── NotificationCenter.tsx  ← مركز الإشعارات
│   │   │   └── ui/               ← مكونات واجهة المستخدم
│   │   ├── hooks/
│   │   │   └── useRealtimeNotifications.ts  ← نظام الإشعارات
│   │   ├── App.tsx               ← التطبيق الرئيسي
│   │   └── index.css             ← الأنماط العامة
│   ├── public/
│   │   ├── config.js             ← إعدادات Google
│   │   └── images/               ← الصور
│   └── index.html
├── package.json                  ← المكتبات المستخدمة
└── vite.config.ts               ← إعدادات البناء
```

---

## 🐛 الجزء الخامس: حل المشاكل الشائعة

### المشكلة: الإشعارات لا تظهر

**الحل:**
1. تأكد من أن Google Apps Script يعمل بشكل صحيح
2. افتح Console (F12) وتحقق من الأخطاء
3. تأكد من أن الرابط صحيح في `config.js`

### المشكلة: الصوت لا يعمل

**الحل:**
1. تأكد من أن متصفحك يسمح بتشغيل الصوت
2. تحقق من مستوى الصوت في النظام
3. جرّب متصفح مختلف

### المشكلة: البيانات لا تُحفظ

**الحل:**
1. تأكد من أن Google Sheets متصل بشكل صحيح
2. تحقق من صلاحيات Google Apps Script
3. افتح Console وابحث عن رسائل الخطأ

---

## 📞 الدعم والمساعدة

إذا واجهت أي مشكلة:

1. **افتح Console (F12)** وابحث عن رسائل الخطأ
2. **تحقق من الإنترنت** والاتصال بـ Google
3. **أعد تحميل الصفحة** (Ctrl+Shift+R)
4. **امسح ذاكرة التخزين المؤقت** وحاول مرة أخرى

---

## 🎯 نصائح مهمة

✅ **احفظ التغييرات** قبل الرفع
✅ **اختبر التغييرات محلياً** أولاً
✅ **استخدم Git** لتتبع التغييرات
✅ **احتفظ بنسخة احتياطية** من الملفات المهمة
✅ **حدّث المكتبات** بانتظام

---

**تم إنشاء هذا الدليل في:** 2024-01-07
**الإصدار:** 1.0.0
