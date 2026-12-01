const accordion = document.querySelector('#product-accordion');
const equipment = accordion.querySelector('[data-equipment]');

accordion.querySelectorAll('[data-equipment-target]').forEach((panel) => {
  panel.append(equipment.cloneNode(true));
});

function setExpanded(button, expanded) {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  button.setAttribute('aria-expanded', String(expanded));
  panel.hidden = !expanded;
}

accordion.addEventListener('click', (event) => {
  const button = event.target.closest('button[aria-controls]');
  if (!button) return;

  const openButton = accordion.querySelector('button[aria-expanded="true"]');
  if (openButton) setExpanded(openButton, false);
  if (button !== openButton) setExpanded(button, true);
});
