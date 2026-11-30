// A tiny terminal: press "/" or Cmd/Ctrl+K. Everything it prints comes from the resume data.
const data = JSON.parse(document.getElementById('site-data')!.textContent || '{}');
const { profile, experience = [], projects = [], moreRepos = [], publication, education, skills = [] } = data;

const dlg = document.getElementById('term') as HTMLDialogElement;
const body = document.getElementById('term-body')!;
const input = document.getElementById('term-input') as HTMLInputElement;
const esc = (s: string) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const history: string[] = [];
let hIdx = 0;

function print(html: string, cls = '') {
  const p = document.createElement('div');
  p.className = `tl ${cls}`;
  p.innerHTML = html;
  body.appendChild(p);
  body.scrollTop = body.scrollHeight;
}

const link = (href: string, text: string) => `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(text)}</a>`;

const commands: Record<string, { help: string; run: (args: string[]) => void }> = {
  help: {
    help: 'list commands',
    run: () => print(Object.entries(commands).map(([k, v]) => `<span class="k">${k.padEnd(12)}</span>${esc(v.help)}`).join('<br>')),
  },
  whoami: {
    help: 'who is Jia Xin',
    run: () => print(`<strong>${esc(profile.name)}</strong> · ${esc(profile.role)}<br>${esc(profile.intro)}<br><span class="ok">${esc(profile.availability)}</span>`),
  },
  ls: {
    help: 'ls [projects|experience|skills]',
    run: (a) => {
      const what = a[0] || '';
      if (what.startsWith('proj')) {
        print([...projects.map((p: any) => `${link(p.url, p.name + '/')}  ${esc(p.lang)}`),
          ...moreRepos.map((r: any) => link(r.url, r.name + '/')),
          `${link(publication.url, 'myculture.pdf')}  arXiv:2508.05429`].join('<br>'));
      } else if (what.startsWith('exp')) {
        commands.experience.run([]);
      } else if (what.startsWith('skill')) {
        commands.skills.run([]);
      } else {
        print('<span class="k">projects/  experience/  skills/  resume.pdf  cat.txt</span>');
      }
    },
  },
  experience: {
    help: 'work history',
    run: () => print(experience.map((j: any) => `<span class="k">${esc(j.period.padEnd(22))}</span>${esc(j.company)} · ${esc(j.role)}`).join('<br>')),
  },
  skills: {
    help: 'tech stack',
    run: () => print(skills.map((s: any) => `<span class="k">${esc(s.group)}:</span> ${esc(s.items.join(', '))}`).join('<br>')),
  },
  cat: {
    help: 'cat resume | cat cat.txt',
    run: (a) => {
      if ((a[0] || '').startsWith('resume')) {
        print(`${esc(profile.name)} · ${esc(education.school)} · ${esc(education.gpa)}<br>Full resume: ${link(profile.resume, 'JiaXinLow_Resume.pdf')}`);
      } else {
        print('<pre class="ascii"> /\\_/\\\n( o.o )  meow. try "cache stats"\n > ^ <</pre>');
      }
    },
  },
  cache: {
    help: 'cache stats',
    run: () => {
      const k = (window as any).__cachey?.stats();
      const a = (window as any).__ask?.stats();
      if (!k) return print('cache not ready');
      const total = k.hits + k.misses;
      print(`<span class="k">kitchen</span> ${k.policy} cap=${k.capacity} hits=${k.hits} misses=${k.misses} evictions=${k.evictions} hit_rate=${total ? Math.round((k.hits / total) * 100) + '%' : 'n/a'}<br>` +
        `<span class="k">slots</span>   ${k.slots.length ? esc(k.slots.join(' | ')) : '(empty)'}<br>` +
        `<span class="k">kv</span>      ${a ? `${a.storedTokens}/${a.capacity} tokens cached` : 'n/a'}`);
    },
  },
  order: {
    help: 'order <skill>  e.g. order eBPF',
    run: (a) => {
      const q = a.join(' ').toLowerCase();
      const all = skills.flatMap((s: any) => s.items) as string[];
      const hit = all.find((s) => s.toLowerCase() === q) || all.find((s) => s.toLowerCase().includes(q));
      if (!q || !hit) return print(`unknown dish. try one of: ${esc(all.slice(0, 6).join(', '))}…`, 'err');
      (window as any).__cachey?.order(hit);
      commands.cache.run([]);
    },
  },
  ask: {
    help: 'ask <question>',
    run: (a) => {
      if (!a.length) return print('usage: ask tell me about binance', 'err');
      (window as any).__ask?.run(a.join(' '));
      print('sent to Ask Cachey ↓');
      close();
      document.getElementById('ask')?.scrollIntoView({ behavior: 'smooth' });
    },
  },
  contact: {
    help: 'how to reach Jia Xin',
    run: () => print(`email    ${link('mailto:' + profile.email, profile.email)}<br>github   ${link(profile.github, profile.github)}<br>linkedin ${link(profile.linkedin, 'linkedin')}`),
  },
  meow: { help: '🐾', run: () => { window.dispatchEvent(new CustomEvent('cachey:meow')); print('=^..^= meow!'); } },
  theme: { help: 'toggle light/dark', run: () => { document.getElementById('theme')?.click(); print('theme toggled'); } },
  sudo: { help: 'try it', run: () => print('permission denied: only the cat has root. try "contact" instead 😼', 'err') },
  clear: { help: 'clear screen', run: () => { body.innerHTML = ''; } },
  exit: { help: 'close terminal', run: () => close() },
};

function exec(line: string) {
  const [cmd, ...args] = line.trim().split(/\s+/);
  print(`<span class="ps1">cachey@jiaxin:~$</span> ${esc(line)}`, 'echo');
  if (!cmd) return;
  const c = commands[cmd.toLowerCase()];
  if (c) c.run(args);
  else print(`command not found: ${esc(cmd)}. type "help"`, 'err');
}

function open() {
  if (dlg.open) return;
  if (!body.childElementCount) {
    print('<pre class="ascii"> /\\_/\\   cachey shell v1.0\n( ^.^ )  type "help" to start\n > ^ <</pre>');
  }
  dlg.showModal();
  input.focus();
}
function close() { if (dlg.open) dlg.close(); }

document.getElementById('term-open')?.addEventListener('click', open);
document.getElementById('term-close')?.addEventListener('click', close);
dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });

document.getElementById('term-form')!.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = input.value;
  if (v.trim()) { history.push(v); hIdx = history.length; }
  input.value = '';
  exec(v);
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp' && hIdx > 0) { hIdx--; input.value = history[hIdx]; e.preventDefault(); }
  else if (e.key === 'ArrowDown') { hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ''; e.preventDefault(); }
  else if (e.key === 'Tab') {
    e.preventDefault();
    const m = Object.keys(commands).filter((k) => k.startsWith(input.value.trim()));
    if (m.length === 1) input.value = m[0] + ' ';
    else if (m.length > 1) print(esc(m.join('  ')));
  }
});

window.addEventListener('keydown', (e) => {
  const typing = (e.target as HTMLElement)?.closest?.('input, textarea, [contenteditable]');
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.open ? close() : open(); }
  else if (e.key === '/' && !typing && !dlg.open) { e.preventDefault(); open(); }
});
