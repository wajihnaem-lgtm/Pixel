// بيكسل — تفاعلات الصفحة

// ظهور العناصر عند التمرير
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// عدّاد الأرقام
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count;
    let cur = 0;
    const step = Math.max(1, Math.round(target / 40));
    const tick = () => {
      cur = Math.min(target, cur + step);
      el.textContent = cur;
      if (cur < target) requestAnimationFrame(tick);
    };
    tick();
    counterIO.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

// ظل شريط التنقل عند التمرير
const nav = document.getElementById('nav');
addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 40);
}, { passive: true });

// قائمة الموبايل
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

// تحديث رقم الميزانية
const budget = document.getElementById('budget');
const budgetOut = document.getElementById('budgetOut');
const formatBudget = v => Number(v).toLocaleString('en-US');
budget.addEventListener('input', () => { budgetOut.textContent = formatBudget(budget.value); });

// فورم التواصل: تجهيز رسالة جاهزة للإرسال على LinkedIn
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }
  const data = new FormData(form);
  const message =
`أهلًا بيكسل، أنا ${data.get('fname')}.
نوع المشروع: ${data.get('type')}
الميزانية التقريبية: ${formatBudget(data.get('budget'))} ج.م
إيميلي: ${data.get('email')}
رسالتي: ${data.get('msg')}`;
  try {
    await navigator.clipboard.writeText(message);
    formStatus.textContent = 'تم تجهيز رسالتك ونسخها — الصقها لنا في رسالة على LinkedIn وهنرد خلال 24 ساعة.';
  } catch {
    formStatus.textContent = 'انسخ الرسالة دي وابعتها لنا على LinkedIn: ' + message;
  }
});
