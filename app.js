const form = document.getElementById('signup-form');
const feedback = document.getElementById('form-feedback');
const countEl = document.getElementById('count');

const STORAGE_KEY = 'foka_waitlist';

function getWaitlist() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function saveEmail(email) {
  const list = getWaitlist();
  if (list.includes(email)) return false;
  list.push(email);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  return true;
}

function updateCount() {
  const base = 214;
  const extra = getWaitlist().length;
  countEl.textContent = base + extra;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('email-input').value.trim();
  const added = saveEmail(email);

  if (added) {
    feedback.textContent = "You're on the list! We'll be in touch.";
    updateCount();
    form.reset();
  } else {
    feedback.textContent = "You're already on the list.";
  }
});

updateCount();
