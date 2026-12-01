const mobileHeaderMenu = document.querySelector('#mobile-header-menu');

document.addEventListener('click', (event) => {
  if (!mobileHeaderMenu.open) return;
  if (!mobileHeaderMenu.contains(event.target) || event.target.closest('a')) {
    mobileHeaderMenu.open = false;
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !mobileHeaderMenu.open) return;
  mobileHeaderMenu.open = false;
  mobileHeaderMenu.querySelector('summary').focus();
});
