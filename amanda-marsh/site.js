{
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const isVideo = s => /\.(mp4|webm)$/i.test(s || '');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // One frame: her photo, her video, or the stand-in drawing.
  const pic = (f, big) => isVideo(f.src) ? `<video src="${esc(f.src)}" aria-label="${esc(f.alt)}" ${f.poster ? `poster="${esc(f.poster)}"` : ''} playsinline ${big ? 'controls autoplay' : 'muted loop preload="metadata"'}></video>`
    : f.src ? `<img src="${esc(f.src)}" alt="${esc(f.alt)}" ${big ? '' : 'loading="lazy"'}>`
    : `<svg viewBox="${f.crop}" preserveAspectRatio="xMid${f.art === 'hero' ? 'YMax' : 'YMid'} slice" role="img" aria-label="${esc(f.alt)}"><use href="#art-${f.art}"/></svg>`;
  const tag = w => esc(w.kind) + ' in ' + esc(w.place);
  const arrow = '<svg class="arrow" viewBox="0 0 34 14" aria-hidden="true"><path d="M1 7h31M26 1l6 6-6 6"/></svg>';

  /* home */
  $('heroart').innerHTML = pic({ src: SITE.hero, art: 'hero', crop: '0 0 1600 900', alt: 'Riding a scooter past rice fields with a dog on board' });
  $('cards').innerHTML = WORK.map(w => `<a class="card ${w.size}" href="#${w.id}"><div class="shot${w.kind === 'Video' ? ' film' : ''}">${pic(w.frames[0])}</div><h3>${esc(w.title)} ${arrow}</h3><p>${esc(w.line)}</p></a>`).join('');
  $('route').innerHTML = SITE.stops.map(s => `<li>${s.go ? `<a href="#${s.go}"><b>${esc(s.place)}</b><span>${esc(s.note)} ${arrow}</span></a>` : `<div><b>${esc(s.place)}</b><span>${esc(s.note)}</span></div>`}</li>`).join('');
  $('abouttext').innerHTML = SITE.about.map(t => `<p>${esc(t)}</p>`).join('');
  $('aboutpic').href = '#dog';
  $('aboutpic').innerHTML = pic({ src: SITE.portrait, art: 'dog', crop: '250 180 720 720', alt: SITE.portrait ? 'Amanda' : 'A dog watching the sunset' });
  $('aboutlink').innerHTML = `<a class="more" href="#dog">Meet my travel companion ${arrow}</a>`;
  $('footlinks').innerHTML = WORK.map(w => `<a href="#${w.id}">${esc(w.title)}</a>`).join('');
  const c = SITE.contact, links = [
    c.email && `<a class="btn" href="mailto:${esc(c.email)}">${esc(c.email)}</a>`,
    c.instagram && `<a class="btn" href="https://instagram.com/${encodeURIComponent(c.instagram)}">Instagram</a>`,
    c.tiktok && `<a class="btn" href="https://tiktok.com/@${encodeURIComponent(c.tiktok)}">TikTok</a>`].filter(Boolean);
  $('contact').innerHTML = links.join(' ');
  const waiting = WORK.some(w => w.frames.some(f => !f.src));
  $('note').textContent = [waiting && 'Preview: drawings are holding the place of real photos and videos.', !links.length && 'Email and social links will sit here.'].filter(Boolean).join(' ');

  /* one collection, always ending in the next one */
  let frames = [], at = 0;
  const story = w => {
    const i = WORK.indexOf(w), next = WORK[(i + 1) % WORK.length], after = WORK[(i + 2) % WORK.length];
    frames = w.frames;
    $('story').innerHTML = `<div class="band top"><a class="back" href="#work">All work</a><h1>${esc(w.title)}</h1><p class="meta">${tag(w)}</p><p class="intro">${esc(w.text)}</p></div>
      <div class="frames">${w.frames.map((f, n) => `<button class="${f.shape}${f.shape === 'reel' ? ' film' : ''}" data-n="${n}" aria-label="Open: ${esc(f.alt)}">${pic(f)}<span>${esc(f.alt)}</span></button>`).join('')}</div>
      <a class="nextup" href="#${next.id}"><div class="shot">${pic(next.frames[0])}</div><div><p>Next stop</p><h2>${esc(next.title)} ${arrow}</h2><p>${esc(next.line)}</p></div></a>
      <p class="or">Or skip ahead to <a href="#${after.id}">${esc(after.title)}</a></p>`;
  };

  /* viewer: the last picture leads on to the next collection */
  const v = $('viewer');
  const show = n => {
    at = n; const w = WORK.find(w => w.frames === frames), next = WORK[(WORK.indexOf(w) + 1) % WORK.length], end = n >= frames.length;
    $('stage').className = end ? 'end' : frames[n].shape;
    $('stage').innerHTML = end ? `<a href="#${next.id}">${pic(next.frames[0])}<span>Next stop: ${esc(next.title)} ${arrow}</span></a>` : pic(frames[n], true);
    $('cap').textContent = end ? 'That was the last one here.' : `${frames[n].alt} (${n + 1} of ${frames.length})`;
    $('prev').disabled = n === 0; $('next').disabled = end;
  };
  $('story').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { show(+b.dataset.n); v.showModal(); } });
  $('prev').onclick = () => show(at - 1);
  $('next').onclick = () => show(at + 1);
  $('close').onclick = () => v.close();
  v.addEventListener('close', () => { $('stage').innerHTML = ''; });
  v.addEventListener('click', e => { if (e.target === v || e.target.closest('.end a')) v.close(); });
  v.addEventListener('keydown', e => { if (e.key === 'ArrowRight' && at < frames.length) show(at + 1); if (e.key === 'ArrowLeft' && at > 0) show(at - 1); });
  let x0 = null;
  v.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  v.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (d < -50 && at < frames.length) show(at + 1); if (d > 50 && at > 0) show(at - 1); });

  /* muted clips play only while on screen */
  const play = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && !calm ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .4 });
  const watch = () => { play.disconnect(); document.querySelectorAll('main video').forEach(m => play.observe(m)); };

  /* pages */
  const route = first => {
    const id = location.hash.slice(1), w = WORK.find(w => w.id === id);
    if (id === 'main') return;
    if (v.open) v.close();
    if (id === 'hello') { if (!first) return; }
    $('homeview').hidden = !!w; $('story').hidden = !w;
    document.title = w ? w.title + ', Amanda Marsh' : 'Amanda Marsh';
    if (w) { story(w); scrollTo({ top: 0, behavior: 'instant' }); if (first !== true) $('main').focus({ preventScroll: true }); }
    else if (id && $(id)) $(id).scrollIntoView();
    watch();
  };
  addEventListener('hashchange', route); route(true);
}
