{
  const S = window.SITE;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // Projects
  $('projects').innerHTML = S.projects.map(p => `
    <article class="proj">
      <a class="shot" href="${esc(p.live)}" aria-label="Open ${esc(p.name)} live">
        <img src="${esc(p.img)}" alt="${esc(p.alt)}" loading="lazy" width="1440" height="900">
      </a>
      <div>
        <p class="kind">${esc(p.type)}</p>
        <h3>${esc(p.name)}</h3>
        <p class="txt">${esc(p.text)}</p>
        ${p.points ? `<ul class="pts">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        <div class="chips">${p.stack.map(x => `<span>${esc(x)}</span>`).join('')}</div>
        <div class="links">
          <a class="btn sm" href="${esc(p.live)}">Open live</a>
          <a class="btn sm line" href="${esc(p.code)}">Code</a>
        </div>
      </div>
    </article>`).join('');

  // Business templates
  $('templates').innerHTML = S.templates.map(t => `
    <article class="t-card">
      <a class="t-shot" href="${esc(t.live)}" aria-label="Open ${esc(t.name)} demo"><img src="${esc(t.img)}" alt="${esc(t.alt)}" loading="lazy" width="1440" height="900"></a>
      <div class="t-body">
        <p class="kind">${esc(t.type)}</p>
        <h3>${esc(t.name)}</h3>
        <p>${esc(t.text)}</p>
        <p class="fits">Good for: ${esc(t.fits)}</p>
        <div class="links">
          <a class="btn sm" href="${esc(t.live)}">Try the demo</a>
          <a class="btn sm line" href="${esc(t.code)}">Code</a>
        </div>
      </div>
    </article>`).join('');

  // Service packages
  $('plans').innerHTML = S.services.map(s => `
    <div class="plan${s.top ? ' top' : ''}">
      ${s.top ? '<span class="tagline">Recommended</span>' : ''}
      <h3>${esc(s.name)}</h3>
      <div class="price">${esc(s.price)}</div>
      <p class="muted">${esc(s.text)} Ready in ${esc(s.time)}.</p>
      <ul>${s.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <a class="btn" href="#contact" data-pick="${esc(s.name)}">Choose ${esc(s.name.toLowerCase())}</a>
    </div>`).join('') ;
  $('plans').insertAdjacentHTML('afterend', '<p class="note">Need something else? Describe it in the brief and I\'ll send a quote.</p>');

  // Picking a package fills the form
  document.querySelectorAll('[data-pick]').forEach(a => a.addEventListener('click', () => {
    const sel = $('f-type');
    sel.value = a.dataset.pick;
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  }));

  // Steps and FAQ
  $('steps').innerHTML = S.steps.map(([h, t]) => `<li><h3>${esc(h)}</h3><p>${esc(t)}</p></li>`).join('');
  $('faq-list').innerHTML = S.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');

  // Contact links
  const mail = $('mail-link');
  mail.href = 'mailto:' + S.email;
  mail.textContent = S.email;
  $('mail-text').textContent = S.email;
  $('gh-link').href = S.github;

  // Brief form: builds an email the visitor sends from their own mail app
  const form = $('brief');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('f-name').value.trim();
    const email = $('f-email').value.trim();
    const msg = $('f-msg').value.trim();
    const err = $('err');
    if (!name || !msg || !/^\S+@\S+\.\S+$/.test(email)) {
      err.textContent = 'Please add your name, a valid email and a few words about the project.';
      return;
    }
    err.textContent = '';
    const type = $('f-type').value;
    const subject = `New project: ${type}`;
    const body = `Hi Nazar,\n\n${msg}\n\nType: ${type}\nBudget: ${$('f-budget').value}\n\n${name}\n${email}`;
    $('out').value = `Subject: ${subject}\n\n${body}`;
    $('done').hidden = false;
    try { location.href = `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; } catch (x) {}
  });

  $('copy').addEventListener('click', async () => {
    const b = $('copy');
    try { await navigator.clipboard.writeText($('out').value); b.textContent = 'Copied'; }
    catch (x) { $('out').select(); b.textContent = 'Press Ctrl+C to copy'; }
  });
}
