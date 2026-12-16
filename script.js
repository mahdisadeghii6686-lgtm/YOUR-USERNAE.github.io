// NOVA DIGITAL — front-end interactions
const langToggle = document.getElementById('langToggle');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
let currentLang = 'fa';

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'fa' ? 'en' : 'fa';
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'fa' ? 'rtl' : 'ltr';
  document.body.dir = currentLang === 'fa' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-fa][data-en]').forEach(el => {
    el.innerHTML = el.dataset[currentLang];
  });
  langToggle.textContent = currentLang === 'fa' ? 'EN' : 'FA';
  document.querySelectorAll('input, textarea').forEach(el => {
    el.dir = currentLang === 'fa' ? 'rtl' : 'ltr';
  });
});

menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('orderForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  // Replace this placeholder with your actual business email before publishing.
  const businessEmail = 'YOUR_EMAIL@example.com';
  if (businessEmail === 'YOUR_EMAIL@example.com') {
    document.getElementById('formNote').textContent =
      currentLang === 'fa'
        ? 'فرم آماده است؛ برای فعال شدن ارسال، ایمیل واقعی کسب‌وکار را در فایل script.js جایگزین YOUR_EMAIL@example.com کنید.'
        : 'The form is ready. Replace YOUR_EMAIL@example.com in script.js with your business email to enable email submission.';
    return;
  }
  const subject = encodeURIComponent('NOVA DIGITAL — New project request');
  const body = encodeURIComponent(
    `Name: ${form.get('name')}\nContact: ${form.get('contact')}\nService: ${form.get('service')}\nDetails: ${form.get('details')}`
  );
  window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;
});
