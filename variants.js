document.addEventListener('submit', event => {
  if (!event.target.matches('.lab-variant')) return;
  event.preventDefault();
  location.assign(event.target.elements.variant.selectedOptions[0].dataset.page);
});
