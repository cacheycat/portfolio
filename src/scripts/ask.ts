// "Ask Cachey": a simulated inference server. No model runs: answers come from the
// resume, and the prefix cache is a token trie rendered as a compressed radix tree.
type Prompt = { q: string; keys: string[]; a: string };
type Node = { kids: Map<string, Node>; hot?: boolean; end?: boolean };

const data = JSON.parse(document.getElementById('site-data')!.textContent || '{}');
const prompts: Prompt[] = data.prompts || [];
const fallback: string = data.fallbackAnswer || '';

const $ = (id: string) => document.getElementById(id)!;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const SYSTEM = '[system: you are cachey, a cat that only knows jia xin\'s resume]';
const KV_CAPACITY = 160; // tokens, illustrative
const tok = (s: string) => s.toLowerCase().match(/[\w']+|[^\s\w]/g) || [];

const root: Node = { kids: new Map() };
let stored = 0;
let busy = false;

function clearHot(n: Node) { n.hot = false; n.kids.forEach(clearHot); }

// Walk the trie for the longest cached prefix, then insert the rest.
function prefill(tokens: string[]) {
  clearHot(root);
  let n = root, matched = 0, i = 0;
  for (; i < tokens.length; i++) {
    const next = n.kids.get(tokens[i]);
    if (!next) break;
    next.hot = true; n = next; matched++;
  }
  for (; i < tokens.length; i++) {
    const fresh: Node = { kids: new Map() };
    n.kids.set(tokens[i], fresh); n = fresh; stored += tokens[i] === SYSTEM ? 24 : 1;
  }
  n.end = true;
  return matched;
}

function renderTree() {
  // Compress single-child chains (radix tree) and render as nested lists.
  const label = (k: string) => (k === SYSTEM ? 'system prompt' : k);
  const walk = (n: Node): string => {
    if (!n.kids.size) return '';
    let out = '<ul>';
    n.kids.forEach((child, key) => {
      const parts = [label(key)]; let c = child; let hot = !!child.hot;
      // Merge single-child chains, but split where a prompt ends or the cached (hot) part ends.
      while (key !== SYSTEM && c.kids.size === 1 && !c.end) {
        const [[k, next]] = [...c.kids.entries()];
        if (!!next.hot !== hot) break;
        parts.push(label(k)); c = next;
      }
      const text = parts.join(' ').replace(/ ([?.,!'])/g, '$1');
      out += `<li><span class="edge${hot ? ' hot' : ''}">${esc(text)}</span>${walk(c)}</li>`;
    });
    return out + '</ul>';
  };
  $('radix-tree').innerHTML = root.kids.size ? walk(root) : '<span class="out-hint">empty</span>';
  const pct = Math.min(100, Math.round((stored / KV_CAPACITY) * 100));
  ($('m-kv') as HTMLElement).style.width = `${pct}%`;
  $('m-kv-label').textContent = `${pct}%`;
}

function answerFor(q: string) {
  const exact = prompts.find((p) => p.q.toLowerCase() === q.trim().toLowerCase());
  if (exact) return exact.a;
  const lq = q.toLowerCase();
  const byKey = prompts.find((p) => p.keys.some((k) => lq.includes(k)));
  return byKey ? byKey.a : fallback;
}

async function run(q: string) {
  q = q.trim();
  if (!q || busy) return;
  busy = true;
  document.querySelectorAll<HTMLButtonElement>('#ask-chips button, #ask-form button').forEach((b) => (b.disabled = true));

  // The system prompt is one shared block; the user prompt is split into tokens.
  const tokens = [SYSTEM, ...tok(q)];
  const promptTokens = 24 + tokens.length - 1;
  const matchedRaw = prefill(tokens);
  const matched = matchedRaw ? 24 + matchedRaw - 1 : 0;
  const uncached = promptTokens - matched;
  const ttft = Math.round(14 + uncached * 6 + Math.random() * 4);
  renderTree();

  $('m-prefix').textContent = `${matched}/${promptTokens} tok`;
  $('m-ttft').textContent = '…';
  $('m-tps').textContent = '…';
  const out = $('ask-out');
  out.innerHTML = `<span class="out-q">&gt; ${esc(q)}</span><span class="out-pre">prefill ${uncached} tok${matched ? ` · ${matched} from cache` : ' · cold'}</span><span class="out-a"></span><span class="caret"></span>`;
  const a = out.querySelector('.out-a')!;

  await new Promise((r) => setTimeout(r, reduce ? 0 : ttft));
  $('m-ttft').textContent = `${ttft} ms`;
  const fullHit = uncached === 0;
  window.dispatchEvent(new CustomEvent('cachey:react', {
    detail: { hit: matched > 0, say: fullHit ? 'Prefix cache HIT! Zero prefill 😸' : matched > 0 ? 'Partial prefix hit, nice 😺' : undefined },
  }));

  const words = answerFor(q).split(/(\s+)/);
  const tps = 48 + Math.round(Math.random() * 22);
  const start = performance.now();
  let n = 0;
  for (const w of words) {
    a.textContent += w;
    if (!w.trim()) continue;
    n++;
    if (!reduce) await new Promise((r) => setTimeout(r, 1000 / tps));
    if (n % 4 === 0) $('m-tps').textContent = String(Math.round(n / ((performance.now() - start) / 1000 || 1)));
  }
  $('m-tps').textContent = reduce ? String(tps) : String(Math.round(n / ((performance.now() - start) / 1000) || tps));
  out.querySelector('.caret')?.remove();
  busy = false;
  document.querySelectorAll<HTMLButtonElement>('#ask-chips button, #ask-form button').forEach((b) => (b.disabled = false));
}

$('ask-chips').innerHTML = prompts
  .map((p, i) => `<button type="button" class="chip" data-i="${i}">${esc(p.q)}</button>`).join('');
$('ask-chips').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-i]');
  if (b) run(prompts[Number(b.dataset.i)].q);
});
$('ask-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('ask-input') as HTMLInputElement;
  run(input.value);
  input.value = '';
});

(window as any).__ask = { run, stats: () => ({ storedTokens: stored, capacity: KV_CAPACITY }) };
