/* ========================================
   RYK!LE — OFFICIAL WEBSITE
   Main JavaScript
======================================== */

(() => {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");

  /* LANGUAGE SWITCHING */
  const button = document.getElementById("lang");
  const nodes = document.querySelectorAll("[data-ja][data-en]");
  let lang = "ja";

  function setLang(next, persist = true) {
    lang = next;
    root.lang = next;

    nodes.forEach((el) => {
      // Translation strings are authored locally in this page's data attributes.
      el.innerHTML = el.dataset[next] || el.dataset.ja || "";
    });

    if (button) {
      button.textContent = next === "ja" ? "EN / JP" : "JP / EN";
      button.setAttribute(
        "aria-label",
        next === "ja" ? "Switch to English" : "日本語に切り替え"
      );
      button.setAttribute("aria-pressed", String(next === "en"));
    }

    if (persist) {
      try {
        localStorage.setItem("rykile-language", next);
      } catch (_) {
        // Language switching still works when storage is unavailable.
      }
    }
  }

  let savedLang = "ja";
  try {
    const stored = localStorage.getItem("rykile-language");
    if (stored === "en" || stored === "ja") savedLang = stored;
  } catch (_) {
    // Use Japanese as the default when storage is unavailable.
  }

  if (button) {
    button.addEventListener("click", () => {
      setLang(lang === "ja" ? "en" : "ja");
    });
  }
  setLang(savedLang, false);

  /* SCROLL REVEAL */
  const items = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach((item) => observer.observe(item));
  } else {
    items.forEach((item) => item.classList.add("visible"));
  }
})();
