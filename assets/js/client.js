/* Client additions: couple photos (after the invitation) and contact numbers (in the closing). */
(() => {
  const { photos, contact } = window.OLIVE_CONFIG;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  const invitation = document.querySelector('#sections .sec');
  if (photos && invitation) {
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
        <div class="btns">${contact.numbers.map(n => `<a class="btn light" href="tel:+91${n.replace(/\D/g, '')}">${esc(n)}</a>`).join('')}</div>
      </div>`);
  }
})();
