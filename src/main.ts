import '@fontsource-variable/fraunces/full.css';
import '@fontsource-variable/fraunces/full-italic.css';
import '@fontsource/instrument-sans/400.css';
import '@fontsource/instrument-sans/500.css';
import '@fontsource/instrument-sans/600.css';
import '@fontsource/caveat/500.css';
import './style.css';
import { startTone } from './tone';
import { buildWordmark } from './wordmark';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

startTone();
buildWordmark();

// Gentle reveal on scroll (content is visible without JS; .js is set in index.html).
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
  { rootMargin: '0px 0px -10% 0px' }
);
document.querySelectorAll('.reveal, .case, .shot, .note, .pour li, .ledger li').forEach((el) => io.observe(el));

// Count-up numbers in the ledger.
const counters = document.querySelectorAll<HTMLElement>('.num[data-count]');
const countIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement;
    countIO.unobserve(el);
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? '';
    if (reduced) { el.textContent = end + suffix; return; }
    const t0 = performance.now();
    const dur = 1100;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(end * eased) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}, { threshold: 0.6 });
counters.forEach((c) => countIO.observe(c));

// Order ticket: date stamp + submit handling.
const form = document.querySelector<HTMLFormElement>('.ticket');
const dateEl = document.querySelector('.ticket__date');
if (dateEl) dateEl.textContent = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Indian/Mauritius' });
document.querySelectorAll('.year').forEach((y) => (y.textContent = String(new Date().getFullYear())));

if (form) {
  const status = form.querySelector<HTMLElement>('.ticket__status')!;
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const name = form.querySelector<HTMLInputElement>('#f-name')!;
    const email = form.querySelector<HTMLInputElement>('#f-email')!;
    if (!name.value.trim() || !email.validity.valid || !email.value) {
      status.textContent = 'Just your name and a valid email, please, so I can reply.';
      (name.value.trim() ? email : name).focus();
      return;
    }
    form.classList.add('is-pouring');
    if (form.action.includes('TODO_FORM_ID')) {
      status.textContent = 'Thank you! (Draft site: this form is not connected yet, so nothing was sent.)';
      return;
    }
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      status.textContent = res.ok ? 'Order received. I’ll be in touch within two working days.' : 'Something went wrong. Please try WhatsApp or email instead.';
      if (res.ok) form.reset();
    } catch {
      status.textContent = 'Something went wrong. Please try WhatsApp or email instead.';
    }
  });
}
