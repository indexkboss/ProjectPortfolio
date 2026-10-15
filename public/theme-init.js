(function () {
  try {
    var t = localStorage.getItem('kb-theme');
    var root = document.documentElement;
    root.classList.add(t === 'dark' ? 'dark' : 'light');
  } catch (e) {
    document.documentElement.classList.add('light');
  }
})();
