// Builds the placeholder cross-H wordmark around the measured letters, then lets CSS draw it.
// PLACEHOLDER: replace the whole <svg class="wordmark"> with Claudia's vector logo when it arrives.

export function buildWordmark(): void {
  const svg = document.querySelector<SVGSVGElement>('.wordmark');
  if (!svg) return;
  const s = svg.querySelector<SVGTextElement>('.wordmark__s')!;
  const rest = svg.querySelector<SVGTextElement>('.wordmark__rest')!;
  const up = svg.querySelector<SVGPathElement>('.wm-upright')!;
  const arm = svg.querySelector<SVGPathElement>('.wm-arm')!;
  const stem = svg.querySelector<SVGPathElement>('.wm-stem')!;
  const rays = svg.querySelector<SVGGElement>('.wordmark__rays')!;

  const layout = () => {
    const baseline = 230;
    const sW = s.getComputedTextLength();
    const restW = rest.getComputedTextLength();
    const hW = 112; // width of the drawn H
    const gap = 6;
    const total = sW + gap + hW + gap + restW;
    const x0 = (1000 - total) / 2;
    s.setAttribute('x', x0.toFixed(1));
    const hx = x0 + sW + gap;
    rest.setAttribute('x', (hx + hW + gap).toFixed(1));

    const ux = hx + 22; // the upright of the cross
    up.setAttribute('d', `M${ux} 44 C ${ux - 1} 120, ${ux + 2} 200, ${ux - 3} 284`);
    arm.setAttribute('d', `M${hx - 14} 128 C ${hx + 30} 122, ${hx + 80} 124, ${hx + 112} 120`);
    stem.setAttribute('d', `M${hx + 92} 92 C ${hx + 95} 140, ${hx + 90} 190, ${hx + 96} ${baseline}`);

    rays.innerHTML = '';
    const cx = ux, cy = 40;
    const angles = [-160, -135, -112, -90, -68, -45, -20];
    angles.forEach((a, i) => {
      const r1 = 20, r2 = i === 3 ? 62 : i % 2 ? 44 : 52;
      const rad = (a * Math.PI) / 180;
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', `M${(cx + Math.cos(rad) * r1).toFixed(1)} ${(cy + Math.sin(rad) * r1).toFixed(1)} L${(cx + Math.cos(rad) * r2).toFixed(1)} ${(cy + Math.sin(rad) * r2).toFixed(1)}`);
      p.setAttribute('pathLength', '1');
      p.style.setProperty('--i', String(i));
      rays.appendChild(p);
    });
    svg.classList.add('is-ready');
  };

  const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
  if (fonts?.ready) fonts.ready.then(layout); else layout();
}
