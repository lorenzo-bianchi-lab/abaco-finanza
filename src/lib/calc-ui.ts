/**
 * Browser helpers shared by the calculator pages: reading inputs, validating them,
 * writing results and drawing simple, accessible SVG charts.
 * Nothing is stored or sent anywhere.
 */

export type Field = { name: string; label: string; min?: number; max?: number; optional?: boolean };

/** Reads a numeric field; empty optional fields return 0. */
export function readNumber(form: HTMLFormElement, name: string): number {
  const el = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;
  if (!el) return NaN;
  const raw = el.value.trim().replace(/[,\s€%]/g, '');
  return raw === '' ? NaN : Number(raw);
}

/**
 * Validates fields and returns their values, or null after showing an error message.
 * Invalid inputs get aria-invalid so assistive technologies announce them.
 */
export function readFields(form: HTMLFormElement, fields: Field[]): Record<string, number> | null {
  const values: Record<string, number> = {};
  const errors: string[] = [];
  for (const f of fields) {
    const el = form.elements.namedItem(f.name) as HTMLInputElement | null;
    let v = readNumber(form, f.name);
    if (Number.isNaN(v) && f.optional) v = 0;
    const bad = !Number.isFinite(v) || (f.min !== undefined && v < f.min) || (f.max !== undefined && v > f.max);
    el?.setAttribute('aria-invalid', bad ? 'true' : 'false');
    if (bad) {
      const range =
        f.min !== undefined && f.max !== undefined
          ? ` between ${f.min.toLocaleString('en-US')} and ${f.max.toLocaleString('en-US')}`
          : f.min !== undefined
            ? ` of at least ${f.min.toLocaleString('en-US')}`
            : '';
      errors.push(`Enter a number${range} for “${f.label}”.`);
    }
    values[f.name] = v;
  }
  const box = form.querySelector<HTMLElement>('[data-calc-error]');
  const results = form.querySelector<HTMLElement>('[data-calc-results]');
  if (box) {
    box.hidden = errors.length === 0;
    box.textContent = errors.join(' ');
  }
  if (results) results.classList.toggle('is-stale', errors.length > 0);
  return errors.length ? null : values;
}

/** Writes text into every [data-out="key"] element inside `root`. */
export function output(root: ParentNode, key: string, text: string): void {
  root.querySelectorAll<HTMLElement>(`[data-out="${key}"]`).forEach((el) => {
    el.textContent = text;
  });
}

/**
 * Recomputes on every edit; Enter on the form does not reload the page.
 * `compute` may return a one-sentence summary: it is announced to screen readers
 * through the form's [data-calc-live] region once typing pauses, not on every keystroke.
 */
export function bindCalculator(form: HTMLFormElement, compute: () => string | void): void {
  const live = form.querySelector<HTMLElement>('[data-calc-live]');
  let timer: ReturnType<typeof setTimeout> | undefined;
  const run = (announce: boolean) => {
    const summary = compute();
    if (!live || !announce) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      live.textContent = summary || '';
    }, 900);
  };
  form.addEventListener('input', () => run(true));
  form.addEventListener('change', () => run(true));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    run(true);
  });
  form.addEventListener('reset', () => setTimeout(() => run(true), 0));
  run(false);
}

const compact = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', notation: 'compact', maximumFractionDigits: 1 });
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** "Nice" upper bound for an axis. */
function niceMax(v: number): number {
  if (v <= 0) return 1;
  const exp = 10 ** Math.floor(Math.log10(v));
  const f = v / exp;
  const nice = f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10;
  return nice * exp;
}

export interface Series {
  label: string;
  values: number[];
  /** CSS color (use the design tokens). */
  color: string;
}

/**
 * Stacked bar chart as SVG markup. The chart is decorative for screen readers
 * (aria-hidden): every value is also available in the table next to it.
 */
export function stackedBars(labels: string[], series: Series[]): string {
  const W = 640;
  const H = 260;
  const left = 58;
  const right = 8;
  const top = 10;
  const bottom = 28;
  const iw = W - left - right;
  const ih = H - top - bottom;
  const n = labels.length;
  const totals = labels.map((_, i) => series.reduce((a, s) => a + Math.max(s.values[i] ?? 0, 0), 0));
  const max = niceMax(Math.max(...totals, 0));
  const step = iw / Math.max(n, 1);
  const bw = Math.max(Math.min(step * 0.72, 28), 1.5);
  const y = (v: number) => top + ih - (v / max) * ih;
  let svg = `<svg viewBox="0 0 ${W} ${H}" class="calc-svg" aria-hidden="true" focusable="false">`;
  for (let k = 0; k <= 4; k++) {
    const v = (max / 4) * k;
    const yy = y(v);
    svg += `<line x1="${left}" x2="${W - right}" y1="${yy}" y2="${yy}" class="grid"/>`;
    svg += `<text x="${left - 8}" y="${yy + 4}" text-anchor="end" class="tick">${esc(compact.format(v))}</text>`;
  }
  const every = Math.ceil(n / 10);
  labels.forEach((lab, i) => {
    const x = left + step * i + (step - bw) / 2;
    let acc = 0;
    for (const s of series) {
      const v = Math.max(s.values[i] ?? 0, 0);
      if (v <= 0) continue;
      const y1 = y(acc + v);
      const h = y(acc) - y1;
      svg += `<rect x="${x.toFixed(2)}" y="${y1.toFixed(2)}" width="${bw.toFixed(2)}" height="${Math.max(h, 0).toFixed(2)}" fill="${s.color}" class="bar"/>`;
      acc += v;
    }
    if (i % every === 0 || i === n - 1) {
      svg += `<text x="${(x + bw / 2).toFixed(2)}" y="${H - 8}" text-anchor="middle" class="tick">${esc(lab)}</text>`;
    }
  });
  svg += `<line x1="${left}" x2="${W - right}" y1="${top + ih}" y2="${top + ih}" class="axis"/>`;
  return svg + '</svg>';
}

/** Legend markup for a chart. */
export function legend(series: Series[]): string {
  return series
    .map((s) => `<span class="legend-item"><span class="legend-swatch" style="background:${s.color}"></span>${esc(s.label)}</span>`)
    .join('');
}

/** Fills a <tbody> with rows of already formatted cells. */
export function fillTable(tbody: HTMLElement | null, rows: string[][]): void {
  if (!tbody) return;
  tbody.innerHTML = rows
    .map((cells) => `<tr>${cells.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join('')}</tr>`)
    .join('');
}
