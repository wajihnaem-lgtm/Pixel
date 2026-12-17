# بيكسل — Pixel

موقع استوديو **بيكسل** لتصميم وتطوير المواقع والهوية البصرية، بواجهة عربية كاملة (RTL) وتصميم داكن بألوان بنفسجية وسماوية.

![نموذج من أعمال بيكسل](pixel/work-noor-academy.png)

## الموقع الحي

https://wajihnaem-lgtm.github.io/Pixel/

## عن المشروع

صفحة هبوط احترافية لاستوديو رقمي، تعرض الخدمات ونماذج الأعمال وطريقة العمل والباقات والأسئلة الشائعة وفورم طلب مشروع.

## المميزات

- واجهة عربية RTL بخط Cairo
- تصميم متجاوب مع قائمة تنقل للموبايل
- أنيميشن ظهور عند التمرير وعدّادات أرقام، مع احترام `prefers-reduced-motion`
- صور مع تحميل كسول (lazy loading)
- فورم تواصل بسيط يجهّز رسالة جاهزة للإرسال
- تهيئة أساسية لمحركات البحث ووسوم Open Graph

## التقنيات

- HTML5
- CSS3 (متغيرات، Grid، Flexbox، أنيميشن)
- JavaScript (IntersectionObserver، التعامل مع الفورم)

## التشغيل محليًا

افتح `index.html` مباشرة في المتصفح، أو شغّل خادمًا محليًا بسيطًا:

```bash
python3 -m http.server 8000
```

ثم افتح `http://localhost:8000`.

## هيكل المشروع

```text
Pixel/
├── index.html
├── style.css
├── script.js
├── README.md
└── pixel/
    ├── work-noor-academy.png
    ├── work-style-store.png
    ├── work-aqar-pro.png
    └── work-qahwa-dokkan.png
```

## التواصل

- LinkedIn: https://www.linkedin.com/in/wajih-agwa-954177384/
