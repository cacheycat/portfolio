// Kitchen cache: menu orders go through a 4-slot LRU/LFU cache.
type Usage = { usedAt: string; detail: string } | null;
type Slot = { key: string; freq: number; last: number };
type Policy = 'LRU' | 'LFU';

const data = JSON.parse(document.getElementById('site-data')!.textContent || '{}');
const usage: Record<string, Usage> = data.skillUsage || {};

const CAP = 4;
let policy: Policy = 'LRU';
let slots: Slot[] = [];
let tick = 0;
let hits = 0, misses = 0, evictions = 0;
const log: { text: string; hit: boolean }[] = [];

const $ = (id: string) => document.getElementById(id)!;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

function lookup(key: string) {
  tick++;
  const found = slots.find((s) => s.key === key);
  if (found) {
    found.freq++; found.last = tick; hits++;
    return { hit: true, evicted: null as string | null, ms: 0.1 + Math.random() * 0.2 };
  }
  misses++;
  let evicted: string | null = null;
  if (slots.length >= CAP) {
    const victim = [...slots].sort((a, b) =>
      policy === 'LRU' ? a.last - b.last : a.freq - b.freq || a.last - b.last)[0];
    slots = slots.filter((s) => s !== victim);
    evicted = victim.key; evictions++;
  }
  slots.push({ key, freq: 1, last: tick });
  return { hit: false, evicted, ms: 8 + Math.random() * 9 };
}

function renderSlots(active?: string) {
  const html: string[] = [];
  const order = [...slots].sort((a, b) => b.last - a.last);
  for (let i = 0; i < CAP; i++) {
    const s = order[i];
    if (!s) { html.push('<li class="slot empty"><span>empty</span></li>'); continue; }
    html.push(`<li class="slot${s.key === active ? ' fresh' : ''}"><span class="slot-key">${esc(s.key)}</span><span class="slot-meta">freq ${s.freq} · age ${tick - s.last}</span></li>`);
  }
  $('slots').innerHTML = html.join('');
}

function renderStats() {
  $('k-hits').textContent = String(hits);
  $('k-miss').textContent = String(misses);
  $('k-evict').textContent = String(evictions);
  const total = hits + misses;
  $('k-rate').textContent = total ? `${Math.round((hits / total) * 100)}%` : '–';
  $('klog').innerHTML = log.slice(-5).reverse()
    .map((l) => `<li class="${l.hit ? 'h' : 'm'}">${esc(l.text)}</li>`).join('');
}

function say(text: string, mood: 'hit' | 'miss') {
  const mini = $('mini-cat');
  mini.classList.remove('hit', 'miss'); void mini.getBoundingClientRect(); mini.classList.add(mood);
  $('mini-say').textContent = text;
}

function order(skill: string) {
  const r = lookup(skill);
  const u = usage[skill];
  const ms = r.ms < 1 ? r.ms.toFixed(1) : String(Math.round(r.ms));
  log.push({ text: `${r.hit ? 'HIT ' : 'MISS'} ${skill} · ${ms}ms${r.evicted ? ` · evicted ${r.evicted}` : ''}`, hit: r.hit });

  $('slip').innerHTML = `
    <div class="slip-top"><span>Order #${String(tick).padStart(3, '0')}</span><span class="badge ${r.hit ? 'hit' : 'miss'}">cache ${r.hit ? 'HIT' : 'MISS'} · ${ms}ms</span></div>
    <p class="slip-dish">${esc(skill)}</p>
    ${u ? `<p class="slip-where">Used at <strong>${esc(u.usedAt)}</strong></p><p class="slip-detail">${esc(u.detail)}</p>`
        : '<p class="slip-detail">On the skills list of my resume.</p>'}
    ${r.evicted ? `<p class="slip-evict">Evicted <strong>${esc(r.evicted)}</strong> (${policy})</p>` : ''}`;

  renderSlots(skill);
  renderStats();
  document.querySelectorAll<HTMLButtonElement>('.dish').forEach((d) => {
    d.classList.toggle('warm', slots.some((s) => s.key === d.dataset.skill));
  });

  const line = r.hit ? 'HIT! Served warm, purr 😸' : r.evicted ? `MISS! Cooking… had to evict ${r.evicted} 🙀` : 'MISS! Cooking from scratch 🙀';
  say(line, r.hit ? 'hit' : 'miss');
  window.dispatchEvent(new CustomEvent('cachey:react', { detail: { hit: r.hit } }));
}

document.querySelectorAll<HTMLButtonElement>('.dish').forEach((d) =>
  d.addEventListener('click', () => order(d.dataset.skill!)));

document.querySelectorAll<HTMLButtonElement>('[data-policy]').forEach((b) =>
  b.addEventListener('click', () => {
    policy = b.dataset.policy as Policy;
    document.querySelectorAll<HTMLButtonElement>('[data-policy]').forEach((x) =>
      x.setAttribute('aria-pressed', String(x === b)));
    $('mini-say').textContent = policy === 'LRU'
      ? 'LRU: the dish untouched longest goes first.'
      : 'LFU: the least-ordered dish goes first.';
  }));

$('k-reset').addEventListener('click', () => {
  slots = []; tick = 0; hits = misses = evictions = 0; log.length = 0;
  $('slip').innerHTML = '<p class="slip-empty">Your order slip will appear here.</p>';
  document.querySelectorAll('.dish').forEach((d) => d.classList.remove('warm'));
  $('mini-say').textContent = 'Kitchen cleaned. Cold start!';
  renderSlots(); renderStats();
});

(window as any).__cachey = {
  stats: () => ({ policy, capacity: CAP, hits, misses, evictions, slots: slots.map((s) => s.key) }),
  order,
};

renderSlots();
renderStats();
