(() => {
  let pending;
  const standalone = matchMedia('(display-mode: standalone)');
  const installed = () => standalone.matches || navigator.standalone;
  function hideButtons() {
    document.querySelectorAll('[data-home-add]').forEach(button => button.remove());
  }
  window.addEventListener('beforeinstallprompt', event => {
    if (installed()) return;
    event.preventDefault();
    pending = event;
  });
  window.addEventListener('appinstalled', () => {
    pending = null;
    hideButtons();
  });
  if (installed()) hideButtons();
  document.addEventListener('click', async event => {
    const button = event.target.closest('[data-home-add]');
    if (!button) return;
    if (pending) {
      const request = pending;
      pending = null;
      try {
        await request.prompt();
        return;
      } catch {
        // The browser may have withdrawn the prompt.
      }
    }
    const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    alert(apple
      ? 'Safariでこのページを開き、共有メニューから「ホーム画面に追加」を選び、「追加」をタップしてください。'
      : 'ブラウザのメニューから「ホーム画面に追加」または「アプリをインストール」を選んでください。項目がない場合は、追加済みか、ブラウザが対応していない可能性があります。');
  });
})();
