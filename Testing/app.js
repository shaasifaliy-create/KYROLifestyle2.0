(() => {
  const installButton = document.createElement('button');
  installButton.className = 'install-app';
  installButton.type = 'button';
  installButton.textContent = '＋ Install KYRO';
  installButton.setAttribute('aria-label', 'Install KYRO Lifestyle app');
  document.body.append(installButton);

  let installPrompt;
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    installButton.classList.add('visible');
  });

  installButton.addEventListener('click', async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installButton.classList.remove('visible');
  });

  window.addEventListener('appinstalled', () => installButton.classList.remove('visible'));

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(() => {}));
  }
})();
