const stockGalleries = [...document.querySelectorAll('[data-stock-gallery]')];
const stockPhotos = stockGalleries.map((gallery) => {
  const image = gallery.querySelector('img');
  return { src: image.getAttribute('src'), alt: image.alt };
});

stockGalleries.forEach((gallery) => {
  const image = gallery.querySelector('img');
  const controls = gallery.querySelector('[data-stock-gallery-controls]');
  const buttons = [...controls.querySelectorAll('button')];
  let selected = buttons.findIndex((button) => button.getAttribute('aria-pressed') === 'true');
  let touchStart;

  function showPhoto(index) {
    selected = (index + stockPhotos.length) % stockPhotos.length;
    const photo = stockPhotos[selected];
    image.src = photo.src;
    image.alt = photo.alt;
    gallery.style.setProperty('--stock-photo-index', selected);
    buttons.forEach((button, position) => {
      button.setAttribute('aria-pressed', String(position === selected));
    });
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => showPhoto(index));
  });

  controls.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showPhoto(selected + (event.key === 'ArrowRight' ? 1 : -1));
    buttons[selected].focus();
  });

  gallery.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' || event.target.closest('button')) return;
    touchStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });

  gallery.addEventListener('pointerup', (event) => {
    if (touchStart?.id !== event.pointerId) return;
    const dx = event.clientX - touchStart.x;
    const dy = event.clientY - touchStart.y;
    touchStart = undefined;
    if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy)) {
      showPhoto(selected + (dx < 0 ? 1 : -1));
    }
  });

  gallery.addEventListener('pointercancel', () => {
    touchStart = undefined;
  });
});
