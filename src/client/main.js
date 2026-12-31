const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
// Menu mobile
const burger = $('.burger'), nav = $('#nav');
const menu = (o) => { burger.setAttribute('aria-expanded', o); document.body.classList.toggle('menu-open', o); };
burger?.addEventListener('click', () => menu(burger.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { menu(false); burger.focus(); } });
matchMedia('(min-width: 1000px)').addEventListener('change', () => menu(false));
// Sommaire replié sur mobile
if (matchMedia('(max-width: 999px)').matches) $('.toc')?.removeAttribute('open');
// Bandeau coréen
$$('.ticker-b').forEach((b) => b.addEventListener('click', () => { const p = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', p); b.parentElement.classList.toggle('paused', p); }));
// Vidéos : YouTube n'est contacté qu'au clic
$$('.yt').forEach((y) => {
  y.querySelector('button').addEventListener('click', () => {
    const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${y.dataset.yt}?autoplay=1&rel=0`; f.title = y.querySelector('.yt-title').textContent;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; y.replaceChildren(f); f.focus();
  });
});
// Formulaires (fonctionnent aussi sans JavaScript)
const MSG = { fr: ['Envoi en cours…', 'L’envoi a échoué. Réessayez dans un instant ou écrivez-nous à contact@kpopexclusive.com.'], en: ['Sending…', 'Sending failed. Try again in a moment or write to contact@kpopexclusive.com.'] }[document.documentElement.lang] || [];
$$('.js-form').forEach((f) => f.addEventListener('submit', async (e) => {
  e.preventDefault(); const s = $('.f-status', f), b = $('button[type=submit]', f); b.disabled = true; s.textContent = MSG[0]; s.className = 'f-status';
  try { const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } }); if (!r.ok) throw 0; f.reset(); s.textContent = f.dataset.ok; s.classList.add('ok'); }
  catch { s.textContent = MSG[1]; s.classList.add('ko'); }
  b.disabled = false;
}));
// Partage
$$('.js-copy').forEach((b) => b.addEventListener('click', async () => { const s = $('span', b), old = s.textContent; try { await navigator.clipboard.writeText(b.dataset.url); s.textContent = b.dataset.done; setTimeout(() => (s.textContent = old), 2200); } catch { prompt(old, b.dataset.url); } }));
if (navigator.share) $$('.js-share').forEach((b) => { b.hidden = false; b.addEventListener('click', () => navigator.share({ title: b.dataset.title, url: b.dataset.url }).catch(() => {})); });
// Recherche
const sd = $('.sd');
if (sd) {
  const inp = $('input', sd), ul = $('ul', sd), st = $('.sd-s', sd), norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ').toLowerCase(); let data;
  $('.js-search').addEventListener('click', async () => { sd.showModal(); inp.focus(); if (!data) try { data = (await (await fetch(sd.dataset.src)).json()).map((a) => ({ ...a, nt: norm(a.t + ' ' + a.c), nx: norm(a.d + ' ' + a.x) })); run(); } catch { st.textContent = sd.dataset.err; } });
  sd.addEventListener('click', (e) => { if (e.target === sd) sd.close(); });
  const run = () => {
    const q = norm(inp.value.trim()).split(/\s+/).filter(Boolean); ul.replaceChildren(); if (q.join('').length < 2) { st.textContent = sd.dataset.hint; return; } if (!data) return;
    const r = data.map((a) => [q.every((w) => (a.nt + ' ' + a.nx).includes(w)) ? q.reduce((n, w) => n + (a.nt.includes(w) ? 5 : 1), 0) : 0, a]).filter((x) => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 8);
    st.textContent = r.length ? `${r.length} ${sd.dataset.res}` : sd.dataset.none;
    for (const [, a] of r) { const li = document.createElement('li'), l = document.createElement('a'), i = new Image(72, 54), s = document.createElement('span'); l.href = a.u; i.src = a.i; i.alt = ''; s.textContent = a.t; l.append(i, s); li.append(l); ul.append(li); }
  };
  inp.addEventListener('input', run);
  inp.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); sd.close(); } });
}
// Météo Séoul / Paris
const wx = $('.js-wx');
if (wx) new IntersectionObserver(([e], o) => {
  if (!e.isIntersecting) return; o.disconnect(); const codes = JSON.parse(wx.dataset.codes), lang = document.documentElement.lang;
  const label = (c) => codes[c] ?? codes[c <= 48 ? 45 : c <= 57 ? 51 : c <= 67 ? 61 : c <= 77 ? 71 : c === 85 || c === 86 ? 71 : c <= 82 ? 80 : 95];
  $$('.wx-c', wx).forEach(async (c) => {
    const d = c.dataset; $('time', c).textContent = new Date().toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit', timeZone: d.tz });
    try { const j = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${d.lat}&longitude=${d.lon}&current=temperature_2m,weather_code&timezone=${encodeURIComponent(d.tz)}`)).json(); $('b', c).textContent = `${Math.round(j.current.temperature_2m)}°`; $('.wx-d', c).textContent = label(j.current.weather_code); }
    catch { $('.wx-d', c).textContent = wx.dataset.err; }
  });
}, { rootMargin: '200px' }).observe(wx);
