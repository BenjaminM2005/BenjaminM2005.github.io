// Jungle Gem Plant Co. — site scripts
// Each feature looks for its own data-* hook and does nothing if the
// page doesn't have it, so every page loads this same file.
// Depends on js/plants.js (GALLERY, PLANTS, GENERA, SPOTLIGHT) loading first.
// No online sales (client decision 11/02/26): no cart, prices, or checkout.

(function () {
  const PLANTS = window.PLANTS || [];
  const GENERA = window.GENERA || {};
  const GALLERY = window.GALLERY || [];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Shop hours, in Christiansburg time. 0 = Sun. [open, close] in 24h.
  // Keep in sync with the hours printed on visit.html and in the Visit menu.
  const HOURS = { 2: [10, 18], 3: [10, 18], 4: [10, 18], 5: [10, 18], 6: [10, 18] };

  // Photos: an Unsplash ID (placeholder) or a local path ('assets/gallery/x.jpg').
  const photoUrl = (id, w, h) => id.includes('/')
    ? id
    : `https://images.unsplash.com/photo-${id}?w=${w}${h ? `&h=${h}&fit=crop` : ''}&auto=format&q=70`;

  const byId = (id) => PLANTS.find((p) => p.id === id);
  const genusKeys = Object.keys(GENERA);

  // ---------- gallery (gallery.html) + photo strip (home) ----------
  const galleryEl = document.querySelector('[data-gallery]');
  if (galleryEl) {
    galleryEl.innerHTML = GALLERY.map((g, i) => `
      <figure class="gal-item">
        <button type="button" class="gal-open" data-open="${i}" aria-label="View photo${g.caption ? `: ${esc(g.caption)}` : ''} larger">
          <img src="${photoUrl(g.photo, 700)}" alt="${esc(g.caption || 'Plants at Jungle Gem Plant Co.')}" loading="lazy">
        </button>
        ${g.caption || g.genus ? `<figcaption>
          ${g.caption ? `<span>${esc(g.caption)}</span>` : ''}
          ${g.genus && GENERA[g.genus] ? `<a class="tag-link" href="care.html#${esc(g.genus)}">Care guide &rarr;</a>` : ''}
        </figcaption>` : ''}
      </figure>`).join('');

    // Lightbox: click a photo to see it large; arrows / ← → to step; Esc closes.
    const lb = document.querySelector('[data-lightbox]');
    const lbImg = lb.querySelector('[data-lb-img]');
    const lbCap = lb.querySelector('[data-lb-cap]');
    let cur = 0;
    const show = (i) => {
      cur = (i + GALLERY.length) % GALLERY.length;
      const g = GALLERY[cur];
      lbImg.src = photoUrl(g.photo, 1600);
      lbImg.alt = g.caption || 'Plants at Jungle Gem Plant Co.';
      lbCap.innerHTML = [
        g.caption ? esc(g.caption) : '',
        g.genus && GENERA[g.genus] ? `<a class="tag-link" href="care.html#${esc(g.genus)}">Care guide &rarr;</a>` : '',
        `<span class="lb-n">${cur + 1} / ${GALLERY.length}</span>`
      ].filter(Boolean).join(' ');
    };
    galleryEl.addEventListener('click', (e) => {
      const b = e.target.closest('[data-open]');
      if (!b) return;
      show(Number(b.dataset.open));
      lb.showModal();
    });
    lb.querySelectorAll('[data-lb-step]').forEach((b) => b.addEventListener('click', () => show(cur + Number(b.dataset.lbStep))));
    lb.querySelector('[data-lb-close]').addEventListener('click', () => lb.close());
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); }); // click outside the photo
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') show(cur + 1);
      if (e.key === 'ArrowLeft') show(cur - 1);
    });
  }
  document.querySelectorAll('[data-gallery-strip]').forEach((el) => {
    el.innerHTML = GALLERY.slice(0, 6).map((g) => `
      <a class="strip-item" href="gallery.html" aria-label="${esc(g.caption || 'See the gallery')}">
        <img src="${photoUrl(g.photo, 420, 520)}" alt="" loading="lazy" width="420" height="520">
        ${g.caption ? `<span>${esc(g.caption)}</span>` : ''}
      </a>`).join('');
  });

  // ---------- care sheets: one per genus. care.html#<genus> is the QR target ----------
  // Shortcuts from Home ("shop by space") arrive as care.html?for=low|bright|pet|small
  const CARE_FOR = {
    low: { label: 'low light', test: (p) => p.light === 'low' },
    bright: { label: 'bright windows', test: (p) => p.light === 'bright' },
    pet: { label: 'homes with pets', test: (p) => p.petSafe },
    small: { label: 'dorms & desks', test: (p) => p.small }
  };
  const sheets = document.querySelector('[data-sheets]');
  if (sheets) {
    sheets.innerHTML = genusKeys.map((key) => {
      const g = GENERA[key];
      const plants = PLANTS.filter((p) => p.genus === key);
      const photo = plants[0] ? photoUrl(plants[0].photo, 480, 360) : '';
      const search = [g.name, g.common, ...plants.map((p) => p.name + ' ' + p.botanical)].join(' ').toLowerCase();
      const fits = Object.keys(CARE_FOR).filter((k) => plants.some(CARE_FOR[k].test)).join(' ');
      return `
      <article class="sheet" id="${esc(key)}" data-name="${esc(search)}" data-fits="${fits}">
        <div class="side">
          ${photo ? `<img class="sheet-photo" src="${photo}" alt="${esc(g.common)}" loading="lazy" width="480" height="360">` : ''}
          <span class="bt-no">Genus</span>
          <h3><em>${esc(g.name)}</em></h3>
          <span class="bot">${esc(g.common)}</span>
          <div class="tags">
            <span class="${g.petSafe ? 'safe' : ''}">${g.petSafe ? 'Pet-safe' : 'Keep from pets'}</span>
          </div>
          ${plants.length ? `<span class="in-shop">Look for: ${plants.map((p) => esc(p.name)).join(', ')}</span>` : ''}
        </div>
        <dl>
          <dt>Light</dt><dd>${esc(g.light)}</dd>
          <dt>Water</dt><dd>${esc(g.water)}</dd>
          <dt>Humidity</dt><dd>${esc(g.humidity)}</dd>
          <dt>Here in the NRV</dt><dd class="local">${esc(g.local)}</dd>
          <dt>Trouble</dt><dd>${esc(g.trouble)}</dd>
        </dl>
      </article>`;
    }).join('');

    // Sheets are injected after load, so jump to the hash ourselves.
    // Older links/tags used the plant id (care.html#pothos) — forward
    // those to the plant's genus sheet so printed QR codes keep working.
    const hash = decodeURIComponent(location.hash.slice(1)).toLowerCase();
    if (hash) {
      const plant = byId(hash);
      if (plant && !GENERA[hash]) location.replace('#' + plant.genus);
      const t = document.getElementById(plant && !GENERA[hash] ? plant.genus : hash);
      if (t) t.scrollIntoView({ block: 'start' });
    }

    const params = new URLSearchParams(location.search);
    const find = document.querySelector('[data-care-search]');
    const count = document.querySelector('[data-care-count]');
    const empty = document.querySelector('[data-care-empty]');
    const forNote = document.querySelector('[data-care-for]');
    let forKey = CARE_FOR[params.get('for')] ? params.get('for') : null;
    if (params.get('q')) find.value = params.get('q');
    const filter = () => {
      const q = find.value.trim().toLowerCase();
      let n = 0;
      sheets.querySelectorAll('.sheet').forEach((s) => {
        const hit = (!q || s.dataset.name.includes(q)) && (!forKey || s.dataset.fits.split(' ').includes(forKey));
        s.hidden = !hit;
        if (hit) n++;
      });
      count.textContent = `${n} of ${genusKeys.length} genera`;
      empty.hidden = n > 0;
      if (forNote) {
        forNote.hidden = !forKey;
        if (forKey) forNote.querySelector('[data-care-for-label]').textContent = CARE_FOR[forKey].label;
      }
    };
    if (forNote) forNote.querySelector('[data-care-for-clear]').addEventListener('click', () => {
      forKey = null;
      history.replaceState(null, '', location.pathname + location.hash);
      filter();
    });
    find.addEventListener('input', filter);
    filter();
  }

  // ---------- seasonal note for Christiansburg / New River Valley ----------
  // ~2,000 ft, zone 7a. Average last frost mid-May, first frost mid-October.
  const SEASONS = [
    { months: [11, 0, 1], key: 'winter', name: 'Winter', range: 'Dec–Feb', title: 'Short days, dry heat.',
      body: 'Plants slow down while the furnace dries the air.',
      todo: ['Water less often', 'Add humidity — group plants or run a humidifier', 'Pull leaves off cold window glass'] },
    { months: [2, 3, 4], key: 'spring', name: 'Spring', range: 'Mar–May', title: 'Light is back.',
      body: 'New growth starts. Last frost usually passes mid-May.',
      todo: ['Repot anything root-bound', 'Start feeding again', 'Keep patio plants in until mid-May'] },
    { months: [5, 6, 7], key: 'summer', name: 'Summer', range: 'Jun–Aug', title: 'Humid and growing.',
      body: 'Peak growing season — plants drink fast.',
      todo: ['Water more often', 'Shade porch plants from afternoon sun', 'Check leaf undersides for pests'] },
    { months: [8, 9, 10], key: 'fall', name: 'Fall', range: 'Sep–Nov', title: 'Bring them in.',
      body: 'First frost lands around mid-October.',
      todo: ['Check for pests before moving plants inside', 'Bring tropicals in before nights hit 50°F', 'Expect some leaf drop — it’s normal'] }
  ];
  const month = new Date().getMonth();
  const season = SEASONS.find((s) => s.months.includes(month));
  document.querySelectorAll('[data-season]').forEach((el) => {
    const set = (k, v) => { const t = el.querySelector(`[data-season-${k}]`); if (t) t.textContent = v; };
    set('name', season.name);
    set('range', season.range);
    set('title', season.title);
    set('body', season.body);
    const list = el.querySelector('[data-season-todo]');
    if (list) list.innerHTML = season.todo.map((t) => `<li>${esc(t)}</li>`).join('');
    // four-season strip: mark the current one
    el.querySelectorAll('[data-season-dot]').forEach((d) => d.classList.toggle('now', d.dataset.seasonDot === season.key));
  });
  document.querySelectorAll('[data-cal]').forEach((el) => {
    if (el.dataset.cal === season.key) el.classList.add('now');
  });

  // ---------- open / closed right now (Eastern time) ----------
  function nowET() {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date());
    return {
      day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.find((x) => x.type === 'weekday').value),
      hour: Number(parts.find((x) => x.type === 'hour').value)
    };
  }
  const { day: today, hour } = nowET();
  const openNow = !!HOURS[today] && hour >= HOURS[today][0] && hour < HOURS[today][1];
  document.querySelectorAll('[data-open-now]').forEach((el) => {
    const sign = el.classList.contains('sign-status');
    el.textContent = sign ? (openNow ? 'Open' : 'Closed')
      : el.classList.contains('dd-status') ? (openNow ? 'Open now' : 'Closed now')
      : (openNow ? '● Open now' : '○ Closed now');
    el.classList.toggle('closed', !openNow);
  });
  document.querySelectorAll(`[data-hours] [data-day="${today}"]`).forEach((li) => li.classList.add('today'));

  // ---------- live numbers + ticker ----------
  document.querySelectorAll('[data-stat="genera"]').forEach((el) => { el.textContent = genusKeys.length; });
  document.querySelectorAll('[data-stat="pet"]').forEach((el) => { el.textContent = genusKeys.filter((k) => GENERA[k].petSafe).length; });
  document.querySelectorAll('[data-ticker]').forEach((el) => {
    const names = PLANTS.map((p) => `<span>${esc(p.name)}</span>`).join('');
    el.innerHTML = names + names; // doubled so the loop is seamless
  });

  // ---------- newsletter spotlight (SPOTLIGHT in plants.js) ----------
  const spotEl = document.querySelector('[data-spotlight]');
  const spot = window.SPOTLIGHT;
  const spotPlant = spot && byId(spot.plant);
  if (spotEl && spotPlant) {
    const s = (k) => spotEl.querySelector(`[data-spot="${k}"]`);
    s('img').src = photoUrl(spot.photo || spotPlant.photo, 600, 750);
    s('img').alt = spot.photo ? 'Inside Jungle Gem Plant Co.' : spotPlant.name;
    s('name').innerHTML = `${esc(spotPlant.name)}<em>.</em>`;
    s('bot').textContent = spotPlant.botanical;
    s('note').textContent = spot.note;
    s('care').href = `care.html#${spotPlant.genus}`;
    spotEl.hidden = false;
  }

  // ---------- care hero: blown-up tag shows a random genus ----------
  const demo = document.querySelector('[data-tag-demo]');
  if (demo && genusKeys.length) {
    const i = Math.floor(Math.random() * genusKeys.length);
    const g = GENERA[genusKeys[i]];
    const p = PLANTS.find((x) => x.genus === genusKeys[i]) || {};
    const set = (k, v) => { demo.querySelector(`[data-t="${k}"]`).textContent = v; };
    set('no', `Genus · No. ${String(i + 1).padStart(2, '0')}`);
    set('name', g.name);
    set('bot', g.common);
    set('light', p.lightLabel || '');
    set('water', p.waterLabel || '');
    set('pets', g.petSafe ? 'Safe' : 'Keep away');
    demo.href = `#${genusKeys[i]}`;
  }

  // ---------- nav dropdown ----------
  // Hover opens it on desktop (CSS); the chevron button toggles it for
  // touch and keyboard. Esc or an outside click closes it.
  document.querySelectorAll('[data-dd]').forEach((dd) => {
    const btn = dd.querySelector('.dd-btn');
    const setOpen = (open) => { dd.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
    btn.addEventListener('click', () => setOpen(!dd.classList.contains('open')));
    dd.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setOpen(false); btn.focus(); } });
    document.addEventListener('click', (e) => { if (!dd.contains(e.target)) setOpen(false); });
    // Picking a link closes it — matters for same-page anchors like
    // visit.html#faq, where the page doesn't reload. "hush" stops the
    // hover rule from reopening it until the mouse leaves.
    dd.querySelector('.dd-menu').addEventListener('click', (e) => {
      if (!e.target.closest('a')) return;
      setOpen(false);
      dd.classList.add('hush');
    });
    dd.addEventListener('mouseleave', () => dd.classList.remove('hush'));
    // Tabbing out closes it; the window losing focus (relatedTarget null) doesn't.
    dd.addEventListener('focusout', (e) => { if (e.relatedTarget && !dd.contains(e.relatedTarget)) setOpen(false); });
  });

  // ---------- newsletter ----------
  // Not connected to a mailing service yet (team to choose one).
  // For now: validate, show a success state, and log the address.
  document.querySelectorAll('[data-signup]').forEach((form) => {
    const msg = form.parentElement.querySelector('.form-msg');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!input.checkValidity() || !input.value) {
        msg.textContent = 'Check that email address.';
        msg.classList.add('err');
        input.focus();
        return;
      }
      console.info('[newsletter] signup (not sent anywhere yet):', input.value);
      msg.classList.remove('err');
      msg.textContent = 'You’re on the list. Next spotlight lands in your inbox.';
      form.reset();
    });
  });

  // ---------- footer year ----------
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
