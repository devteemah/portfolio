const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby0ipGA33pxAcs_RP_i03ok9z-2qCKHfJtOZinotpZwh3XVWLu-fgJkPGv4qjBN-COm/exec';

const form = document.getElementById('leadForm');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending Your Request...';
  formStatus.classList.add('hidden');

  const formData = new URLSearchParams(new FormData(form));

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      throw new Error(`Server responded with ${response.status}`);
    }

    formStatus.textContent = 'Thank you! Your consultation request has been received. DevTeemah will reach out within 24 hours.';
    formStatus.className = 'rounded-[10px] p-4 text-sm text-center font-medium bg-sand border border-champagne/50 text-espresso block';
    form.reset();
  } catch (error) {
    console.error('Submission error:', error);
    formStatus.textContent = 'Something went wrong while sending your message. Please try again.';
    formStatus.className = 'rounded-[10px] p-4 text-sm text-center font-medium bg-terracotta/15 border border-terracotta text-espresso block';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Book My Free Consultation';
  }
});