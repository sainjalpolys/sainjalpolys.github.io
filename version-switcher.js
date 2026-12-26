// Floating dropdown to jump between portfolio versions. build.sh prepends PORTFOLIO_VERSIONS and PORTFOLIO_DEFAULT.
(function () {
  var current = (location.pathname.match(/^\/(v\d+)\//) || [])[1] || '';
  var select = document.createElement('select');
  select.setAttribute('aria-label', 'Portfolio version');
  [['', 'Live (' + PORTFOLIO_DEFAULT + ')']]
    .concat(PORTFOLIO_VERSIONS.map(function (v) { return [v, v]; }))
    .forEach(function (o) {
      var opt = document.createElement('option');
      opt.value = o[0];
      opt.textContent = o[1];
      opt.selected = o[0] === current;
      select.appendChild(opt);
    });
  select.addEventListener('change', function () {
    location.href = '/' + (select.value ? select.value + '/' : '');
  });
  select.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:2147483647;' +
    'font:13px/1.2 system-ui,sans-serif;padding:6px 8px;border-radius:8px;cursor:pointer;' +
    'border:1px solid rgba(255,255,255,.3);background:rgba(20,20,30,.85);color:#fff';
  document.body.appendChild(select);
})();
