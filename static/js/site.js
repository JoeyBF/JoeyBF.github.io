// joeybf.phd page script. The page itself is static HTML built by Zola (templates/index.html);
// this adds the theme toggle, the sidebar scroll-spy, figure zoom, the background, the shell and the GitHub feed.
'use strict';
const html = document.documentElement;
const fr = html.lang === 'fr';
const S = { raf: 0, matrixUntil: null, termOpen: false, termStarted: false };
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
};
const CHART = '#chart=0&x=205.00&y=100.00&zoom=0.029';

// ---- theme: hacker is the default; web 1.0 is opt-in and remembered per visitor ----
function applyTheme(theme) {
  html.dataset.theme = theme;
  const file = theme === 'web1' ? '/charts/adams-e2-n400.html' : '/charts/adams-e2-n400-dark.html';
  const frame = document.getElementById('chart-frame');
  if (frame && frame.getAttribute('src') !== file + CHART) frame.setAttribute('src', file + CHART);
  document.querySelectorAll('a.chart-page').forEach(a => { a.href = file + CHART; });
  if (theme === 'web1') closeTerm();
}
function toggleTheme() {
  const next = html.dataset.theme === 'web1' ? 'hacker' : 'web1';
  store.set('joeybf-theme', next);
  applyTheme(next);
}

// ---- language: the switch is a plain link to the other page; remember the choice and keep the section ----
function setupLang() {
  const a = document.getElementById('lang-switch');
  if (!a) return;
  const base = a.getAttribute('href');
  const remember = () => { store.set('joeybf-lang', fr ? 'en' : 'fr'); a.href = base + location.hash; };
  a.addEventListener('click', remember);
  a.addEventListener('auxclick', remember);
  a.addEventListener('pointerdown', () => { a.href = base + location.hash; });
}

// ---- sidebar scroll-spy ----
function setupSpy() {
  const links = [...document.querySelectorAll('[data-sidebar] a[data-spy]')];
  const mark = (id) => links.forEach(a => {
    const on = a.dataset.spy === id;
    a.classList.toggle('active', on);
    a.querySelector('.mk').textContent = on ? '▸ ' : '  ';
  });
  const spy = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) mark(en.target.id);
  }, { rootMargin: '-15% 0px -70% 0px' });
  document.querySelectorAll('section[id]').forEach(s => spy.observe(s));
}

// ---- keys: konami for the glyph rain, ` for the shell ----
function setupKeys() {
  const seq = ['arrowup','arrowup','arrowdown','arrowdown','arrowleft','arrowright','arrowleft','arrowright','b','a'];
  let pos = 0;
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (k === seq[pos]) { pos++; if (pos === seq.length) { pos = 0; matrixBurst(); } }
    else pos = (k === seq[0]) ? 1 : 0;
    if (html.dataset.theme === 'web1') return;
    const typing = e.target && /input|textarea/i.test(e.target.tagName);
    if (e.key === '`' && !typing && !S.termOpen) { e.preventDefault(); openTerm(); }
    else if (e.key === 'Escape' && S.termOpen) closeTerm();
  });
}
function matrixBurst() {
  S.matrixUntil = performance.now() + 7000;
  if (S.termOpen) pushLines([{ text: 'wake up, neo…', color: '#4ade80' }]);
}

// ---- GitHub: a fixed list of repos, in this order; only the live details (stars, description) come from the API ----
function fetchGitHub() {
  const langColors = { Rust: '#dea584', Python: '#3572A5', JavaScript: '#f1e05a', TypeScript: '#3178c6', C: '#555555', 'C++': '#f34b7d', Nix: '#7e7eff', Shell: '#89e051', HTML: '#e34c26', Typst: '#239dad' };
  document.querySelectorAll('.repo-card[data-repo]').forEach(card => {
    fetch('https://api.github.com/repos/' + card.dataset.repo).then(r => r.ok ? r.json() : null).catch(() => null).then(r => {
      if (!r) return;
      const f = (k) => card.querySelector('[data-f="' + k + '"]');
      f('stars').textContent = String(r.stargazers_count);
      f('desc').textContent = r.description || '(no description — the code speaks for itself)';
      f('lang').textContent = r.language || 'misc';
      f('dot').style.background = langColors[r.language] || '#7a857a';
      card.href = r.html_url;
    });
  });
  const box = document.getElementById('gh-events');
  if (!box) return;
  const row = (when, text) => {
    const d = document.createElement('div');
    d.className = 'gh-event'; d.style.cssText = 'display: flex; gap: 12px';
    const w = document.createElement('span');
    w.style.cssText = 'color: var(--dim); text-align: right; min-width: ' + (fr ? '48px' : '32px');
    w.textContent = when;
    const t = document.createElement('span');
    t.textContent = text;
    d.append(w, t);
    return d;
  };
  fetch('https://api.github.com/users/JoeyBF/events/public?per_page=30')
    .then(r => { if (!r.ok) throw new Error('nope'); return r.json(); })
    .then(evs => {
      const out = [];
      for (const e of evs) {
        const t = evText(e);
        if (t) out.push(row(ago(e.created_at), t));
        if (out.length >= 6) break;
      }
      box.replaceChildren(...(out.length ? out : [row('', fr ? 'calme ces temps-ci (publiquement, du moins)' : 'quiet lately (publicly, anyway)')]));
    })
    .catch(() => {
      box.replaceChildren(row('', fr ? 'api.github.com a dit non (limite de requêtes, sans doute)' : 'api.github.com said no (rate limit, probably)'));
      const note = document.getElementById('gh-note');
      if (note) note.textContent = fr ? 'API GitHub indisponible pour le moment —' : 'GitHub API unavailable right now —';
    });
}
function evText(e) {
  const repo = (e.repo && e.repo.name || '').split('/').pop();
  const p = e.payload || {};
  if (fr) {
    const pr = { opened: 'ouverte', closed: 'fermée', reopened: 'rouverte' }, issue = { opened: 'ouvert', closed: 'fermé', reopened: 'rouvert' };
    switch (e.type) {
      case 'PushEvent': { const n = (p.commits || []).length || 1; return `${n} commit${n > 1 ? 's' : ''} poussé${n > 1 ? 's' : ''} vers ${repo}`; }
      case 'PullRequestEvent': return `pull request ${pr[p.action] || p.action} dans ${repo}`;
      case 'IssuesEvent': return `ticket ${issue[p.action] || p.action} dans ${repo}`;
      case 'IssueCommentEvent': return `commentaire sur un ticket dans ${repo}`;
      case 'PullRequestReviewEvent': return `revue d’une pull request dans ${repo}`;
      case 'CreateEvent': return p.ref_type === 'repository' ? `création de ${repo}` : `création de ${p.ref_type === 'branch' ? 'la branche' : p.ref_type === 'tag' ? 'l’étiquette' : p.ref_type} ${p.ref} dans ${repo}`;
      case 'ReleaseEvent': return `publication de ${p.release && p.release.tag_name} de ${repo}`;
      case 'WatchEvent': return `${repo} ajouté aux favoris`;
      case 'ForkEvent': return `fork de ${repo}`;
      default: return null;
    }
  }
  switch (e.type) {
    case 'PushEvent': { const n = (p.commits || []).length || 1; return `pushed ${n} commit${n > 1 ? 's' : ''} to ${repo}`; }
    case 'PullRequestEvent': return `${p.action} a pull request in ${repo}`;
    case 'IssuesEvent': return `${p.action} an issue in ${repo}`;
    case 'IssueCommentEvent': return `commented on an issue in ${repo}`;
    case 'PullRequestReviewEvent': return `reviewed a pull request in ${repo}`;
    case 'CreateEvent': return p.ref_type === 'repository' ? `created ${repo}` : `created ${p.ref_type} ${p.ref} in ${repo}`;
    case 'ReleaseEvent': return `released ${p.release && p.release.tag_name} of ${repo}`;
    case 'WatchEvent': return `starred ${repo}`;
    case 'ForkEvent': return `forked ${repo}`;
    default: return null;
  }
}
function ago(iso) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 3600) return Math.max(1, Math.floor(s / 60)) + (fr ? ' min' : 'm');
  if (s < 86400) return Math.floor(s / 3600) + (fr ? ' h' : 'h');
  if (s < 86400 * 30) return Math.floor(s / 86400) + (fr ? ' j' : 'd');
  return Math.floor(s / 86400 / 30) + (fr ? ' mois' : 'mo');
}

// ---- terminal (stays in English, like a real shell) ----
const term = () => document.getElementById('term');
function openTerm() {
  if (html.dataset.theme === 'web1') return;
  if (!S.termStarted) { S.termStarted = true; pushLines([{ text: 'joeybf.phd sh v0.2 — type `help`', color: '#7a857a' }]); }
  S.termOpen = true;
  term().style.display = 'block';
  document.getElementById('term-input').focus();
}
function closeTerm() {
  S.termOpen = false;
  const t = term(); if (t) t.style.display = 'none';
}
function pushLines(lines) {
  const box = document.getElementById('term-lines');
  for (const l of lines) {
    const d = document.createElement('div');
    d.style.cssText = 'white-space: pre-wrap; overflow-wrap: anywhere; color: ' + (l.color || '#c4ccc4');
    d.textContent = l.text;
    box.appendChild(d);
  }
  while (box.childElementCount > 200) box.firstElementChild.remove();
  const body = document.getElementById('term-body');
  body.scrollTop = body.scrollHeight;
}
function runCmd(raw) {
  const out = [{ text: '$ ' + raw, color: '#7a857a' }];
  const say = (text, color) => out.push({ text, color: color || '#c4ccc4' });
  const [cmd, ...args] = raw.trim().split(/\s+/);
  const arg = args.join(' ');
  switch ((cmd || '').toLowerCase()) {
    case '': break;
    case 'help':
      say('commands: ls, cat <file>, whoami, version, pwd, echo, fortune, theme, clear, exit');
      say('(sudo works. sort of.)', '#7a857a'); break;
    case 'ls': say('about.txt   interests.txt   stem400.log   resume.pdf   projects/   research/'); break;
    case 'cat':
      if (arg === 'about.txt') say('Mathematician turned systems programmer. Rust, CUDA, spectral sequences.');
      else if (arg === 'stem400.log') { say('2026-11-05        done: 81,002 bidegrees, 253,204 generators, 173,007 past t = 350. max rank 49 at (376, 24)', '#4ade80'); say('talk: https://youtu.be/5b8YDziWjAo', '#7a857a'); }
      else if (arg === 'interests.txt') say('crosswords, chess (1500 rapid), cooking, cinema');
      else if (arg === 'resume.pdf') { say('binary file — opening in a sane viewer…'); window.open(fr ? '/uploads/CV_joeybf.pdf' : '/uploads/Resume_joeybf.pdf', '_blank'); }
      else if (!arg) say('cat: which file? try `ls`', '#f87171');
      else say(`cat: ${arg}: No such file or directory`, '#f87171');
      break;
    case 'whoami': say('joey — he/him, PhD, F₂ enthusiast'); break;
    case 'version': case '--version':
      say('joeybf.phd 2.0.0 (2026-11-10)');
      say('BREAKING: Ext now goes to stem 400. Consumers of stem 256 should migrate.', '#7a857a');
      break;
    case 'pwd': say('/home/joey'); break;
    case 'echo': say(arg || ''); break;
    case 'fortune': {
      const f = [
        'There are two hard problems in CS: cache invalidation, naming things, and off-by-one errors.',
        'The spectral sequence converges. Eventually. Probably.',
        'Every proof is trivial once you know it. Step one: know it.',
        'AVX-512: because 256 bits of disappointment wasn’t enough.',
        'Q: What’s purple and commutes? A: An abelian grape.',
      ];
      say(f[Math.floor(Math.random() * f.length)]); break;
    }
    case 'sudo':
      if (/^hire\b/.test(arg)) { say('Permission granted.', '#4ade80'); say('Complete installation via joey@joeybf.phd'); }
      else say('joey is not in the sudoers file. This incident will be reported.', '#f87171');
      break;
    case 'theme': say('switching to the information superhighway…'); setTimeout(toggleTheme, 500); break;
    case 'vim': case 'nvim': say('you may never leave. (try `:q` here, it works)'); break;
    case 'emacs': say('a great operating system, lacking only a decent text editor.'); break;
    case 'rm': say('nice try. filesystem is read-only (it’s a website).', '#f87171'); break;
    case 'make': say('make: *** No rule to make target ‘friends’. Stop.', '#f87171'); break;
    case ':q': case ':q!': case 'exit': case 'quit': case 'q':
      pushLines(out); closeTerm(); return;
    case ':wq': say('write quit? this isn’t vim. fine, saved nothing, quitting.'); setTimeout(closeTerm, 600); break;
    case 'clear': document.getElementById('term-lines').replaceChildren(); return;
    default: say(`sh: command not found: ${cmd} (try \`help\`)`, '#f87171');
  }
  pushLines(out);
}
function setupTerm() {
  const input = document.getElementById('term-input');
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const v = input.value; input.value = ''; runCmd(v); } });
  document.getElementById('term-body').addEventListener('click', () => input.focus());
  document.getElementById('term-close').addEventListener('click', closeTerm);
  document.getElementById('shell-prompt').addEventListener('click', openTerm);
}

// ---- figure zoom (unchanged from the React version) ----
function setupLightbox() {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ms = () => (!reduced) ? 280 : 0;
  let open = null; // { link, thumb, overlay, big }
  // where the picture actually sits inside its letterboxed (object-fit: contain) thumbnail
  const shown = (img) => {
    const r = img.getBoundingClientRect(), cs = getComputedStyle(img);
    const bx = parseFloat(cs.borderLeftWidth) + parseFloat(cs.paddingLeft), by = parseFloat(cs.borderTopWidth) + parseFloat(cs.paddingTop);
    const w = img.clientWidth, h = img.clientHeight, ratio = img.naturalWidth / img.naturalHeight || w / h;
    const fw = Math.min(w, h * ratio), fh = fw / ratio;
    return { left: r.left + bx + (w - fw) / 2, top: r.top + by + (h - fh) / 2, width: fw, height: fh };
  };
  // thumbnails are small WebPs; the full figures (1677px+ wide) are bigger than any sensible view, so fit to the viewport
  const target = (img) => {
    const ratio = img.naturalWidth / img.naturalHeight, pad = Math.min(32, window.innerWidth * 0.04);
    const maxW = window.innerWidth - 2 * pad, maxH = window.innerHeight - 2 * pad;
    const w = Math.min(maxW, maxH * ratio), h = w / ratio;
    return { left: (window.innerWidth - w) / 2, top: (window.innerHeight - h) / 2, width: w, height: h };
  };
  const flip = (from, to) => `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
  const close = () => {
    if (!open) return;
    const { link, thumb, overlay, big } = open; open = null;
    const d = ms(), end = shown(thumb), now = big.getBoundingClientRect();
    const done = () => { overlay.remove(); thumb.style.visibility = ''; link.focus({ preventScroll: true }); };
    if (!d) return done();
    big.style.transform = flip(end, { left: now.left, top: now.top, width: now.width, height: now.height });
    overlay.style.backgroundColor = 'rgba(0,0,0,0)';
    setTimeout(done, d);
  };
  const show = (link) => {
    const thumb = link.querySelector('img');
    if (!thumb || !thumb.naturalWidth) return false;
    const d = ms(), start = shown(thumb), end = target(thumb), cs = getComputedStyle(thumb);
    const web1 = document.documentElement.dataset.theme === 'web1';
    const overlay = document.createElement('div');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', thumb.alt || 'figure');
    overlay.tabIndex = -1;
    overlay.style.cssText = `position: fixed; inset: 0; z-index: 2147483000; cursor: zoom-out; outline: none; background-color: rgba(0,0,0,0); transition: background-color ${d}ms ease`;
    const big = document.createElement('img');
    // start from the already-loaded thumbnail, then swap in the full-resolution figure once it arrives
    big.src = thumb.currentSrc || thumb.src;
    big.alt = thumb.alt;
    const full = new Image();
    full.onload = () => { if (open && open.big === big) big.src = full.src; };
    full.src = link.href;
    big.style.cssText = `position: fixed; left: ${end.left}px; top: ${end.top}px; width: ${end.width}px; height: ${end.height}px; max-width: none; margin: 0; box-sizing: border-box; object-fit: contain;` +
      ` background: ${cs.backgroundColor}; filter: ${cs.filter}; border: ${cs.borderTopWidth} solid ${web1 ? '#999' : 'var(--rule, #2a332b)'}; border-radius: ${cs.borderTopLeftRadius};` +
      ` transform-origin: 0 0; transform: ${flip(start, end)}; transition: transform ${d}ms cubic-bezier(.2,.7,.2,1); box-shadow: 0 10px 40px rgba(0,0,0,.45)`;
    overlay.appendChild(big);
    // attach outside <body> so the runtime's re-renders can't drop it
    document.documentElement.appendChild(overlay);
    thumb.style.visibility = 'hidden';
    open = { link, thumb, overlay, big };
    overlay.addEventListener('click', close);
    overlay.focus({ preventScroll: true });
    // force a style flush so the start transform is committed, then change it in the same task:
    // the transition runs from the flushed value (no reliance on rAF, which can stall in throttled frames)
    big.getBoundingClientRect(); getComputedStyle(overlay).backgroundColor;
    big.style.transform = 'none';
    overlay.style.backgroundColor = web1 ? 'rgba(128,128,128,0.6)' : 'rgba(5,7,6,0.82)';
    return true;
  };
  const onClick = (e) => {
    const link = e.target.closest && e.target.closest('a.fig');
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (show(link)) e.preventDefault();
  };
  // warm the cache for the full figure when a pointer or focus lands on a thumbnail
  const warmed = new Set();
  const onWarm = (e) => {
    const link = e.target.closest && e.target.closest('a.fig');
    if (link && !warmed.has(link.href)) { warmed.add(link.href); new Image().src = link.href; }
  };
  const onKey = (e) => { if (open && e.key === 'Escape') { e.stopPropagation(); close(); } };
  const onAway = () => close();
  document.addEventListener('click', onClick);
  document.addEventListener('pointerover', onWarm, { passive: true });
  document.addEventListener('focusin', onWarm);
  window.addEventListener('keydown', onKey, true);
  window.addEventListener('scroll', onAway, { passive: true });
  window.addEventListener('resize', onAway);
  const lbCleanup = () => {
    close();
    document.removeEventListener('click', onClick);
    document.removeEventListener('pointerover', onWarm);
    document.removeEventListener('focusin', onWarm);
    window.removeEventListener('keydown', onKey, true);
    window.removeEventListener('scroll', onAway);
    window.removeEventListener('resize', onAway);
  };
}

// ---- background: starfield over a wavy grid (unchanged from the React version) ----
function startBg() {
  const canvas = document.getElementById('bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const resize = () => {
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
  };
  resize();
  window.addEventListener('resize', resize);
  const cleanup = () => window.removeEventListener('resize', resize);
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stars = [];
  let seed = 42;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 90; i++) stars.push({ x: rnd(), y: rnd() * 0.55, r: 0.4 + rnd() * 1.1, p: rnd() * Math.PI * 2 });
  const glyphs = '01\u2202\u03a3\u03a0\u03bb\u03bc\u03bd\u03b7\u03c3\u03ba\u03c4\u03b6\u221e\u222b\u03c0\u03c8\u03c9\u0393\u0394\u039e\u03a9';
  let mcols = null;
  let t = 0;
  const draw = () => {
    S.raf = requestAnimationFrame(draw);
    if (document.documentElement.dataset.theme === 'web1') return;
    const W = canvas.width, H = canvas.height;
    const motion = !reduced;
    if (motion) t += 0.008;
    ctx.clearRect(0, 0, W, H);
    const horizon = H * 0.34, cx = W / 2, f = H * 1.1;
    for (const s of stars) {
      const tw = 0.25 + 0.3 * (0.5 + 0.5 * Math.sin(t * 2 + s.p));
      ctx.fillStyle = `rgba(160,220,180,${tw})`;
      ctx.beginPath();
      ctx.arc(s.x * W, s.y * horizon + H * 0.02, s.r * dpr, 0, Math.PI * 2);
      ctx.fill();
    }
    const rows = 30, cols = 52;
    const spacing = Math.max(W, H) / 26;
    for (let zi = rows; zi >= 1; zi--) {
      const z = zi * spacing * 0.9;
      const scale = f / (f + z);
      const depth = 1 - zi / rows;
      const alpha = 0.05 + depth * 0.22;
      ctx.strokeStyle = `rgba(74,222,128,${alpha})`;
      ctx.lineWidth = dpr * (0.5 + depth * 0.7);
      ctx.beginPath();
      const pts = [];
      for (let xi = 0; xi <= cols; xi++) {
        const xw = (xi - cols / 2) * spacing * 1.6;
        const wave = Math.sin(xi * 0.32 + t * 1.4) * Math.cos(zi * 0.28 - t) * spacing * 0.55
                   + Math.sin(xi * 0.11 - t * 0.6) * spacing * 0.3;
        const sx = cx + xw * scale;
        const sy = horizon + (H * 0.62 + wave) * scale;
        pts.push([sx, sy]);
        if (xi === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      if (zi < rows * 0.6) {
        ctx.fillStyle = `rgba(134,239,172,${0.1 + depth * 0.35})`;
        for (let xi = 0; xi <= cols; xi += 3) {
          const [sx, sy] = pts[xi];
          ctx.fillRect(sx - dpr, sy - dpr, dpr * 2, dpr * 2);
        }
      }
    }
    const fade = ctx.createLinearGradient(0, 0, 0, H);
    fade.addColorStop(0, 'rgba(11,13,12,0.55)');
    fade.addColorStop(0.45, 'rgba(11,13,12,0.72)');
    fade.addColorStop(1, 'rgba(11,13,12,0.35)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, W, H);
    // konami: math-glyph rain
    if (S.matrixUntil) {
      const left = S.matrixUntil - performance.now();
      if (left <= 0) { S.matrixUntil = null; mcols = null; }
      else {
        const size = 16 * dpr, n = Math.ceil(W / size);
        if (!mcols || mcols.length !== n) mcols = Array.from({ length: n }, () => ({ y: -Math.random() * H, v: (3 + Math.random() * 5) * dpr }));
        const globalA = Math.min(1, left / 1200);
        ctx.font = `${14 * dpr}px monospace`;
        for (let i = 0; i < n; i++) {
          const c = mcols[i];
          c.y += c.v;
          if (c.y > H + 20 * size) c.y = -Math.random() * H * 0.5;
          for (let k = 0; k < 14; k++) {
            const y = c.y - k * size;
            if (y < -size || y > H + size) continue;
            const a = (k === 0 ? 0.95 : (1 - k / 14) * 0.5) * globalA;
            ctx.fillStyle = k === 0 ? `rgba(220,255,230,${a})` : `rgba(74,222,128,${a})`;
            ctx.fillText(glyphs[(i * 7 + Math.floor((c.y - y) / size) + Math.floor(c.y / size)) % glyphs.length], i * size, y);
          }
        }
      }
    }
  };
  draw();
}

// ---- boot ----
applyTheme(html.dataset.theme === 'web1' ? 'web1' : 'hacker');
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
setupLang();
setupSpy();
setupKeys();
setupTerm();
setupLightbox();
startBg();
fetchGitHub();
