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

// Booking form: opens the visitor's email app with the request filled in.
// To receive submissions without an email app, swap this for a form service.
const form = document.getElementById('booking-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const error = document.getElementById('form-error');
    if (!form.checkValidity()) {
      error.hidden = false;
      const bad = form.querySelector(':invalid');
      if (bad) bad.focus();
      return;
    }
    error.hidden = true;
    const d = new FormData(form);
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
