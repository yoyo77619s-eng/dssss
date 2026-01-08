# ⚡ دليل التعديلات السريعة

## 1️⃣ تغيير اسم التطبيق

### الملف: `client/index.html`
```html
<title>نظام تقارير الباحثين - Prism Flux</title>
<!-- غيّر إلى -->
<title>اسم جديد للتطبيق</title>
```

### الملف: `client/src/pages/Home.tsx`
```tsx
<h1 className="text-4xl font-bold text-cyan-400 mb-2">نظام التقارير</h1>
<!-- غيّر إلى -->
<h1 className="text-4xl font-bold text-cyan-400 mb-2">اسم جديد</h1>
```

---

## 2️⃣ تغيير الألوان الأساسية

### الملف: `client/src/index.css`

**الألوان الحالية:**
```css
:root {
  --background: oklch(0.141 0.005 285.823);  /* أسود */
  --foreground: oklch(0.85 0.005 65);         /* أبيض */
}
```

**ألوان بديلة:**
```css
/* للمظهر الفاتح */
:root {
  --background: oklch(1 0 0);                 /* أبيض */
  --foreground: oklch(0.235 0.015 65);        /* أسود */
}

/* للمظهر الأزرق */
:root {
  --background: oklch(0.1 0.05 250);          /* أزرق داكن */
  --foreground: oklch(0.95 0.01 65);          /* أبيض */
}
```

---

## 3️⃣ تغيير فترة فحص الإشعارات

### الملف: `client/src/hooks/useRealtimeNotifications.ts`

```tsx
const DEFAULT_CONFIG: NotificationConfig = {
  checkInterval: 15000,  // 15 ثانية (القيمة الحالية)
  enableSound: true,
};

// غيّر إلى:
const DEFAULT_CONFIG: NotificationConfig = {
  checkInterval: 5000,   // 5 ثوانٍ (أسرع)
  enableSound: true,
};

// أو:
const DEFAULT_CONFIG: NotificationConfig = {
  checkInterval: 30000,  // 30 ثانية (أبطأ)
  enableSound: true,
};
```

---

## 4️⃣ إيقاف الصوت

### الملف: `client/src/hooks/useRealtimeNotifications.ts`

```tsx
const DEFAULT_CONFIG: NotificationConfig = {
  checkInterval: 15000,
  enableSound: false,  // غيّر من true إلى false
};
```

---

## 5️⃣ تغيير عدد الزيارات المستهدفة

### الملف: `client/src/pages/DailyReports.tsx`

```tsx
const [formData, setFormData] = useState<Report>({
  // ...
  assignedVisits: 13,  // الرقم الحالي
  // ...
});

// غيّر إلى:
const [formData, setFormData] = useState<Report>({
  // ...
  assignedVisits: 10,  // أو أي رقم آخر
  // ...
});
```

---

## 6️⃣ تغيير رسالة الإشعار

### الملف: `client/src/hooks/useRealtimeNotifications.ts`

```tsx
const notification: NotificationPayload = {
  id: `report_${Date.now()}_${Math.random()}`,
  type: 'report_submitted',
  title: '📊 تقرير يومي جديد',  // غيّر هذا
  message: `قام الباحث ${report.researcherName || 'غير معروف'} بإرسال تقريره اليومي من ${report.region || 'منطقة غير محددة'}`,  // أو هذا
  // ...
};
```

---

## 7️⃣ إضافة حقل جديد في النموذج

### الملف: `client/src/pages/DailyReports.tsx`

1. **أضف الحقل في الـ Interface:**
```tsx
interface Report {
  // ... الحقول الموجودة
  newField: string;  // حقل جديد
}
```

2. **أضفه في الـ State:**
```tsx
const [formData, setFormData] = useState<Report>({
  // ... الحقول الموجودة
  newField: '',  // قيمة افتراضية
});
```

3. **أضفه في النموذج:**
```tsx
<div>
  <label className="block text-sm font-semibold text-cyan-400 mb-2">
    اسم الحقل الجديد
  </label>
  <Input
    type="text"
    value={formData.newField}
    onChange={(e) => handleFieldChange('newField', e.target.value)}
    className="bg-slate-800 border-slate-700 text-white"
    placeholder="أدخل القيمة"
  />
</div>
```

---

## 8️⃣ تغيير روابط Google

### الملف: `client/public/config.js`

```javascript
// البحث عن هذه الأسطر:
const SPREADSHEET_ID = '1ntOVdHp9ulj4HAnXv_WgPa9crcY-O4QQfjFJE_enphc';
const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwukHQIigVpk5gTVpPq4FI_o3GC8LsjVdWVTn6-uN0NF7jlxGxWTwVGcEqJh3QXOeNi/exec';

// وغيّرها إلى روابطك الجديدة
```

### الملف: `client/src/pages/DailyReports.tsx`

```tsx
const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_NEW_URL/exec';
```

### الملف: `client/src/hooks/useRealtimeNotifications.ts`

```tsx
const GOOGLE_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/YOUR_NEW_URL/exec';
```

---

## 9️⃣ تغيير الخط (Font)

### الملف: `client/index.html`

```html
<!-- الخط الحالي -->
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet" />

<!-- غيّر إلى خط آخر -->
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;700&display=swap" rel="stylesheet" />
```

### الملف: `client/src/index.css`

```css
body {
  font-family: 'Tajawal', 'Segoe UI', sans-serif;  /* غيّر Tajawal إلى Cairo */
}
```

---

## 🔟 تغيير عدد الإشعارات المعروضة

### الملف: `client/src/components/NotificationCenter.tsx`

```tsx
setNotifications((prev) => {
  const filtered = prev.filter(n => n.id !== notification.id);
  return [newNotification, ...filtered].slice(0, 10);  // غيّر 10 إلى رقم آخر
});
```

---

## 📋 خطوات بعد التعديل

1. **احفظ الملف** (Ctrl+S)
2. **شغّل النظام محلياً** (`pnpm dev`)
3. **اختبر التغييرات** في المتصفح
4. **أعد تحميل الصفحة** (Ctrl+Shift+R)
5. **إذا كان كل شيء تمام، ارفعه**

---

## ⚠️ نصائح مهمة

- **لا تحذف الأقواس أو الفواصل**
- **تأكد من أن الأقواس متطابقة**
- **استخدم نفس الصيغة للنصوص العربية**
- **احفظ نسخة احتياطية قبل التعديل**
- **اختبر التغييرات قبل الرفع**

---

**آخر تحديث:** 2024-01-07
