const vehicleTabs = [...document.querySelectorAll('#vehicle-tabs [role="tab"]')];

function activateVehicleTab(activeTab) {
  vehicleTabs.forEach((tab) => {
    const isActive = tab === activeTab;
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    tab.setAttribute('aria-selected', String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
    panel.hidden = !isActive;
  });
}

vehicleTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateVehicleTab(tab));
  tab.addEventListener('keydown', (event) => {
    const { length } = vehicleTabs;
    const destinations = {
      ArrowLeft: (index + length - 1) % length,
      ArrowRight: (index + 1) % length,
      Home: 0,
      End: length - 1,
    };
    if (!Object.hasOwn(destinations, event.key)) return;

    event.preventDefault();
    const nextTab = vehicleTabs[destinations[event.key]];
    activateVehicleTab(nextTab);
    nextTab.focus();
  });
});

const vehicleImage = document.querySelector('#vehicle-image');
const vehicleColors = document.querySelector('#vehicle-colors');

function showVehicleColor(color) {
  vehicleImage.src = color.dataset.image;
  vehicleImage.alt = color.getAttribute('aria-label') + ' SOUEAST S06, вид спереди и сбоку';
}

vehicleColors.addEventListener('change', (event) => showVehicleColor(event.target));
showVehicleColor(vehicleColors.querySelector(':checked'));
