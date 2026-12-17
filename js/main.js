(() => {
  'use strict';
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const li = arr => (arr || []).map(x => `<li>${esc(x)}</li>`).join('');

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Static sections ---------- */
  $('#eduList').innerHTML = D.education.map(e => `<li><b>${esc(e.school)}</b><span>${esc(e.award)}</span><span>${esc(e.period)} · ${esc(e.extra)}</span></li>`).join('');

  $('#skills-list').innerHTML = D.skills.map(s => `<div class="reveal"><dt>${esc(s.title)}</dt><dd>${s.items.map(i => `<span>${esc(i)}</span>`).join('')}</dd></div>`).join('');

  $('#xpList').innerHTML = D.experience.map(x => `<li class="reveal"><p class="xp__when">${esc(x.period)}<br>${esc(x.place)}</p><div class="${x.photo ? (x.photoWide ? 'xp__body xp__body--wide' : 'xp__body xp__body--photo') : 'xp__body'}"><div><h3>${esc(x.role)}</h3><p class="xp__org">${esc(x.org)}</p><ul>${li(x.points)}</ul></div>${x.photo ? `<figure class="xp__photo"><button data-photo="${x.photo.src}" data-caption="${esc(x.photo.caption)}" aria-label="Enlarge photo: ${esc(x.photo.caption)}"><img src="${x.photo.thumb}" alt="${esc(x.photo.caption)}" loading="lazy"></button><figcaption>${esc(x.photo.caption)}</figcaption></figure>` : ''}</div></li>`).join('');

  const thumbBtn = (g, cls) => `<button class="${cls}" data-photo="${g.src}" data-caption="${esc(g.caption)}" aria-label="Enlarge: ${esc(g.caption)}"><img src="${g.thumb}" alt="${esc(g.caption)}" loading="lazy" width="480" height="340"></button>`;
  $('#awards').innerHTML = D.achievements.map(a => `<article class="award reveal">${a.image ? thumbBtn(a.image, 'award__img') : ''}<h3>${esc(a.title)}</h3><p>${esc(a.org)}</p><p class="small">${esc(a.note)}</p>${a.project ? `<button class="textlink award__link" data-open="${a.project}">View the project <span>→</span></button>` : ''}</article>`).join('');
  $('#certs').innerHTML = D.certifications.map(c => `<li class="reveal ${c.image ? 'has-img' : ''}">${c.image ? thumbBtn(c.image, 'cert__img') : ''}<div><b>${esc(c.title)}</b><span>${esc(c.org || '')}</span></div><span class="cert__date">${esc(c.date || '')}</span></li>`).join('');

  /* ---------- Projects ---------- */
  const featured = D.projects.filter(p => p.documented === true);
  const others = D.projects.filter(p => p.documented !== true);

  $('#featured').innerHTML = featured.map((p, i) => `
    <article class="feature ${i % 2 ? 'feature--flip' : ''} reveal">
      <button class="feature__media ${p.listFit ? 'feature__media--' + p.listFit : ''}" data-open="${p.id}" aria-label="Open case study: ${esc(p.title)}">
        <img src="${p.listImage.src}" alt="${esc(p.listImage.caption)}" loading="lazy" width="1600" height="1200">
      </button>
      <div class="feature__text">
        <p class="feature__idx">${String(i + 1).padStart(2, '0')} — ${esc(p.year)}</p>
        <p class="feature__cat">${esc(p.category)}</p>
        <h3>${esc(p.title)}</h3>
        <p class="feature__sum">${esc(p.summary)}</p>
        ${p.highlight ? `<p class="feature__flag"><span>${esc(p.highlight.label)}</span>${esc(p.highlight.card)}</p>` : ''}
        ${p.stats ? `<div class="feature__stats">${p.stats.map(s => `<div><b>${esc(s.v)}</b><span>${esc(s.l)}</span></div>`).join('')}</div>` : ''}
        <p class="feature__tech"><b>Technologies:</b> ${p.tech.map(esc).join(', ')}</p>
        <div class="feature__links">
          <button class="btn btn--dark" data-open="${p.id}">View Project Details</button>
          ${p.poster ? `<button class="textlink" data-poster="${p.id}">View poster <span>→</span></button>` : ''}
        </div>
      </div>
    </article>`).join('');

  $('#otherList').innerHTML = others.map(p => {
    const desc = p.summary || '';
    const st = p.status || 'Write-up in progress';
    return `<li class="reveal"><div><h4>${esc(p.title)}</h4><p class="small">${esc(p.category)}</p></div><div class="other__mid">${desc ? `<p>${esc(desc)}</p>` : ''}${p.image ? `<button class="other__img" data-photo="${p.image.src}" data-caption="${esc(p.image.caption)}" aria-label="Enlarge: ${esc(p.image.caption)}"><img src="${p.image.thumb}" alt="${esc(p.image.caption)}" loading="lazy" width="560" height="318"></button>` : ''}${p.images ? `<div class="other__gallery">${p.images.map((g, i) => `<figure><button data-oset="${p.id}" data-idx="${i}" aria-label="Enlarge: ${esc(g.caption)}"><img src="${g.thumb}" alt="${esc(g.caption)}" loading="lazy"></button><figcaption>${esc(g.caption)}</figcaption></figure>`).join('')}</div>` : ''}</div><p class="st">${esc(st)}</p></li>`;
  }).join('');

  /* ---------- Case study view ---------- */
  const view = $('#caseView'), body = $('#caseBody');
  let lastFocus = null, current = null;
  const sec = (title, html) => html ? `<section class="cs__sec wrap"><h2>${title}</h2><div>${html}</div></section>` : '';
  const fig = (g, set, idx) => `<figure class="fig"><button data-lb="${set}" data-idx="${idx}" aria-label="Enlarge: ${esc(g.caption)}"><img src="${g.src}" alt="${esc(g.caption)}" loading="lazy"></button><figcaption>${esc(g.caption)}</figcaption></figure>`;

  const allImages = p => [p.lead, ...(p.chapters || []).flatMap(c => c.imgs), ...(p.poster ? [p.poster] : [])];

  const openCase = id => {
    const p = featured.find(x => x.id === id); if (!p) return;
    current = p;
    const imgs = allImages(p);
    let n = 1; // index into imgs (0 = lead)
    const meta = Object.entries(p.meta || {}).map(([k, v]) => `<div><dt>${esc({ supervisor: 'Supervisor', cosupervisor: 'Co-supervisor', faculty: 'Faculty', team: 'Team', course: 'Course' }[k] || k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    const chapters = (p.chapters || []).map(c => {
      const html = `<div class="cs__chap"><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p><div class="figs ${c.imgs.length === 1 ? 'figs--one' : ''} ${c.portrait ? 'figs--portrait' : ''}">${c.imgs.map(g => fig(g, 'case', n++)).join('')}</div></div>`;
      return html;
    }).join('');
    const posterIdx = imgs.length - 1;
    const i = featured.indexOf(p), next = featured[(i + 1) % featured.length];

    body.innerHTML = `
      <header class="cs__head wrap">
        <p class="kicker">${esc(p.category)} · ${esc(p.year)}</p>
        <h1 id="caseTitle">${esc(p.title)}</h1>
        <dl class="cs__meta">${meta}</dl>
      </header>
      <div class="wrap">
        <button class="cs__lead" data-lb="case" data-idx="0" aria-label="Enlarge: ${esc(p.lead.caption)}"><img src="${p.lead.src}" alt="${esc(p.lead.caption)}"></button>
        <p class="cs__cap">${esc(p.lead.caption)}</p>
      </div>
      ${p.highlight ? `<section class="wrap hl"><div class="hl__in"><div class="hl__text"><p class="hl__label">${esc(p.highlight.label)}</p><h2>${esc(p.highlight.title)}</h2><p>${esc(p.highlight.text)}</p><p class="hl__fig"><b>${esc(p.highlight.figure)}</b><span>${esc(p.highlight.figureLabel)}</span></p></div><button class="hl__img" data-photo="${p.highlight.image.src}" data-caption="${esc(p.highlight.image.caption)}" aria-label="Enlarge: research project announcement"><img src="${p.highlight.image.src}" alt="${esc(p.highlight.image.caption)}" loading="lazy"></button></div></section>` : ''}
      ${sec('Introduction', `${p.stats ? `<div class="cs__stats">${p.stats.map(s => `<div><b>${esc(s.v)}</b><span>${esc(s.l)}</span></div>`).join('')}</div>` : ''}<p>${esc(p.overview)}</p>`)}
      ${sec('Problem', `<ul>${li(p.problem)}</ul>`)}
      ${sec('Objectives &amp; technologies', `<ol>${li(p.objectives)}</ol><div class="cs__two" style="margin-top:2rem"><div><h3>Hardware</h3><ul>${li(p.components.hardware)}</ul></div><div><h3>Software</h3><ul>${li(p.components.software)}</ul></div></div>${p.components.note ? `<div class="cs__note"><b>${esc(p.components.note.title)}</b><p>${esc(p.components.note.text)}</p></div>` : ''}<h3 style="font-size:.95rem;margin:1.8rem 0 .6rem">Technologies</h3><ul class="cs__tech">${li(p.tech)}</ul>`)}
      ${sec('System architecture', `<p>${esc(p.architecture)}</p>`)}
      ${sec('Development', `<ol class="steps">${p.process.map(s => `<li><div><b>${esc(s.t)}</b>${esc(s.d)}</div></li>`).join('')}</ol>`)}
      ${sec('Diagrams &amp; results', chapters)}
      ${sec('My contributions', `<ul>${li(p.contributions)}</ul>`)}
      ${sec('Challenges &amp; solutions', `<dl class="cc">${p.challenges.map(c => `<div><dt><small>Challenge</small>${esc(c.c)}</dt><dd><small>Solution</small>${esc(c.s)}</dd></div>`).join('')}</dl>`)}
      ${sec('Outcomes', `<ul>${li(p.results)}</ul>`)}
      ${sec('Limitations', `<ul>${li(p.limitations)}</ul>`)}
      ${p.poster ? sec('Poster', `<div class="poster"><button data-lb="case" data-idx="${posterIdx}" aria-label="Enlarge poster"><img src="${p.poster.thumb}" alt="${esc(p.poster.caption)}" loading="lazy"></button><div><p>${esc(p.poster.caption)}.</p><p class="small" style="margin-top:.6rem">${esc(p.poster.note || '')}</p><button class="textlink" style="margin-top:1.2rem" data-lb="case" data-idx="${posterIdx}">Open full poster <span>→</span></button></div></div>`) : ''}
      <div class="wrap cs__next">
        <button class="textlink" data-close>← Back to all projects</button>
        ${next && next !== p ? `<button class="textlink" data-open="${next.id}">Next project: ${esc(next.short)} <span>→</span></button>` : ''}
      </div>`;
    body.dataset.set = JSON.stringify(imgs.map(g => ({ src: g.src, caption: g.caption })));
    $('#caseCrumb').textContent = p.short;
    if (view.hidden) lastFocus = document.activeElement;
    view.hidden = false; document.body.classList.add('locked');
    view.scrollTop = 0; body.focus({ preventScroll: true });
    if (location.hash !== '#project-' + id) history.pushState({ p: id }, '', '#project-' + id);
  };
  const closeCase = (fromPop) => {
    if (view.hidden) return;
    view.hidden = true; document.body.classList.remove('locked'); current = null;
    if (!fromPop) history.pushState(null, '', '#projects');
    const t = $('#projects'); t && t.scrollIntoView({ behavior: 'instant', block: 'start' });
    lastFocus && lastFocus.focus({ preventScroll: true });
  };
  window.addEventListener('popstate', () => {
    const m = location.hash.match(/^#project-(.+)$/);
    if (m) openCase(m[1]); else closeCase(true);
  });

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let set = [], idx = 0, lbReturn = null;
  const show = () => { const g = set[idx]; lbImg.src = g.src; lbImg.alt = g.caption; lbCap.textContent = set.length > 1 ? `${g.caption} — ${idx + 1} of ${set.length}` : g.caption; $('#lbPrev').hidden = $('#lbNext').hidden = set.length < 2; };
  const openLb = (s, i) => { set = s; idx = i; show(); lbReturn = document.activeElement; lb.hidden = false; document.body.classList.add('locked'); $('#lbClose').focus(); };
  const closeLb = () => { lb.hidden = true; if (view.hidden) document.body.classList.remove('locked'); lbReturn && lbReturn.focus({ preventScroll: true }); };
  const step = d => { idx = (idx + d + set.length) % set.length; show(); };
  $('#lbClose').onclick = closeLb; $('#lbPrev').onclick = () => step(-1); $('#lbNext').onclick = () => step(1);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  let tx = 0;
  lb.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50 && set.length > 1) step(dx < 0 ? 1 : -1); });

  /* ---------- Global clicks ---------- */
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { openCase(o.dataset.open); return; }
    if (e.target.closest('[data-close]')) { closeCase(); return; }
    const os = e.target.closest('[data-oset]');
    if (os) { const p = D.projects.find(x => x.id === os.dataset.oset); openLb(p.images.map(g => ({ src: g.src, caption: g.caption })), +os.dataset.idx); return; }
    const ph = e.target.closest('[data-photo]');
    if (ph) { openLb([{ src: ph.dataset.photo, caption: ph.dataset.caption }], 0); return; }
    const ps = e.target.closest('[data-poster]');
    if (ps) { const p = D.projects.find(x => x.id === ps.dataset.poster); openLb([p.poster], 0); return; }
    const l = e.target.closest('[data-lb]');
    if (l) openLb(JSON.parse(body.dataset.set), +l.dataset.idx);
  });

  document.addEventListener('keydown', e => {
    if (!lb.hidden) {
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    } else if (!view.hidden && e.key === 'Escape') closeCase();
    if (e.key === 'Tab') {
      const box = !lb.hidden ? lb : (!view.hidden ? view : null); if (!box) return;
      const f = $$('button:not([hidden]),a[href],input,textarea,[tabindex]:not([tabindex="-1"])', box).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Theme ---------- */
  const root = document.documentElement, modeBtn = $('#modeBtn'), modeLabel = $('#modeLabel'), themeMeta = $('meta[name="theme-color"]');
  const applyMode = mode => {
    root.dataset.mode = mode;
    const next = mode === 'dark' ? 'light' : 'dark';
    modeLabel.textContent = next === 'light' ? 'Light' : 'Dark';
    modeBtn.setAttribute('aria-label', `Switch to ${next} theme`);
    themeMeta.setAttribute('content', mode === 'dark' ? '#0D1623' : '#F7F8FA');
  };
  applyMode(root.dataset.mode === 'light' ? 'light' : 'dark');
  modeBtn.addEventListener('click', () => {
    const mode = root.dataset.mode === 'dark' ? 'light' : 'dark';
    applyMode(mode);
    try { localStorage.setItem('mz-theme', mode); } catch (e) {}
  });

  /* ---------- Navigation ---------- */
  const nav = $('#nav'), toggle = $('#navToggle'), menu = $('#navMenu');
  const setMenu = open => { menu.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); toggle.textContent = open ? 'Close' : 'Menu'; };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', e => { if (menu.classList.contains('open') && !e.target.closest('#nav')) setMenu(false); });

  const toTop = $('#toTop');
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  const onScroll = () => { nav.classList.toggle('is-scrolled', scrollY > 8); toTop.classList.toggle('show', scrollY > 700); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const links = $$('a[href^="#"]', menu);
  const spy = new IntersectionObserver(ents => ents.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean).forEach(s => spy.observe(s));

  /* ---------- Fade-in ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(ents => ents.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .1 }) : null;
  $$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  /* ---------- Deep link ---------- */
  const m = location.hash.match(/^#project-(.+)$/);
  if (m) openCase(m[1]);

  /* ---------- Contact form (FormSubmit, standard POST) ----------
     The form posts to formsubmit.co, which emails the message to
     m.zulfitri03@gmail.com and then returns the visitor here with ?sent=1.
     The very first message triggers a one-time "Activate Form" email
     from FormSubmit; click it once to start receiving messages. */
  const form = $('#contactForm'), btn = $('#formBtn'), status = $('#formStatus');
  const setStatus = (msg, cls) => { status.textContent = msg; status.className = 'form__status ' + (cls || ''); };

  const params = new URLSearchParams(location.search);
  if (params.get('sent') === '1') {
    setStatus('Thank you. Your message has been sent, and I will reply by email.', 'ok');
    history.replaceState(null, '', location.pathname + '#contact');
    setTimeout(() => { const c = $('#contact'); c && c.scrollIntoView({ block: 'start' }); }, 50);
  }

  form.addEventListener('submit', e => {
    const fields = ['name', 'email', 'subject', 'message'].map(n => form.elements[n]);
    let ok = true;
    fields.forEach(f => {
      const bad = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.classList.toggle('invalid', bad); f.setAttribute('aria-invalid', bad); if (bad) ok = false;
    });
    if (!ok) {
      e.preventDefault();
      setStatus('Please complete every field with a valid email address.', 'err');
      fields.find(f => f.classList.contains('invalid')).focus();
      return;
    }
    if (form.elements._honey.value) { e.preventDefault(); return; } // bot
    form.elements._next.value = location.origin + location.pathname + '?sent=1';
    form.elements._replyto.value = form.elements.email.value.trim();
    form.elements._subject.value = 'Portfolio message: ' + form.elements.subject.value.trim();
    btn.disabled = true; btn.textContent = 'Sending…';
    setStatus('');
    // let the browser submit the form normally
  });
  // re-enable the button if the visitor comes back with the Back button
  addEventListener('pageshow', () => { btn.disabled = false; btn.textContent = 'Send message'; });
})();
