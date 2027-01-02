// Lets keyboard users open and close the screenshot viewer.
const KEYBOARD_TARGETS = '.project-screenshot, .lightbox-close';

function makeFocusable(elements) {
  elements.forEach((element) => {
    element.setAttribute('tabindex', '0');
    element.setAttribute('role', 'button');
  });
}

function handleKey(event, lightbox) {
  if (event.key === 'Escape') {
    lightbox.style.display = 'none';
    return;
  }

  const isPress = event.key === 'Enter' || event.key === ' ';

  if (!isPress || !event.target.matches(KEYBOARD_TARGETS)) return;

  event.preventDefault();

  // script.js opens the full-screen viewer on a double-click.
  if (event.target.matches('.project-screenshot')) {
    event.target.dispatchEvent(new Event('dblclick'));
  } else {
    event.target.click();
  }
}

if (typeof document !== 'undefined') {
  const viewer = document.getElementById('image-lightbox');
  const prepare = () => makeFocusable(document.querySelectorAll(KEYBOARD_TARGETS));

  document.addEventListener('keydown', (event) => handleKey(event, viewer));
  window.addEventListener('hashchange', prepare);
  prepare();
}

// Lets Mocha load this file; the browser skips this line.
if (typeof module !== 'undefined') module.exports = { handleKey, makeFocusable };