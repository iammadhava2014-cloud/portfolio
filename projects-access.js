const PROJECTS_PASSWORD = 'portfolio@1234';
const PROJECTS_ACCESS_KEY = 'portfolioProjectsUnlocked';
const isProjectDetailPage = /(?:^|\/)project\.html$/.test(window.location.pathname);

if (isProjectDetailPage) {
  if (sessionStorage.getItem(PROJECTS_ACCESS_KEY) !== 'true') {
    window.location.replace('projects.html');
  }
} else {
  document.body.classList.add('projects-locked');

  const gate = document.getElementById('projectPasswordGate');
  const form = document.getElementById('projectPasswordForm');
  const input = document.getElementById('projectPasswordInput');
  const error = document.getElementById('projectPasswordError');
  const backgroundContent = document.querySelectorAll('.skip-link, .site-header, main, .footer');

  backgroundContent.forEach(element => { element.inert = true; });
  input.focus();

  input.addEventListener('input', () => { error.hidden = true; });
  form.addEventListener('submit', event => {
    event.preventDefault();

    if (input.value !== PROJECTS_PASSWORD) {
      error.hidden = false;
      input.select();
      return;
    }

    sessionStorage.setItem(PROJECTS_ACCESS_KEY, 'true');
    backgroundContent.forEach(element => { element.inert = false; });
    document.body.classList.remove('projects-locked');
    gate.remove();
  });
}
