# ARABESQUE على Cloudflare Pages وD1

هذا الفرع مخصص لـ Cloudflare Pages. خطة Workers Free وD1 Free لها حدود استخدام.

1. أنشئ مشروع Pages من مستودع mohamedaidy18-arch/velora واختر فرع cloudflare.
2. أمر البناء `node build-cloudflare.cjs` ومجلد الإخراج `dist`.
3. أنشئ قاعدة D1 باسم `velora-db`.
4. من إعدادات Pages ثم Bindings أضف D1 binding باسم `DB` واختر القاعدة، ثم أعد النشر.

تُنشأ الجداول تلقائيًا عند أول طلب. تحفظ نماذج المشاريع في projects وتعرض صفحة المتابعة المرحلة والتقدم باستخدام رقم المرجع. يمكن تحديث بيانات التشغيل من لوحة D1. لا تنقل النسخة بيانات SQLite المحلية.

الموقع المنشور على GitHub Pages من فرع main يظل مستقلًا عن هذه النسخة.
