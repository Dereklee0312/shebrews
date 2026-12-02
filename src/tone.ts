// Page tone follows the time in Mauritius (UTC+4, no daylight saving).
// dawn 05:00–07:00 · day 07:00–17:00 · dusk 17:00–19:00 · night 19:00–05:00
// Testing override: add ?time=dawn | day | dusk | night to the URL.

export type Tone = 'dawn' | 'day' | 'dusk' | 'night';
const TONES: Tone[] = ['dawn', 'day', 'dusk', 'night'];

export function mauritiusMinutes(now = new Date()): number {
  return ((now.getUTCHours() + 4) % 24) * 60 + now.getUTCMinutes();
}

export function toneFor(minutes: number): Tone {
  if (minutes >= 300 && minutes < 420) return 'dawn';
  if (minutes >= 420 && minutes < 1020) return 'day';
  if (minutes >= 1020 && minutes < 1140) return 'dusk';
  return 'night';
}

export function overrideTone(): Tone | null {
  const q = new URLSearchParams(location.search).get('time');
  return q && (TONES as string[]).includes(q) ? (q as Tone) : null;
}

const LABEL: Record<Tone, string> = { dawn: 'first light', day: 'daylight', dusk: 'golden hour', night: 'night' };

export function startTone(): void {
  const root = document.documentElement;
  const timeEl = document.querySelector<HTMLTimeElement>('.clock__time');
  const toneEl = document.querySelector<HTMLElement>('.clock__tone');
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const forced = overrideTone();

  const tick = () => {
    const mins = mauritiusMinutes();
    const tone = forced ?? toneFor(mins);
    if (root.dataset.tone !== tone) root.dataset.tone = tone;
    const hh = String(Math.floor(mins / 60)).padStart(2, '0');
    const mm = String(mins % 60).padStart(2, '0');
    if (timeEl) { timeEl.textContent = `${hh}:${mm}`; timeEl.dateTime = `${hh}:${mm}+04:00`; }
    if (toneEl) toneEl.textContent = LABEL[tone] + (forced ? ' (preview)' : '');
    if (meta) meta.content = tone === 'night' ? '#1C120B' : tone === 'day' ? '#FDF2E0' : '#F8E2BE';
  };
  tick();
  setInterval(tick, 30_000);
}
