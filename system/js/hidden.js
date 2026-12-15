/**
 * RYK!LE Official
 * Hidden Page Controller
 */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const page = document.querySelector("[data-hidden-page]");

    if (!page) return;

    page.classList.add("is-ready");

    // ページ内の現在時刻表示（任意）
    const yearElement = page.querySelector("[data-current-year]");

    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }

    // 非公開案内ページの表示状態
    page.setAttribute("aria-live", "polite");
  });
})();
