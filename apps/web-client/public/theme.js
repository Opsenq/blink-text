// Apply the saved theme before first paint (external file so strict CSP allows it).
(function () {
  try {
    var t = localStorage.getItem('blink-theme');
    if (t === 'amoled') document.documentElement.setAttribute('data-theme', 'amoled');
  } catch (_) {}
})();
