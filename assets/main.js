const btn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');

btn.addEventListener('click', () => {
  btn.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
nav.addEventListener('click', e => {
  if (e.target.tagName !== 'A') return;
  nav.classList.remove('open');
  btn.setAttribute('aria-expanded', false);
});

const toast = document.querySelector('.toast');
let timer;
function notify(text) {
  toast.textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => (toast.textContent = ''), 3500);
}

// فیلتر نان‌ها
const chips = document.querySelectorAll('.chips button');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.setAttribute('aria-pressed', c === chip));
  document.querySelectorAll('.card').forEach(card => {
    card.hidden = chip.dataset.f !== 'all' && card.dataset.type !== chip.dataset.f;
  });
}));

// رزرو نمایشی (بدون بک‌اند)
document.querySelectorAll('.reserve').forEach(b => b.addEventListener('click', () => {
  const done = b.classList.toggle('done');
  b.textContent = done ? 'رزرو شد (لغو)' : 'رزرو نان';
  notify(done ? 'رزرو آزمایشی ثبت شد' : 'رزرو لغو شد');
}));

// ثبت فروشگاه (نمایشی)
const dialog = document.getElementById('reg');
const form = dialog.querySelector('form');
document.getElementById('open-reg').addEventListener('click', () => dialog.showModal());
form.addEventListener('submit', e => {
  if (e.submitter?.value === 'cancel') return;
  form.reset();
  notify('فرم آزمایشی است و هنوز جایی ذخیره نمی‌شود');
});

// بعد از تغییر فیلتر، اسلایدر از اول شروع شود
const slider = document.querySelector('#offers .grid');
chips.forEach(chip => chip.addEventListener('click', () => {
  slider.querySelector('.card:not([hidden])')?.scrollIntoView({ block: 'nearest', inline: 'start' });
}));
