const offerForm = document.querySelector('#offer-form');
const offerStatus = document.querySelector('#offer-status');

offerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  offerStatus.textContent = 'А тут ничего нет(';
});
