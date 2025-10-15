// JavaScript específico para la sección Propiedades

document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.search-form');
  const inputLocation = form.querySelector('input[type="text"]');
  const selectType = form.querySelectorAll('select')[0];
  const selectPrice = form.querySelectorAll('select')[1];
  const cards = document.querySelectorAll('.property-card');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const locationValue = inputLocation.value.trim().toLowerCase();
    const typeValue = selectType.value;
    const priceValue = selectPrice.value;

    cards.forEach(card => {
      const cardLocation = card.getAttribute('data-location').toLowerCase();
      const cardType = card.getAttribute('data-type');
      const cardPrice = parseInt(card.getAttribute('data-price'), 10);

      // Check location match (partial match)
      const locationMatch = locationValue === '' || cardLocation.includes(locationValue);

      // Check type match
      const typeMatch = typeValue === '' || typeValue === null || cardType === typeValue;

      // Check price match
      let priceMatch = false;
      if (!priceValue || priceValue === '') {
        priceMatch = true;
      } else if (priceValue === '200001+') {
        priceMatch = cardPrice > 200000;
      } else {
        const [minPrice, maxPrice] = priceValue.split('-').map(Number);
        priceMatch = cardPrice >= minPrice && cardPrice <= maxPrice;
      }

      if (locationMatch && typeMatch && priceMatch) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});
