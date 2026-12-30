/* ============================================================
   BACKGROUND MEDIA WARM-UP
   Goal: keep first paint fast, then quietly download the remaining
   landing-page images/videos while the visitor is reading.
   ============================================================ */
(function () {
  'use strict';

  function later(fn, ms) { return setTimeout(fn, ms); }

  function startWarmup() {
    var images = Array.prototype.slice.call(document.querySelectorAll('img[loading="lazy"]'));
    var videos = Array.prototype.slice.call(document.querySelectorAll('video[data-src], video source[data-src]'));

    /* Promote lazy images gradually instead of requesting 50+ files at once. */
    var i = 0;
    function warmNextImage() {
      if (i >= images.length) return;
      var img = images[i++];
      try {
        img.loading = 'eager';
        if (img.dataset && img.dataset.src && !img.getAttribute('src')) {
          img.setAttribute('src', img.dataset.src);
          img.removeAttribute('data-src');
        }
      } catch (_e) {}
      later(warmNextImage, 120);
    }

    /*
     * Warm videos one-by-one. Setting preload=auto + load() lets the browser
     * fetch them in the background while the existing viewport observer still
     * controls playback, so videos do not all start playing together.
     */
    var videoEls = [];
    document.querySelectorAll('video').forEach(function (v) {
      if ((v.dataset && v.dataset.src) || v.querySelector('source[data-src]')) videoEls.push(v);
    });
    var vIndex = 0;
    function warmNextVideo() {
      if (vIndex >= videoEls.length) return;
      var v = videoEls[vIndex++];
      try {
        if (v.dataset && v.dataset.src && !v.getAttribute('src')) {
          v.setAttribute('src', v.dataset.src);
          v.removeAttribute('data-src');
        }
        Array.prototype.slice.call(v.querySelectorAll('source[data-src]')).forEach(function (s) {
          s.setAttribute('src', s.dataset.src);
          s.removeAttribute('data-src');
        });
        v.preload = 'auto';
        v.load();
      } catch (_e) {}
      later(warmNextVideo, 1800);
    }

    warmNextImage();
    /* Give visible content/images a head start before heavier video warming. */
    later(warmNextVideo, 1800);
  }

  window.addEventListener('load', function () {
    /* First view stays fast; background warming starts shortly afterwards. */
    later(startWarmup, 900);
  }, { once: true });
})();
