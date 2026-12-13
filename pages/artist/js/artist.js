"use strict";

/* ========================================
   RYK!LE ARTIST
   Language / Track Details / UI
======================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ========================================
     LANGUAGE SYSTEM
  ======================================== */

  const languageSwitcher = document.getElementById("language-switcher");
  const languageTrigger = document.getElementById("language-trigger");
  const languageOptions = document.getElementById("language-options");
  const languageButtons = document.querySelectorAll("[data-language]");

  const STORAGE_KEY = "rykile-artist-language";

  const translations = {
    ja: {
      "nav-about": "ABOUT",
      "nav-music": "MUSIC",
      "nav-works": "WORKS",
      "nav-connect": "CONNECT",
      "hub-link": "OFFICIAL HUB",

      "hero-eyebrow": "インディペンデントアーティスト / プロデューサー",
      "hero-copy": "感情を音に。<br>思考を表現に。",
      "hero-note": "Feelings into sound. Thoughts into expression.",
      "hero-button-works": "作品を見る",
      "hero-button-about": "アーティストについて",

      "about-title": "アーティストについて",
      "about-aside": "RYK!LEという表現者について。",
      "about-statement": "音楽を通して、<br>自分の内面や感情を表現する。",
      "about-description":
        "RYK!LEは、音楽を中心に表現活動を行うインディペンデントアーティスト。感情や思考、日々の経験を音に落とし込みながら、自分らしい表現を探求している。",

      "music-title": "音楽",
      "music-aside": "音による表現。",
      "music-description":
        "ジャンルや形式にとらわれず、感情やその時々の感覚を音楽として表現。作品ごとに異なる視点や空気感を大切にしている。",
      "music-spotify": "Spotifyで聴く",

      "works-title": "作品",
      "works-aside": "音楽、アイデア、表現。",
      "work-view-details": "詳細を見る ↗",
      "work-original": "オリジナル / RYK!LE",

      "track-close-label": "作品詳細を閉じる",

      "connect-title": "リンク",
      "connect-aside": "各プラットフォームでRYK!LEを見つける。",
      "connect-description":
        "音楽や活動の最新情報は各プラットフォームから。",

      "back-to-top": "ページトップへ ↑",

      "platform-spotify": "Spotifyで聴く",
      "platform-soundcloud": "SoundCloudで聴く",
      "platform-youtube": "YouTubeを見る"
    },

    en: {
      "nav-about": "ABOUT",
      "nav-music": "MUSIC",
      "nav-works": "WORKS",
      "nav-connect": "CONNECT",
      "hub-link": "OFFICIAL HUB",

      "hero-eyebrow": "INDEPENDENT ARTIST / PRODUCER",
      "hero-copy": "Feelings into sound.<br>Thoughts into expression.",
      "hero-note": "感情を音に。思考を表現に。",
      "hero-button-works": "Explore Music",
      "hero-button-about": "About the Artist",

      "about-title": "About the Artist",
      "about-aside": "A little about who I am.",
      "about-statement": "Expressing my inner world<br>and emotions through music.",
      "about-description":
        "RYK!LE is an independent artist whose creative work centers around music. By turning emotions, thoughts, and everyday experiences into sound, RYK!LE continues to explore a personal and evolving form of expression.",

      "music-title": "Music",
      "music-aside": "Sound as a form of expression.",
      "music-description":
        "Without being confined to genres or formats, RYK!LE expresses emotions and changing perspectives through sound, valuing the atmosphere and individuality of each work.",
      "music-spotify": "Listen on Spotify",

      "works-title": "Selected Works",
      "works-aside": "Music, ideas and expressions.",
      "work-view-details": "View details ↗",
      "work-original": "ORIGINAL / RYK!LE",

      "track-close-label": "Close track details",

      "connect-title": "Connect",
      "connect-aside": "Find RYK!LE across platforms.",
      "connect-description":
        "Explore music and updates across the platforms below.",

      "back-to-top": "BACK TO TOP ↑",

      "platform-spotify": "Listen on Spotify",
      "platform-soundcloud": "Listen on SoundCloud",
      "platform-youtube": "Watch on YouTube"
    }
  };


  /* ========================================
     TRACK DATA
  ======================================== */

  const trackData = {

    "no-lose": {
      title: "No Lose",
      label: "SINGLE / RYK!LE",

      ja:
        "「失うものなんてない」という想いを軸にした作品。自分自身の可能性と向き合う楽曲。",

      en:
        "A track built around the idea that there is nothing to lose. A song about facing one's own possibilities and moving forward.",

      platforms: [
        {
          name: "Spotify",
          url: "https://open.spotify.com/artist/3QT5Domew29dAmnyotCjl0",
          key: "platform-spotify"
        },
        {
          name: "SoundCloud",
          url: "https://soundcloud.com/rykile/no-lose?in=rykile/sets/ryk-le&si=ee06eac5398c43dbbe3bf03e7f601cf6&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
          key: "platform-soundcloud"
        }
      ]
    },

    "jung-myself": {
      title: "Jung Myself",
      label: "RELEASE / RYK!LE",

      ja:
        "自分自身の内面や視点をテーマにした作品。音を通して、自分らしさや考え方を表現している。",

      en:
        "A work exploring inner thoughts, personal perspectives, and individuality through sound.",

      platforms: [
        {
          name: "Spotify",
          url: "https://open.spotify.com/artist/3QT5Domew29dAmnyotCjl0",
          key: "platform-spotify"
        },
        {
          name: "SoundCloud",
          url: "https://soundcloud.com/rykile/jung-myself-1?in=rykile/sets/ryk-le&si=e8bab7de209e44d6b58038fa0e971cfa&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
          key: "platform-soundcloud"
        }
      ]
    },

    "nandemo": {
      title: "なんとでも",
      label: "ORIGINAL / RYK!LE",

      ja:
        "RYK!LEによるオリジナル作品。言葉や感情の表現を音楽へとつなげた一曲。",

      en:
        "An original work by RYK!LE, connecting personal expression, words, and emotions through music.",

      platforms: [
        {
          name: "SoundCloud",
          url: "https://soundcloud.com/rykile/m2fyp8wew7nb?si=cdd2b2638a8f40fe9ab428eeb4e4b883&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
          key: "platform-soundcloud"
        }
      ]
    },

    "kouishou": {
      title: "後遺症？",
      label: "ORIGINAL / RYK!LE",

      ja:
        "RYK!LEによるオリジナル作品。感情や経験の余韻を音楽として表現している。",

      en:
        "An original work by RYK!LE, expressing the lingering echoes of emotions and experiences through sound.",

      platforms: [
        {
          name: "Spotify",
          url: "https://open.spotify.com/artist/3QT5Domew29dAmnyotCjl0",
          key: "platform-spotify"
        },
        {
          name: "SoundCloud",
          url: "https://soundcloud.com/rykile/m4a?in=rykile/sets/ryk-le&si=f80ba8aa394b4ac78ad1a062df8068d1&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
          key: "platform-soundcloud"
        }
      ]
    },

    "child": {
      title: "CH!LD",
      label: "ORIGINAL / RYK!LE",

      ja:
        "RYK!LEによるオリジナル作品。自分の感覚や表現を音に落とし込んだ楽曲。",

      en:
        "An original work by RYK!LE, shaped by personal feelings, ideas, and musical expression.",

      platforms: [
        {
          name: "Spotify",
          url: "https://open.spotify.com/artist/3QT5Domew29dAmnyotCjl0",
          key: "platform-spotify"
        },
        {
          name: "SoundCloud",
          url: "https://soundcloud.com/rykile/ch-ld?in=rykile/sets/ryk-le&si=6f71536add004971b4eb6942719d95ab&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing",
          key: "platform-soundcloud"
        }
      ]
    },

    "bara": {
      title: "Bara",
      label: "ORIGINAL / RYK!LE",

      ja:
        "RYK!LEによるオリジナル作品。",

      en:
        "An original work by RYK!LE.",

      platforms: [
        {
          name: "SoundCloud",
          url: "https://soundcloud.com/rykile",
          key: "platform-soundcloud"
        }
      ]
    }

  };


  /* ========================================
     LANGUAGE HELPERS
  ======================================== */

  let currentLanguage = getSavedLanguage();

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      return saved === "en" ? "en" : "ja";
    } catch {
      return "ja";
    }
  }

  function saveLanguage(language) {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Storage may be unavailable.
    }
  }

  function getTranslation(key) {
    return translations[currentLanguage]?.[key]
      ?? translations.ja[key]
      ?? key;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      const translation = getTranslation(key);

      // Translation dictionary is authored locally.
      element.innerHTML = translation;
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      const key = element.dataset.i18nAriaLabel;
      element.setAttribute("aria-label", getTranslation(key));
    });

    languageButtons.forEach((button) => {
      const isActive = button.dataset.language === currentLanguage;

      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    refreshOpenTrack();
  }

  function setLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;

    saveLanguage(language);
    applyTranslations();
    closeLanguageMenu();
  }


  /* ========================================
     LANGUAGE MENU
  ======================================== */

  function openLanguageMenu() {
    if (!languageSwitcher || !languageTrigger) return;

    languageSwitcher.classList.add("is-open");
    languageTrigger.setAttribute("aria-expanded", "true");
  }

  function closeLanguageMenu() {
    if (!languageSwitcher || !languageTrigger) return;

    languageSwitcher.classList.remove("is-open");
    languageTrigger.setAttribute("aria-expanded", "false");
  }

  function toggleLanguageMenu() {
    if (!languageSwitcher) return;

    const isOpen = languageSwitcher.classList.contains("is-open");

    if (isOpen) {
      closeLanguageMenu();
    } else {
      openLanguageMenu();
    }
  }

  if (languageTrigger) {
    languageTrigger.addEventListener("click", toggleLanguageMenu);
  }

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.language);
    });
  });

  document.addEventListener("click", (event) => {
    if (
      languageSwitcher &&
      !languageSwitcher.contains(event.target)
    ) {
      closeLanguageMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLanguageMenu();
    }
  });


  /* ========================================
     TRACK DETAILS
  ======================================== */

  const trackCards = document.querySelectorAll("[data-track]");

  const trackDetail = document.getElementById("track-detail");
  const trackLabel = document.getElementById("track-label");
  const trackTitle = document.getElementById("track-title");
  const trackDescription = document.getElementById("track-description");
  const trackPlatforms = document.getElementById("track-platforms");
  const trackClose = document.getElementById("track-close");

  let activeTrackId = null;

  function clearTrackSelection() {
    trackCards.forEach((card) => {
      card.classList.remove("is-active");
      card.setAttribute("aria-expanded", "false");
    });
  }

  function renderTrack(trackId) {
    const track = trackData[trackId];

    if (!track || !trackDetail) return;

    activeTrackId = trackId;

    trackLabel.textContent = track.label;
    trackTitle.textContent = track.title;

    trackDescription.textContent =
      currentLanguage === "en" ? track.en : track.ja;

    trackPlatforms.replaceChildren();

    track.platforms.forEach((platform) => {
      const link = document.createElement("a");

      link.href = platform.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      link.textContent = getTranslation(platform.key);

      const arrow = document.createElement("span");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = " ↗";

      link.appendChild(arrow);
      trackPlatforms.appendChild(link);
    });

    const songPagePaths = {
      "no-lose": "songs/no-lose.html",
      "jung-myself": "songs/jung-myself.html",
      "nandemo": "songs/nantodemo.html",
      "kouishou": "songs/kouishou.html",
      "child": "songs/child.html",
      "bara": "songs/bara.html"
    };

    const songPagePath = songPagePaths[trackId];

    if (songPagePath) {
      const songPageLink = document.createElement("a");
      songPageLink.href = songPagePath;
      songPageLink.className = "song-detail-page-link";
      songPageLink.textContent = currentLanguage === "en"
        ? "Open song page ↗"
        : "楽曲ページを見る ↗";
      trackPlatforms.appendChild(songPageLink);
    }

    trackDetail.hidden = false;

    clearTrackSelection();

    const selectedCard = document.querySelector(
      `[data-track="${trackId}"]`
    );

    if (selectedCard) {
      selectedCard.classList.add("is-active");
      selectedCard.setAttribute("aria-expanded", "true");
    }
  }

  function closeTrackDetails() {
    if (!trackDetail) return;

    trackDetail.hidden = true;
    activeTrackId = null;

    clearTrackSelection();
  }

  function refreshOpenTrack() {
    if (activeTrackId) {
      renderTrack(activeTrackId);
    }
  }

  trackCards.forEach((card) => {
    card.addEventListener("click", () => {
      const trackId = card.dataset.track;

      if (activeTrackId === trackId) {
        closeTrackDetails();
      } else {
        renderTrack(trackId);
      }
    });
  });

  if (trackClose) {
    trackClose.addEventListener("click", closeTrackDetails);
  }


  /* ========================================
     FOOTER YEAR
  ======================================== */

  const currentYear = document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  /* ========================================
     INITIALIZE
  ======================================== */

  applyTranslations();

});
