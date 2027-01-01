{
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const isVideo = s => /\.(mp4|webm)$/i.test(s || '');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const styleOf = id => STYLES.find(s => s.id === id);
  const label = f => f.alt || f.name;

  const place = p => (ALL_ORDER.indexOf(p.id) + 1) || Infinity, everyProject = [...PROJECTS].sort((a, b) => place(a) < place(b) ? -1 : place(a) > place(b) ? 1 : 0);
  const pic = (f, big) => isVideo(f.src) ? `<video src="${esc(big ? f.src : f.loop || f.src)}" aria-label="${esc(label(f))}" ${f.poster ? `poster="${esc(f.poster)}"` : ''} playsinline ${big ? 'controls autoplay' : `muted loop preload="${f.poster ? 'none' : 'metadata'}"`}></video>`
    : f.src ? `<img src="${esc(f.src)}" alt="${esc(label(f))}" ${big ? '' : 'loading="lazy"'}>`
    : `<svg viewBox="${f.crop}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(label(f))}"><use href="#art-${f.art}"/></svg>${f.hook ? `<span class="hook">${esc(f.hook)}</span>` : ''}`;

  /* what the client has picked so far */
  const pick = { styles: [], way: '', stop: '', filter: 'All' };
  const chip = (group, id, text, on) => `<button type="button" class="chip" data-${group}="${esc(id)}" aria-pressed="${on}">${esc(text)}</button>`;

  const cover = s => s.cover ? `<img src="${esc(s.cover)}" alt="" style="object-position:${esc(s.focus || 'center')}">` : pic(s);
  $('trio').innerHTML = OPENING.map(o => { const p = PROJECTS.find(p => p.id === o.project), s = p ? { name: p.name, ...p.frames[0] } : styleOf(o.style);
    return `<button class="reel film" ${p ? `data-project="${p.id}"` : `data-play="${s.id}"`} aria-label="Play: ${esc(s.name)}">${cover(s)}</button>`; }).join('');
  $('stylegrid').innerHTML = STYLES.map(s => `<article><button class="reel film" data-play="${s.id}" aria-label="Play: ${esc(s.name)}">${cover(s)}</button>
    <h3>${esc(s.name)}</h3><p>${esc(s.line)}</p><p class="fine">${esc(s.length)}<br>Good for: ${esc(s.best)}</p><button class="add" data-style="${s.id}"></button></article>`).join('');
  $('waygrid').innerHTML = WAYS.map(w => `<article><h3>${esc(w.name)}</h3><p>${esc(w.text)}</p><button class="add" data-way="${w.id}"></button></article>`).join('');
  $('route').innerHTML = SITE.stops.map(s => `<li><b>${esc(s.place)}</b><span>${esc(s.note)}</span><button class="add" data-stop="${esc(s.place)}"></button></li>`).join('');
  $('face').innerHTML = [pic({ src: SITE.portrait, art: 'talk', crop: '50 260 800 800', alt: SITE.portrait ? 'Amanda Marsh' : 'Illustration of a woman smiling by a window' }),
    SITE.couple && pic({ src: SITE.couple, alt: 'Amanda and her boyfriend at a sunset dinner' }), SITE.showDog && SITE.dog && pic({ src: SITE.dog, alt: 'Amanda’s dog on the beach' })].filter(Boolean).map(x => `<div>${x}</div>`).join('');
  if (!SITE.showDog) { $('dog').remove(); $('dogtick').hidden = true; }

  const message = () => {
    const name = $('f-name').value.trim(), biz = $('f-biz').value.trim(), more = $('f-more').value.trim(), way = WAYS.find(w => w.id === pick.way);
    return ['Hi Amanda,', '',
      (name || biz) ? `I’m ${[name, biz].filter(Boolean).join(name && biz ? ' from ' : '')}.` : '',
      pick.styles.length ? `I like these styles: ${pick.styles.map(id => styleOf(id).name).join(', ')}.` : 'I saw your portfolio and would like to talk about content.',
      way ? `How we’d like to work: ${way.name}.` : '', pick.stop ? `We’re in or near ${pick.stop}.` : '',
      $('f-couple').checked ? 'We’d like couples content.' : '', $('f-dog').checked ? 'We’re dog-friendly.' : '', more && '\n' + more].filter((l, i) => l || i === 1).join('\n');
  };
  const draw = () => {
    const has = id => pick.styles.includes(id);
    document.querySelectorAll('.add').forEach(b => {
      const d = b.dataset, on = d.style ? has(d.style) : d.way ? pick.way === d.way : pick.stop === d.stop;
      b.setAttribute('aria-pressed', on);
      b.textContent = d.style ? (on ? 'Added to your message' : 'I like this style') : d.way ? (on ? 'Chosen' : 'Choose this') : on ? 'Chosen' : 'I’m here';
    });
    $('fstyles').innerHTML = STYLES.map(s => chip('style', s.id, s.name, has(s.id))).join('');
    $('fways').innerHTML = WAYS.map(w => chip('way', w.id, w.name, pick.way === w.id)).join('');
    $('fstops').innerHTML = [...SITE.stops.map(s => s.place), 'Somewhere else'].map(p => chip('stop', p, p, pick.stop === p)).join('');
    $('filter').innerHTML = ['All', ...new Set(PROJECTS.map(p => p.type))].map(t => chip('filter', t, t, pick.filter === t)).join('');
    $('projectgrid').innerHTML = (pick.filter === 'All' ? everyProject : PROJECTS.filter(p => p.type === pick.filter)).map(p => `<a href="#${p.id}"><div class="reel film">${cover(p.frames[0])}</div><h3>${esc(p.name)}</h3><p>${esc(p.type)} in ${esc(p.place)}. ${esc(p.line)}.</p><span class="txt">See the project</span></a>`).join('');
    write(); tray(); watch();
  };
  const write = () => {
    const m = message(); $('message').textContent = m; $('status').textContent = '';
    const wa = SITE.whatsapp.replace(/\D/g, '');
    $('send').innerHTML = [SITE.email && `<a class="btn" href="mailto:${esc(SITE.email)}?subject=${encodeURIComponent('Content for ' + ($('f-biz').value.trim() || 'our place'))}&body=${encodeURIComponent(m)}">Send by email</a>`,
      wa && `<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent(m)}">Send on WhatsApp</a>`, `<button type="button" class="btn line" id="copy">Copy message</button>`, (SITE.email || wa) && `<p class="fine">Or reach me directly: ${[SITE.email, SITE.whatsapp && 'WhatsApp ' + SITE.whatsapp].filter(Boolean).map(esc).join(', ')}</p>`].filter(Boolean).join('');
  };
  let nearForm = false;
  const tray = () => {
    const n = pick.styles.length; $('tray').hidden = !n || nearForm;
    $('traytext').textContent = n === 1 ? styleOf(pick.styles[0]).name + ' added' : n + ' styles added';
  };
  const nearBrief = new IntersectionObserver(e => { nearForm = e[0].isIntersecting; tray(); }); nearBrief.observe($('brief'));

  /* viewer */
  const v = $('viewer'); let list = [], at = 0;
  const show = n => {
    at = (n + list.length) % list.length; const f = list[at], p = f.project, s = p ? styleOf(p.styles[0]) : f;
    $('stage').className = 'v-' + (f.shape || 'reel'); $('stage').innerHTML = `<div>${pic(f, true)}</div>`;
    $('cap').innerHTML = `<p><b>${esc((p || s).name)}</b><br>${esc(p ? p.line + (p.voice ? '. Turn your sound on.' : '.') : s.line + (s.voice ? ' Turn your sound on.' : ''))}</p><button class="btn" data-style="${s.id}">${pick.styles.includes(s.id) ? 'Added to your message' : p ? 'Add “' + esc(s.name) + '” to my message' : 'I like this style'}</button>`;
  };
  const open = (l, n) => { list = l; show(n); v.showModal(); };
  $('prev').onclick = () => show(at - 1); $('next').onclick = () => show(at + 1); $('close').onclick = () => v.close();
  v.addEventListener('close', () => { $('stage').innerHTML = ''; });
  v.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
  let x0 = 0;
  v.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  v.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); });

  const keep = (sel) => { const el = document.querySelector(sel); if (el) el.focus({ preventScroll: true }); };
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset, inForm = b.classList.contains('chip');
    if (d.play) return open(STYLES, STYLES.findIndex(s => s.id === d.play));
    if (d.frame || d.project) { const all = everyProject.flatMap(p => p.frames.map(f => ({ ...f, project: p }))); return open(all, all.findIndex(f => f.project.id === (d.project || location.hash.slice(1))) + +(d.frame || 0)); }
    if (d.style) pick.styles = pick.styles.includes(d.style) ? pick.styles.filter(x => x !== d.style) : [...pick.styles, d.style];
    else if (d.way) pick.way = pick.way === d.way ? '' : d.way;
    else if (d.stop) pick.stop = pick.stop === d.stop ? '' : d.stop;
    else if (d.filter) pick.filter = d.filter;
    else if (b.id === 'copy') return navigator.clipboard.writeText(message()).then(() => { $('status').textContent = 'Copied. Paste it into an email or a DM.'; }, () => { $('status').textContent = 'Copying is blocked here. Select the message above instead.'; });
    else return;
    draw(); save();
    if (v.open) { show(at); $('cap').querySelector('button')?.focus(); }
    else if (inForm) { const k = Object.keys(d)[0]; keep(`.chip[data-${k}="${CSS.escape(d[k])}"]`); }
  });
  $('form').addEventListener('input', () => { write(); save(); });
  $('form').addEventListener('submit', e => e.preventDefault());

  /* project pages */
  const project = p => {
    const next = everyProject[(everyProject.indexOf(p) + 1) % everyProject.length];
    const [main, ...more] = p.frames, shot = (f, n) => `<button class="${f.shape}${isVideo(f.src) ? ' film' : ''}" data-frame="${n}" aria-label="${isVideo(f.src) ? 'Play' : 'Open'}: ${esc(f.alt)}">${cover(f)}</button>`;
    $('project').innerHTML = `<div class="one band">${shot(main, 0)}<div><a class="txt" href="#projects">All projects</a><h1>${esc(p.name)}</h1><p class="lead">${esc(p.text)}</p><p class="fine">${esc(p.type)} in ${esc(p.place)}${p.voice ? '. Has a voiceover, so turn your sound on.' : ''}</p>
      <h2>Want something like this?</h2><div class="minis">${p.styles.map(id => `<div><h3>${esc(styleOf(id).name)}</h3><p>${esc(styleOf(id).line)}</p><button class="add" data-style="${id}"></button></div>`).join('')}</div>
      <p class="acts"><a class="btn" href="#brief">Work with me</a><a class="txt" href="#${next.id}">Next project: ${esc(next.name)}</a></p></div></div>
      ${more.length ? `<div class="more">${more.map((f, n) => shot(f, n + 1)).join('')}</div>` : ''}`;
  };
  const route = first => {
    const id = location.hash.slice(1), p = PROJECTS.find(p => p.id === id);
    if (v.open) v.close();
    if (id === 'brief' && first !== true) return;
    $('home').hidden = !!p; $('project').hidden = !p; document.title = p ? p.name + ', Amanda Marsh' : 'Amanda Marsh UGC';
    if (p) { project(p); draw(); scrollTo({ top: 0, behavior: 'instant' }); }
    else if (id && $(id)) $(id).scrollIntoView();
  };

  /* muted clips play only while on screen */
  const play = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && !calm ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .4 });
  const watch = () => { play.disconnect(); document.querySelectorAll('main video').forEach(m => play.observe(m)); };

  const socials = [SITE.instagram && `<a target="_blank" rel="noopener" href="https://instagram.com/${encodeURIComponent(SITE.instagram)}">Instagram</a>`, SITE.tiktok && `<a target="_blank" rel="noopener" href="https://www.tiktok.com/@${encodeURIComponent(SITE.tiktok)}">TikTok</a>`].filter(Boolean);
  $('social').innerHTML = socials.join('');
  $('stand').textContent = [[...STYLES, ...PROJECTS.flatMap(p => p.frames)].some(f => !f.src) && 'Preview: the drawings are holding the place of videos still to come.', !SITE.email && !SITE.whatsapp && 'Send buttons appear once an email or WhatsApp number is added.'].filter(Boolean).join(' ');

  const fields = ['f-name', 'f-biz', 'f-more'], hot = window.claude?.hot;
  const save = () => hot?.snapshot?.(() => ({ pick, v: fields.map(i => $(i).value), dog: $('f-dog').checked, couple: $('f-couple').checked }));
  const start = d => { if (d?.pick) { Object.assign(pick, d.pick); fields.forEach((i, n) => { $(i).value = d.v?.[n] || ''; }); $('f-dog').checked = !!d.dog; $('f-couple').checked = !!d.couple; } draw(); route(true); addEventListener('hashchange', route); };
  hot?.ready ? hot.ready(start) : start(hot?.data);
}
