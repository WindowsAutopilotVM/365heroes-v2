/* ================================================
   365 HEROES — Shared Components v2
   Navigation, Footer, FAQ Accordion
   Keine Bindestriche. Keine Emojis.
================================================ */

(function () {

  var pages = [
    { href: 'managed-workplace.html',        label: 'Managed Workplace' },
    { href: 'managed-workplace-kosten.html', label: 'Kosten' },
    { href: 'branchen.html',                 label: 'Branchen' },
    { href: 'loesungen.html',                label: 'Loesungen' },
    { href: 'faq.html',                      label: 'FAQ' },
    { href: 'kontakt.html',                  label: 'Kontakt' },
  ];

  function navHTML(active) {
    var links = pages.map(function(p) {
      return '<li><a href="' + p.href + '"' + (p.href === active ? ' class="active"' : '') + '>' + p.label + '</a></li>';
    }).join('');
    var mobile = pages.map(function(p) {
      return '<a href="' + p.href + '">' + p.label + '</a>';
    }).join('');
    return [
      '<header class="site-header">',
        '<div class="container">',
          '<div class="nav-wrap">',
            '<a href="index.html" class="logo">',
              '<div class="logo-mark">365</div>',
              'HEROES',
            '</a>',
            '<ul class="nav-list">' + links + '</ul>',
            '<div class="nav-actions">',
              '<a href="kontakt.html" class="btn btn-primary btn-sm">Beratung anfragen</a>',
              '<button class="hamburger" onclick="mwToggle()" aria-label="Menue">',
                '<span></span><span></span><span></span>',
              '</button>',
            '</div>',
          '</div>',
        '</div>',
      '</header>',
      '<nav class="mobile-nav" id="mwMobile">',
        mobile,
        '<a href="kontakt.html" class="btn btn-primary" style="margin-top:20px;">Beratung anfragen</a>',
      '</nav>'
    ].join('');
  }

  function footerHTML() {
    return [
      '<footer class="site-footer">',
        '<div class="container">',
          '<div class="footer-grid">',
            '<div class="footer-brand">',
              '<a href="index.html" class="logo"><div class="logo-mark">365</div>HEROES</a>',
              '<p>Managed Workplace Loesungen fuer den Mittelstand. Planbare IT, klare Verantwortung, 36 Monate Sicherheit.</p>',
            '</div>',
            '<div class="footer-col">',
              '<h5>Produkte</h5>',
              '<ul>',
                '<li><a href="managed-workplace.html">Managed Workplace</a></li>',
                '<li><a href="device-as-a-service-deutschland.html">Device as a Service</a></li>',
                '<li><a href="microsoft-365-managed-workplace.html">Microsoft 365</a></li>',
                '<li><a href="backup-microsoft-365.html">Backup und Sicherung</a></li>',
                '<li><a href="it-flatrate-mittelstand.html">IT Flatrate</a></li>',
              '</ul>',
            '</div>',
            '<div class="footer-col">',
              '<h5>Loesungen</h5>',
              '<ul>',
                '<li><a href="windows-autopilot.html">Windows Autopilot</a></li>',
                '<li><a href="intune-device-management.html">Intune Management</a></li>',
                '<li><a href="zero-trust-architektur.html">Zero Trust</a></li>',
                '<li><a href="branchen.html">Branchen</a></li>',
              '</ul>',
            '</div>',
            '<div class="footer-col">',
              '<h5>Unternehmen</h5>',
              '<ul>',
                '<li><a href="faq.html">FAQ</a></li>',
                '<li><a href="kontakt.html">Kontakt</a></li>',
                '<li><a href="#">Impressum</a></li>',
                '<li><a href="#">Datenschutz</a></li>',
              '</ul>',
            '</div>',
          '</div>',
          '<div class="footer-bottom">',
            '<span>2025 365 Heroes GmbH &middot; Frauentorgraben 61 &middot; 90443 Nuernberg</span>',
            '<div class="footer-links">',
              '<a href="#">Impressum</a>',
              '<a href="#">Datenschutz</a>',
            '</div>',
          '</div>',
        '</div>',
      '</footer>'
    ].join('');
  }

  /* Inject */
  var navEl  = document.getElementById('site-nav');
  var footEl = document.getElementById('site-footer');
  if (navEl)  navEl.innerHTML  = navHTML(navEl.dataset.page || '');
  if (footEl) footEl.innerHTML = footerHTML();

  /* Mobile toggle */
  window.mwToggle = function() {
    var m = document.getElementById('mwMobile');
    if (m) m.classList.toggle('open');
  };

  /* FAQ accordion */
  document.querySelectorAll('.faq-trigger').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var item   = btn.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function(i) {
        i.classList.remove('open');
      });
      if (!isOpen) item.classList.add('open');
    });
  });

})();
