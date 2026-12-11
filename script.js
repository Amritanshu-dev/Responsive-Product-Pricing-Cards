const billingCheckbox = document.getElementById('billing-checkbox');
const monthlyLabel = document.getElementById('monthly-label');
const yearlyLabel = document.getElementById('yearly-label');
const priceAmounts = document.querySelectorAll('.amount');
const billingNotes = document.querySelectorAll('.billing-note');

billingCheckbox.addEventListener('change', () => {
  const isYearly = billingCheckbox.checked;

  // Toggle active label styling
  monthlyLabel.classList.toggle('active', !isYearly);
  yearlyLabel.classList.toggle('active', isYearly);

  // Animate and update prices from data attributes
  priceAmounts.forEach((amountEl, index) => {
    amountEl.classList.add('updating');

    setTimeout(() => {
      const targetPrice = isYearly ? amountEl.dataset.yearly : amountEl.dataset.monthly;
      amountEl.textContent = targetPrice;
      billingNotes[index].textContent = isYearly
        ? `Billed $${targetPrice * 12} yearly`
        : 'Billed monthly';

      amountEl.classList.remove('updating');
    }, 150);
  });
});