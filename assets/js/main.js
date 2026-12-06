(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const head = document.querySelector('.head');
  const onScroll = () => head && head.classList.toggle('on', scrollY > 30);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });

  const items = document.querySelectorAll('.rev');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px', threshold: .08 });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add('in'));

  const clock = document.querySelector('[data-clock]');
  if (clock) {
    const tick = () => {
      const t = new Date().toLocaleTimeString('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit' });
      clock.textContent = 'BERLIN ' + t;
    };
    tick(); setInterval(tick, 20000);
  }

  const btn = document.querySelector('.menu'), nav = document.querySelector('.nav');
  if (btn && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };
    btn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 720) setOpen(false); });
  }

  const form = document.querySelector('form[data-contact]');
  if (form) {
    const status = form.querySelector('.status');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const endpoint = form.getAttribute('data-endpoint');
      const data = Object.fromEntries(new FormData(form).entries());
      if (!endpoint || endpoint === 'MAILTO') {
        const s = encodeURIComponent('Project enquiry — ' + (data.name || 'Kinema'));
        const b = encodeURIComponent((data.message || '') + '\n\n' + (data.name || '') + ' · ' + (data.email || ''));
        location.href = 'mailto:' + (form.getAttribute('data-mail') || 'studio@kinema.film') + '?subject=' + s + '&body=' + b;
        if (status) status.textContent = 'Opening your mail app…';
        return;
      }
      if (status) status.textContent = 'Sending…';
      try {
        const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error('bad');
        form.reset(); if (status) status.textContent = 'Sent. You will hear back within two days.';
      } catch (err) { if (status) status.textContent = 'Did not send — email studio@kinema.film'; }
    });
  }
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
