// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Tuner dial: the needle moves to the station you point at
const scale = document.querySelector('.dial-scale');
if (scale) {
  const stations = document.querySelectorAll('.dial ol a');
  const tune = (el) => {
    const s = scale.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (!s.width) return;
    scale.style.setProperty('--x', ((r.left - s.left + 2) / s.width) * 100 + '%');
  };
  stations.forEach((a) => {
    a.addEventListener('mouseenter', () => tune(a));
    a.addEventListener('focus', () => tune(a));
  });
  if (stations[0]) {
    tune(stations[0]);
    window.addEventListener('resize', () => tune(stations[0]));
  }
}

// Booking form.
// When SHEET_ENDPOINT holds the web app address of the Google Apps Script, each request is
// saved as a row in the Google Sheet (and emailed). While it is empty, the form falls back
// to opening the visitor's email app with the request filled in.
const SHEET_ENDPOINT = '';

const form = document.getElementById('booking-form');
if (form) {
  const error = document.getElementById('form-error');
  const note = form.querySelector('.form-note');
  const button = form.querySelector('button[type="submit"]');
  if (SHEET_ENDPOINT && note) note.textContent = 'Kerry\'s team replies by email.';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      error.textContent = 'Add your name, a valid email and a few details, then send again.';
      error.hidden = false;
      const bad = form.querySelector(':invalid');
      if (bad) bad.focus();
      return;
    }
    error.hidden = true;
    const d = new FormData(form);
    if (d.get('website')) return; // hidden field only bots fill in

    if (SHEET_ENDPOINT) {
      button.disabled = true;
      button.textContent = 'Sending';
      try {
        // Apps Script web apps do not send CORS headers, so the reply cannot be read;
        // a completed request is treated as sent.
        await fetch(SHEET_ENDPOINT, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(d) });
        form.innerHTML = '<p class="form-done" role="status">Request sent. Kerry\'s team will reply by email.</p>';
      } catch (err) {
        button.disabled = false;
        button.textContent = 'Send booking request';
        error.textContent = 'The request did not send. Check your connection and try again, or email info@kerryleecrawford.com.';
        error.hidden = false;
      }
      return;
    }

    const lines = [
      'Name: ' + d.get('name'),
      'Email: ' + d.get('email'),
      'Phone: ' + (d.get('phone') || 'not given'),
      'Request: ' + d.get('type'),
      'Date: ' + (d.get('date') || 'not set'),
      '',
      d.get('message'),
    ];
    window.location.href =
      'mailto:info@kerryleecrawford.com?subject=' +
      encodeURIComponent('Booking request: ' + d.get('type')) +
      '&body=' + encodeURIComponent(lines.join('\n'));
  });
}
