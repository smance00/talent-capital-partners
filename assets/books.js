(() => {
  const reader = document.getElementById('book-reader');
  const waitlist = document.getElementById('waitlist');
  const form = document.getElementById('book-waitlist-form');
  const fallback = document.getElementById('waitlist-unconfigured');
  const status = document.getElementById('signup-note');
  let endpoint = '';
  try {
    const configured = window.TCP_CONFIG && window.TCP_CONFIG.bookWaitlistEndpoint;
    if (configured) {
      const parsed = new URL(configured, location.href);
      if (parsed.protocol === 'https:') endpoint = parsed.href;
    }
  } catch (_) {}
  if (endpoint) { form.hidden = false; fallback.hidden = true; }
  function openWaitlist() { if (!waitlist.open) waitlist.showModal(); }
  document.getElementById('book-interest').addEventListener('click', openWaitlist);
  document.getElementById('close-interest').addEventListener('click', () => waitlist.close());
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!endpoint) { status.textContent = 'The book-specific waitlist is not open yet.'; return; }
    const button = form.querySelector('button[type=submit]');
    button.disabled = true; status.textContent = 'Submitting…';
    try {
      const response = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Submission failed');
      status.textContent = 'Thank you! Your request to receive release updates has been submitted.';
      form.reset();
    } catch (_) {
      status.textContent = 'We could not submit your request. Please try again.';
    } finally { button.disabled = false; }
  });
  const pages = [document.getElementById('reader-cover'), document.getElementById('reader-title-page'), document.getElementById('reader-excerpt')];
  const labels = ['Cover', 'Title page (illustrative)', 'Sample excerpt coming soon'];
  const tabs = [...document.querySelectorAll('[data-page]')];
  const next = document.getElementById('reader-next');
  let active = 0;
  function setPage(index) {
    active = index;
    pages.forEach((page, i) => { page.hidden = i !== index; });
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
    document.getElementById('reader-status').textContent = labels[index];
    next.textContent = index === pages.length - 1 ? 'Back to cover' : 'Next page';
  }
  document.getElementById('book-preview').addEventListener('click', () => { setPage(0); reader.showModal(); });
  document.getElementById('close-reader').addEventListener('click', () => reader.close());
  tabs.forEach((tab, i) => tab.addEventListener('click', () => setPage(i)));
  next.addEventListener('click', () => setPage((active + 1) % pages.length));
  document.getElementById('reader-waitlist').addEventListener('click', () => { reader.close(); openWaitlist(); });
})();
