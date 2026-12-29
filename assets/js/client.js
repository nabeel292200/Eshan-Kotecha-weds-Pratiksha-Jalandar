/* Client additions: couple photos (after the invitation, once config has some), contacts (in the closing), and a prompt opening. */
(() => {
  const { photos, contact } = window.OLIVE_CONFIG;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  const invitation = document.querySelector('#sections .sec');
  if (photos?.items.length && invitation) {
    invitation.insertAdjacentHTML('afterend', `
      <section class="sec couple">
        <p class="eyebrow">${esc(photos.eyebrow)}</p>
        <h2 class="h2">${esc(photos.heading)}</h2>
        <div class="orn"><i></i></div>
        ${photos.items.map(p => `<div class="frame photo"><img src="${esc(p.src)}" width="${p.width}" height="${p.height}" alt="${esc(photos.alt)}" /></div>`).join('')}
      </section>`);
  }

  const names = document.querySelector('.closing .cn');
  if (contact && names) {
    names.insertAdjacentHTML('afterend', `
      <div class="contact">
        <p class="eyebrow">${esc(contact.label)}</p>
        <div class="btns">${contact.numbers.map(n => `<a class="btn light" href="tel:+91${n.number.replace(/\D/g, '')}"><span>${esc(n.name)}</span><span>${esc(n.number)}</span></a>`).join('')}</div>
      </div>`);
  }

  // Scroll cue on the first page: tapping it glides to the invitation.
  document.querySelector('#scrollCue')?.addEventListener('click', event => {
    event.preventDefault();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelector('#sections')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  });

  // Opening: hand over to the page as the envelope opens, instead of holding on its blank card.
  // The app ends the opening on the film's "ended" event (it ignores repeats), so send that early.
  const HANDOFF = 3.05;      // seconds into the film: panels parted, card showing
  const RATE = 1.25;
  const STALLED_MS = 4500;   // slow network: do not keep the guest waiting for the film
  const cover = document.querySelector('#cover');
  const film = document.querySelector('#envVideo');
  if (cover && film) {
    const finish = () => film.dispatchEvent(new Event('ended'));
    let started = false;
    const watch = () => {
      if (!cover.isConnected) return;
      if (film.currentTime >= HANDOFF) finish();
      else requestAnimationFrame(watch);
    };
    new MutationObserver((_, observer) => {
      if (started || !cover.classList.contains('opening')) return;
      started = true;
      observer.disconnect();
      film.playbackRate = RATE;
      watch();
      setTimeout(finish, STALLED_MS);
    }).observe(cover, { attributes: true, attributeFilter: ['class'] });

    // Decode the first page's artwork behind the cover so it is ready to paint.
    document.querySelectorAll('.hero img').forEach(img => img.decode?.().catch(() => {}));
  }
})();
