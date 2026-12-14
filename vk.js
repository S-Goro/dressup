(function() {
  var s = document.createElement('script');
  s.src = ['https:/', 'unpkg.com', '@vkontakte', 'vk-bridge', 'dist', 'browser.min.js'].join('/');
  s.onload = function() {
    if (window.vkBridge) {
      window.vkBridge.send('VKWebAppInit');
    }
  };
  document.head.appendChild(s);
})();
