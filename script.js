// Mobile menu
const btn = document.querySelector('.menu-btn'), menu = document.querySelector('.links');
if (btn) {
  btn.addEventListener('click', () => {
    const o = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', o);
  });
}

// Contact form validation
function validateForm() {
  const f = document.forms['contactForm'];
  const name = f['name'].value.trim(),
        email = f['email'].value.trim(),
        msg = f['message'].value.trim();
  const set = (id, t) => document.getElementById(id).textContent = t;

  set('nameErr', ''); set('emailErr', ''); set('msgErr', '');
  let ok = true;

  if (name === '' || email === '') {
    alert('Name and Email must be filled out!');
    ok = false;
  }
  if (name === '') set('nameErr', 'Please enter your name.');
  if (email === '') set('emailErr', 'Please enter your email.');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    set('emailErr', 'Enter a valid email, like name@example.com.');
    ok = false;
  }
  if (msg === '' && ok) { set('msgErr', 'Please write a short message.'); ok = false; }

  if (ok) {
    document.getElementById('success').style.display = 'block';
    f.reset();
  }
  return false; // no backend yet; connect it in a later task
}