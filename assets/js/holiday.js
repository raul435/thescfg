/* Holiday look (Dec 2026): festive banner + string lights under the menu.
   Shows only until Jan 7, 2027 (Pacific), then switches itself off.
   To remove for good: delete this file and its <script> tag on each page. */
(function () {
  'use strict';
  if (new Date() >= new Date('2027-01-07T00:00:00-08:00')) return;
  document.documentElement.classList.add('holiday');
  var bar = document.createElement('div');
  bar.className = 'holiday-bar';
  bar.innerHTML = '<div class="container"><span>🎄 Happy Holidays from The Coachella Valley\'s Club!</span>' +
    '<a href="register.html">Tryouts Wed, Jan 6 · Register now →</a></div>';
  document.body.insertBefore(bar, document.body.firstChild);
})();
