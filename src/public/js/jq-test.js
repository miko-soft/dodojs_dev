document.addEventListener('DOMContentLoaded', function () {
  const msg = 'Some text from /public/js/jq-test.js';
  const el = document.getElementById('msgplace');
  if (el) { el.textContent = msg; }
});
