// ============================================================
// إعدادات عامة — غيّر أرقام الواتساب هنا حسب كل قسم
// ============================================================
const API_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:4000'
  : ''; // في الإنتاج: نفس الدومين (أو ضع رابط الباك اند هنا)

const SERVICES = [
  {
    name: { ar: 'الأشعة العادية (X-Ray)', en: 'X-Ray' },
    desc: {
      ar: 'فحوصات العظام والصدر والمفاصل بجودة عالية وسرعة في التسليم.',
      en: 'Bone, chest and joint imaging with high image quality and fast delivery.'
    },
    whatsapp: '201000000001',
    icon: 'bone'
  },
  {
    name: { ar: 'الأشعة المقطعية (CT)', en: 'CT Scan' },
    desc: {
      ar: 'تصوير مقطعي دقيق للأعضاء الداخلية بأحدث الأجهزة.',
      en: 'Precise cross-sectional imaging of internal organs with modern equipment.'
    },
    whatsapp: '201000000002',
    icon: 'scan'
  },
  {
    name: { ar: 'الرنين المغناطيسي (MRI)', en: 'MRI' },
    desc: {
      ar: 'تصوير تفصيلي للمخ والعمود الفقري والمفاصل والأنسجة الرخوة.',
      en: 'Detailed imaging of the brain, spine, joints and soft tissue.'
    },
    whatsapp: '201000000003',
    icon: 'brain'
  },
  {
    name: { ar: 'الموجات فوق الصوتية', en: 'Ultrasound' },
    desc: {
      ar: 'سونار عام، حمل، بطن وحوض بإشراف أطباء متخصصين.',
      en: 'General, pregnancy, abdominal and pelvic ultrasound by specialists.'
    },
    whatsapp: '201000000004',
    icon: 'wave'
  },
  {
    name: { ar: 'أشعة الأسنان', en: 'Dental X-Ray' },
    desc: {
      ar: 'أشعة بانوراما وأشعة دقيقة للأسنان والفكين.',
      en: 'Panoramic and detailed X-rays for teeth and jaws.'
    },
    whatsapp: '201000000005',
    icon: 'tooth'
  },
  {
    name: { ar: 'أشعة الثدي (ماموجرام)', en: 'Mammogram' },
    desc: {
      ar: 'فحص مبكر ودقيق بخصوصية تامة وأجهزة رقمية حديثة.',
      en: 'Early, accurate screening with full privacy and digital equipment.'
    },
    whatsapp: '201000000006',
    icon: 'ribbon'
  }
];

// ============================================================
// i18n dictionary
// ============================================================
const I18N = {
  ar: {
    'brand.name': 'مركز الرضوانية',
    'brand.suffix': 'للأشعة',
    'nav.home': 'الرئيسية',
    'nav.about': 'عن المركز',
    'nav.services': 'أنواع الأشعة',
    'nav.hours': 'مواعيد العمل',
    'nav.location': 'الموقع',
    'nav.contact': 'تواصل معنا',
    'nav.call': 'اتصل الآن',
    'hero.eyebrow': 'مركز أشعة تشخيصية · الأقصر',
    'hero.title.a': 'دِقّة التشخيص،',
    'hero.title.b': 'بهدوء',
    'hero.title.c': 'يليق بثقتكم',
    'hero.desc': 'مركز الرضوانية للأشعة يقدّم خدمات الأشعة التشخيصية بأحدث الأجهزة وأدق النتائج، في بيئة مريحة داخل مدينة الأقصر — لأن راحتكم جزء من رعايتنا.',
    'hero.cta1': 'تصفّح أنواع الأشعة',
    'hero.cta2': 'حجز سريع واتساب',
    'hero.stat1': 'عامًا من الخبرة',
    'hero.stat2': 'أنواع فحوصات',
    'hero.stat3strong': 'يوميًا',
    'hero.stat3': 'عدا الجمعة',
    'about.eyebrow': 'عن المركز',
    'about.title': 'رعاية تشخيصية دقيقة، بلمسة إنسانية',
    'about.text': 'منذ تأسيسه، حرص مركز الرضوانية للأشعة على الجمع بين الدقة الطبية والراحة النفسية للمريض. نعمل بأجهزة حديثة يشرف عليها فريق من الأطباء وفنيي الأشعة المتخصصين، ونؤمن بأن كل تقرير يخرج من عندنا يجب أن يكون سندًا حقيقيًا لقرار طبي سليم.',
    'about.p1': 'أجهزة حديثة معايرة دوريًا لضمان جودة الصورة',
    'about.p2': 'فريق طبي وفني متخصص في جميع أنواع الفحوصات',
    'about.p3': 'تسليم التقارير والأفلام رقميًا وبسرعة',
    'about.p4': 'خصوصية وراحة تامة أثناء إجراء الفحص',
    'services.eyebrow': 'الخدمات',
    'services.title': 'أنواع الأشعة المتاحة',
    'services.sub': 'اختر نوع الفحص لمعرفة التفاصيل والحجز مباشرة عبر واتساب القسم المختص',
    'services.book': 'احجز عبر واتساب القسم',
    'hours.eyebrow': 'مواعيد العمل',
    'hours.title': 'نستقبلكم على مدار الأسبوع',
    'hours.days1': 'السبت — الخميس',
    'hours.time1': '9:00 ص — 10:00 م',
    'hours.status1': 'عمل',
    'hours.days2': 'الجمعة',
    'hours.time2': '2:00 م — 9:00 م',
    'hours.status2': 'دوام مخفّض',
    'hours.note': 'الحالات الطارئة يتم استقبالها بالتنسيق المسبق عبر واتساب المركز.',
    'location.eyebrow': 'الموقع',
    'location.title': 'العنوان واللوكيشن',
    'location.addressLabel': 'العنوان',
    'location.address': 'شارع كورنيش النيل، أمام المتحف، مدينة الأقصر، محافظة الأقصر، جمهورية مصر العربية',
    'location.phoneLabel': 'الهاتف',
    'location.mapBtn': 'فتح في خرائط جوجل',
    'contact.eyebrow': 'تواصل معنا',
    'contact.title': 'استفسار أو شكوى؟ إحنا مستنيينكم',
    'contact.sub': 'رأيكم يهمنا، ونتعامل مع كل رسالة بجدية لتحسين خدمتنا باستمرار',
    'contact.name': 'الاسم',
    'contact.namePh': 'اكتب اسمك',
    'contact.phone': 'رقم الهاتف',
    'contact.type': 'نوع الرسالة',
    'contact.opt1': 'استفسار',
    'contact.opt2': 'طلب حجز',
    'contact.opt3': 'شكوى',
    'contact.opt4': 'أخرى',
    'contact.message': 'الرسالة',
    'contact.messagePh': 'اكتب تفاصيل رسالتك هنا...',
    'contact.submit': 'إرسال الرسالة',
    'contact.submitting': 'جاري الإرسال...',
    'contact.directTitle': 'تواصل مباشر',
    'contact.waGeneral': 'واتساب الاستقبال العام',
    'contact.callDirect': 'اتصال هاتفي',
    'contact.complaintsTitle': 'الشكاوى تصلنا مباشرة',
    'contact.complaintsText': 'كل شكوى تُرسل من هذا النموذج تصل فورًا لإدارة المركز، ويتم الرد عليها خلال 24 ساعة عمل.',
    'contact.errRequired': 'من فضلك املأ جميع الحقول المطلوبة.',
    'contact.success': 'تم إرسال رسالتك بنجاح، شكرًا لتواصلك معنا.',
    'contact.errServer': 'تعذّر إرسال الرسالة. حاول مرة أخرى أو تواصل عبر واتساب.',
    'footer.name': 'مركز الرضوانية للأشعة',
    'footer.copy': 'مركز الرضوانية للأشعة — الأقصر، مصر'
  },
  en: {
    'brand.name': 'Radwaneya',
    'brand.suffix': 'Radiology Center',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Radiology Services',
    'nav.hours': 'Working Hours',
    'nav.location': 'Location',
    'nav.contact': 'Contact Us',
    'nav.call': 'Call Now',
    'hero.eyebrow': 'Diagnostic Radiology Center · Luxor',
    'hero.title.a': 'Diagnostic precision,',
    'hero.title.b': 'delivered calmly',
    'hero.title.c': 'and with your trust in mind',
    'hero.desc': 'Radwaneya Radiology Center offers diagnostic imaging services with modern equipment and accurate results, in a comfortable setting in Luxor — because your comfort is part of your care.',
    'hero.cta1': 'Browse Services',
    'hero.cta2': 'Quick WhatsApp Booking',
    'hero.stat1': 'Years of experience',
    'hero.stat2': 'Types of scans',
    'hero.stat3strong': 'Daily',
    'hero.stat3': 'except Friday',
    'about.eyebrow': 'About the Center',
    'about.title': 'Accurate diagnostic care, with a human touch',
    'about.text': 'Since its founding, Radwaneya Radiology Center has combined medical precision with patient comfort. We operate modern, regularly calibrated equipment overseen by a specialized team of doctors and radiographers, and we believe every report we issue should be a solid basis for a sound medical decision.',
    'about.p1': 'Modern equipment, regularly calibrated for image quality',
    'about.p2': 'Specialized medical and technical team for all scan types',
    'about.p3': 'Reports and films delivered digitally and quickly',
    'about.p4': 'Complete privacy and comfort during your scan',
    'services.eyebrow': 'Services',
    'services.title': 'Available Radiology Services',
    'services.sub': 'Choose a scan type for details, and book directly via the department\u2019s WhatsApp',
    'services.book': 'Book via department WhatsApp',
    'hours.eyebrow': 'Working Hours',
    'hours.title': 'Open for you throughout the week',
    'hours.days1': 'Sat — Thu',
    'hours.time1': '9:00 AM — 10:00 PM',
    'hours.status1': 'Open',
    'hours.days2': 'Friday',
    'hours.time2': '2:00 PM — 9:00 PM',
    'hours.status2': 'Limited hours',
    'hours.note': 'Emergency cases are accepted with prior coordination via the center\u2019s WhatsApp.',
    'location.eyebrow': 'Location',
    'location.title': 'Address & Location',
    'location.addressLabel': 'Address',
    'location.address': 'Corniche El Nile Street, opposite the Museum, Luxor City, Luxor Governorate, Egypt',
    'location.phoneLabel': 'Phone',
    'location.mapBtn': 'Open in Google Maps',
    'contact.eyebrow': 'Contact Us',
    'contact.title': 'An inquiry or a complaint? We\u2019re listening',
    'contact.sub': 'Your feedback matters — we take every message seriously to keep improving our service',
    'contact.name': 'Name',
    'contact.namePh': 'Enter your name',
    'contact.phone': 'Phone Number',
    'contact.type': 'Message Type',
    'contact.opt1': 'Inquiry',
    'contact.opt2': 'Booking Request',
    'contact.opt3': 'Complaint',
    'contact.opt4': 'Other',
    'contact.message': 'Message',
    'contact.messagePh': 'Write your message details here...',
    'contact.submit': 'Send Message',
    'contact.submitting': 'Sending...',
    'contact.directTitle': 'Direct Contact',
    'contact.waGeneral': 'Reception WhatsApp',
    'contact.callDirect': 'Phone Call',
    'contact.complaintsTitle': 'Complaints reach us directly',
    'contact.complaintsText': 'Every complaint sent via this form reaches the center\u2019s management immediately, with a reply within 24 working hours.',
    'contact.errRequired': 'Please fill in all required fields.',
    'contact.success': 'Your message was sent successfully, thank you for reaching out.',
    'contact.errServer': 'Could not send the message. Please try again or reach us on WhatsApp.',
    'footer.name': 'Radwaneya Radiology Center',
    'footer.copy': 'Radwaneya Radiology Center — Luxor, Egypt'
  }
};

let currentLang = document.documentElement.lang === 'en' ? 'en' : 'ar';

function t(key){
  return (I18N[currentLang] && I18N[currentLang][key]) || key;
}

function applyI18n(){
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[currentLang][key] !== undefined) el.textContent = I18N[currentLang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (I18N[currentLang][key] !== undefined) el.setAttribute('placeholder', I18N[currentLang][key]);
  });
  document.title = currentLang === 'en'
    ? 'Radwaneya Radiology Center | Luxor'
    : 'مركز الرضوانية للأشعة | الأقصر';
  const langLabel = document.getElementById('langLabel');
  if (langLabel) langLabel.textContent = currentLang === 'ar' ? 'EN' : 'AR';
}

function setLang(lang){
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  try { localStorage.setItem('radwaneya-lang', lang); } catch(e){}
  applyI18n();
  renderServices();
}

function initLangToggle(){
  const btn = document.getElementById('langToggle');
  applyI18n();
  btn.addEventListener('click', () => setLang(currentLang === 'ar' ? 'en' : 'ar'));
}

// ============================================================
// Theme (dark / light)
// ============================================================
function setTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('radwaneya-theme', theme); } catch(e){}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#211C17' : '#F5EFE3');
}

function initThemeToggle(){
  const btn = document.getElementById('themeToggle');
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
}

const ICONS = {
  bone: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 6a2.5 2.5 0 1 1 3.5 2.3l5.2 5.2A2.5 2.5 0 1 1 17 18a2.5 2.5 0 0 1-3.5-2.3L8.3 10.5A2.5 2.5 0 0 1 6 6Z" stroke="currentColor" stroke-width="1.5"/></svg>',
  scan: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" stroke-width="1.5"/><path d="M3 12h18M12 3v18" stroke="currentColor" stroke-width="1.5"/></svg>',
  brain: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-1 5.8V15a3 3 0 0 0 3 3h1v2M15 4a3 3 0 0 1 3 3 3 3 0 0 1 1 5.8V15a3 3 0 0 1-3 3h-1v2M9 7h6M9 11h6" stroke="currentColor" stroke-width="1.4"/></svg>',
  wave: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M2 12c2-4 4 4 6 0s4-4 6 0 4 4 6 0M2 17c2-4 4 4 6 0s4-4 6 0 4 4 6 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  tooth: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 4c-3 0-5 1.6-5 4.2 0 2 1 3 1.2 5.4.2 2.2.8 5.4 2 5.4 1.1 0 1-3 1.8-3s.7 3 1.8 3c1.2 0 1.8-3.2 2-5.4.2-2.4 1.2-3.4 1.2-5.4C17 5.6 15 4 12 4Z" stroke="currentColor" stroke-width="1.4"/></svg>',
  ribbon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3v7M8 6l4 4 4-4M8 21c-1-3 1-5 4-5s5 2 4 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

function renderServices(){
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = SERVICES.map((s, i) => `
    <article class="service-card reveal" style="transition-delay:${i * 60}ms">
      <div class="service-card__icon">${ICONS[s.icon] || ''}</div>
      <h3>${s.name[currentLang]}</h3>
      <p>${s.desc[currentLang]}</p>
      <a class="service-card__wa" href="https://wa.me/${s.whatsapp}" target="_blank" rel="noopener">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.6 1.4 5.1L2 22l5.1-1.3C8.6 21.6 10.3 22 12 22c5.5 0 10-4.5 10-10S17.5 2 12 2Z"/></svg>
        ${t('services.book')}
      </a>
    </article>
  `).join('');
  observeReveals();
  initServiceTilt();
}

// ============================================================
// Glass card tilt + cursor spotlight
// ============================================================
function initServiceTilt(){
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const cards = document.querySelectorAll('#servicesGrid .service-card');

  cards.forEach(card => {
    if (reduceMotion || coarsePointer) return;

    const maxTilt = 7; // degrees

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;

      card.style.transition = 'box-shadow .35s var(--ease), border-color .35s var(--ease)';
      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.025)`;
      card.style.setProperty('--mx', `${px * 100}%`);
      card.style.setProperty('--my', `${py * 100}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform .5s var(--ease), box-shadow .35s var(--ease), border-color .35s var(--ease)';
      card.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });
}

// ============================================================
// Navbar: scroll shadow + active link + mobile toggle
// ============================================================
function initNav(){
  const nav = document.getElementById('nav');
  const links = document.querySelectorAll('.nav__link');
  const sections = [...links].map(l => document.querySelector(l.getAttribute('href')));
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 12);

    let current = sections[0];
    sections.forEach(sec => {
      if (sec && window.scrollY >= sec.offsetTop - 120) current = sec;
    });
    links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + current?.id));

    const scrolltop = document.getElementById('scrolltop');
    scrolltop.classList.toggle('is-visible', window.scrollY > 500);
  }, { passive: true });

  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
  });

  navLinks.querySelectorAll('.nav__link').forEach(l =>
    l.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      burger.classList.remove('is-open');
    })
  );
}

// ============================================================
// Reveal on scroll
// ============================================================
function observeReveals(){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting){
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => io.observe(el));
}

// ============================================================
// Contact / complaints form -> backend API
// ============================================================
function initContactForm(){
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const btn = document.getElementById('submitBtn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    status.classList.remove('is-error');

    const payload = {
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      type: form.type.value,
      message: form.message.value.trim()
    };

    if (!payload.name || !payload.phone || !payload.message){
      status.textContent = t('contact.errRequired');
      status.classList.add('is-error');
      return;
    }

    btn.disabled = true;
    btn.textContent = t('contact.submitting');

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'unexpected error');

      status.textContent = t('contact.success');
      form.reset();
    } catch (err) {
      status.textContent = t('contact.errServer');
      status.classList.add('is-error');
    } finally {
      btn.disabled = false;
      btn.textContent = t('contact.submit');
    }
  });
}

// ============================================================
// Page-open transition: hold a short beat on the preloader,
// then reveal the page and let the nav drop / hero fade in.
// ============================================================
function initPreloader(){
  const preloader = document.getElementById('preloader');
  const nav = document.getElementById('nav');
  const done = () => {
    preloader.classList.add('is-hidden');
    document.body.classList.remove('is-loading');
    nav.classList.add('nav--enter');
    observeReveals();
    setTimeout(() => preloader.remove(), 700);
  };
  // small minimum delay so the transition reads intentionally, not as a flash
  const minDelay = new Promise(res => setTimeout(res, 450));
  const ready = document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise(res => window.addEventListener('load', res, { once: true }));
  Promise.all([minDelay, ready]).then(done);
}

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('is-loading');
  initLangToggle();
  initThemeToggle();
  renderServices();
  initNav();
  initContactForm();
  initPreloader();
  document.getElementById('year').textContent = new Date().getFullYear();
});
