(function () {
  var root = document.documentElement;
  root.classList.add('js');
  try {
    var saved = localStorage.getItem('redfox-theme');
    if (saved === 'light' || saved === 'dark') {
      root.setAttribute('data-theme', saved);
    } else {
      root.setAttribute('data-theme', 'dark');
    }
  } catch (e) {
    root.setAttribute('data-theme', 'dark');
  }
})();
