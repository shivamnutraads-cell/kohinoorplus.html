/* ============================================================
   GLOBAL PRICE DISPLAY SWITCH — FAST / NO-FLASH
   Change ONLY this value:
     'yes' = show normal prices everywhere
     'no'  = hide every marked price and show 50% OFF messaging
   ============================================================ */
var SHOW_PRICE = 'yes';

(function () {
  'use strict';

  var noPrice = String(SHOW_PRICE || '').trim().toLowerCase() === 'no';
  window.SHOW_PRICE = noPrice ? 'no' : 'yes';

  var html = document.documentElement;
  html.classList.remove('hf-price-mode-no', 'hf-price-mode-yes');
  html.classList.add(noPrice ? 'hf-price-mode-no' : 'hf-price-mode-yes');

  /*
   * This stylesheet is injected in <head> before page content is parsed.
   * That means price text never flashes first and we do NOT hide the whole page.
   */
  var css = document.createElement('style');
  css.id = 'hfPriceControlStyle';
  css.textContent = [
    /* Default / YES mode */
    '.hf-no-price-only{display:none!important}',

    /* NO mode: hide all normal prices / normal discount labels */
    '.hf-price-mode-no .hf-price-show-only{display:none!important}',

    /* NO mode: reveal replacement text/badges */
    '.hf-price-mode-no .hf-no-price-only{display:inline!important}',
    '.hf-price-mode-no .hf-no-price-block{display:block!important}',

    /* Existing offer blocks */
    '.hf-price-mode-no .price-strip .price-top{justify-content:center!important}',
    '.hf-price-mode-no .ps-off-badge{font-size:20px!important;padding:6px 14px!important}',

    /* 50% OFF badge automatically shown on clickable sales CTAs */
    '.hf-price-mode-no .button-bottom a::before,',
    '.hf-price-mode-no a.order-btn::before,',
    '.hf-price-mode-no #stickyBtn::before,',
    '.hf-price-mode-no #submitButton::before,',
    '.hf-price-mode-no #confirmBtn::before,',
    '.hf-price-mode-no .pop-btn-green::before,',
    '.hf-price-mode-no a[href="#orderForm"]::before,',
    '.hf-price-mode-no a[href*="#orderForm"]::before{content:"50% OFF";display:inline-block;background:#fff;color:#b00000;border-radius:999px;padding:3px 8px;margin-right:7px;font-size:.78em;font-weight:900;line-height:1.2;vertical-align:middle;box-shadow:0 1px 3px rgba(0,0,0,.18)}',

    '.hf-price-mode-no .hf-off-badge{display:inline-block!important;background:#c0392b!important;color:#fff!important;font-weight:900!important;border-radius:999px!important;padding:4px 10px!important;line-height:1.15!important;white-space:nowrap!important;vertical-align:middle!important}'
  ].join('\n');

  (document.head || html).appendChild(css);
})();
