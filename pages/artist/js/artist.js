/* =========================================
   RYK!LE — ARTIST PAGE
   artist.js
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";


  /* =======================================
     01. ELEMENTS
  ======================================= */

  const languageSwitcher = document.getElementById("language-switcher");
  const languageTrigger = document.getElementById("language-trigger");
  const languageOptions = document.getElementById("language-options");
  const languageButtons = document.querySelectorAll("[data-language]");

  const workCards = document.querySelectorAll(".work-card");

  const trackDetail = document.getElementById("track-detail");
  const trackLabel = document.getElementById("track-label");
  const trackTitle = document.getElementById("track-title");
  const trackDescription = document.getElementById("track-description");
  const trackPlatforms = document.getElementById("track-platforms");
  const trackClose = document.getElementById("track-close");

  const currentYear = document.getElementById("current-year");


  /* =======================================
     02. CONSTANTS
  ======================================= */

  const LANGUAGE_STORAGE_KEY = "rykile-artist-language";

  const SUPPORTED_LANGUAGES = ["ja", "en"];

  const SPOTIFY_ARTIST_URL =
    "https://open.spotify.com/artist/3QT5Domew29dAmnyotCjl0";

  const SOUNDCLOUD_PROFILE_URL =
    "https://soundcloud.com/rykile";

  const YOUTUBE_URL =
    "https://youtube.com/@rykile_music";


  /* =======================================
     03. TRANSLATIONS
  ======================================= */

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
      "music-spotify": "Spotifyアーティストページへ",

      "works-title": "作品",
      "works-aside": "音楽、アイデア、表現。",
      "work-view-details": "詳細を見る ↗",
      "work-original": "オリジナル作品",

      "track-close-label": "作品詳細を閉じる",

      "connect-title": "リンク",
      "connect-aside": "各プラットフォームでRYK!LEを見つける。",
      "connect-description":
        "音楽や活動の最新情報は各プラットフォームから。",

      "back-to-top": "ページトップへ ↑",

      "platform-spotify": "Spotifyアーティストページ",
      "platform-soundcloud": "SoundCloudで聴く",
      "platform-youtube": "YouTubeを見る",
      "platform-artist": "アーティストページを見る",
      "platform-track-page": "作品詳細ページへ"
    },

    en: {
      "nav-about": "ABOUT",
      "nav-music": "MUSIC",
      "nav-works": "WORKS",
      "nav-connect": "CONNECT",
      "hub-link": "OFFICIAL HUB",

      "hero-eyebrow": "Independent Artist / Producer",
      "hero-copy": "Feelings into sound.<br>Thoughts into expression.",
      "hero-note": "Music as a way to express what words cannot.",
      "hero-button-works": "Explore Works",
      "hero-button-about": "About the Artist",

      "about-title": "About",
      "about-aside": "A little about RYK!LE.",
      "about-statement":
        "Expressing inner thoughts<br>and emotions through music.",
      "about-description":
        "RYK!LE is an independent artist exploring personal expression through music. Emotions, thoughts, and everyday experiences are transformed into sound while searching for an individual artistic voice.",

      "music-title": "Music",
      "music-aside": "Expression through sound.",
      "music-description":
        "Without being confined to genres or formats, RYK!LE expresses emotions and personal impressions through music, giving each work its own perspective and atmosphere.",
      "music-spotify": "Visit Spotify Artist Page",

      "works-title": "Works",
      "works-aside": "Music, ideas, and expression.",
      "work-view-details": "View Details ↗",
      "work-original": "Original Work",

      "track-close-label": "Close track details",

      "connect-title": "Connect",
      "connect-aside": "Find RYK!LE across platforms.",
      "connect-description":
        "Discover music and updates through the platforms below.",

      "back-to-top": "Back to Top ↑",

      "platform-spotify": "Spotify Artist Page",
      "platform-soundcloud": "Listen on SoundCloud",
      "platform-youtube": "Visit YouTube",
      "platform-artist": "Visit Artist Page",
      "platform-track-page": "Track Details"
    }
  };


  /* =======================================
     04. TRACK DATA
  ======================================= */

  const tracks = {
    "no-lose": {
      title: "No Lose",
      label: "SINGLE / RYK!LE",

      description: {
        ja:
          "「失うものなんてない」という想いを軸にした作品。自分自身の可能性と向き合う楽曲。",
        en:
          "A track built around the idea that there is nothing to lose. A song about facing one's own possibilities and moving forward."
      },

      platforms: [
        {
          type: "spotify",
          url: SPOTIFY_ARTIST_URL
        },
        {
          type: "soundcloud",
          url:
            "https://soundcloud.com/rykile/no-lose?in=rykile/sets/ryk-le&si=ee06eac5398c43dbbe3bf03e7f601cf6&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing"
        }
      ],

      page: "songs/no-lose.html"
    },


    "jung-myself": {
      title: "Jung Myself",
      label: "RELEASE / RYK!LE",

      description: {
        ja:
          "自分自身の内面や視点をテーマにした作品。音を通して、自分らしさや考え方を表現している。",
        en:
          "A work exploring inner thoughts, personal perspectives, and individuality through sound."
      },

      platforms: [
        {
          type: "spotify",
          url: SPOTIFY_ARTIST_URL
        },
        {
          type: "soundcloud",
          url:
            "https://soundcloud.com/rykile/jung-myself-1?in=rykile/sets/ryk-le&si=e8bab7de209e44d6b58038fa0e971cfa&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing"
        }
      ],

      page: "songs/jung-myself.html"
    },


    "nandemo": {
      title: "なんとでも",
      label: "ORIGINAL / RYK!LE",

      description: {
        ja:
          "RYK!LEによるオリジナル作品。言葉や感情の表現を音楽へとつなげた一曲。",
        en:
          "An original work by RYK!LE, connecting personal expression, words, and emotions through music."
      },

      platforms: [
        {
          type: "soundcloud",
          url:
            "https://soundcloud.com/rykile/m2fyp8wew7nb?si=cdd2b2638a8f40fe9ab428eeb4e4b883&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing"
        }
      ],

      page: "songs/nantodemo.html"
    },


    "kouishou": {
      title: "後遺症？",
      label: "ORIGINAL / RYK!LE",

      description: {
        ja:
          "RYK!LEによるオリジナル作品。感情や経験の余韻を音楽として表現している。",
        en:
          "An original work by RYK!LE, expressing the lingering echoes of emotions and experiences through sound."
      },

      platforms: [
        {
          type: "spotify",
          url: SPOTIFY_ARTIST_URL
        },
        {
          type: "soundcloud",
          url:
            "https://soundcloud.com/rykile/m4a?in=rykile/sets/ryk-le&si=f80ba8aa394b4ac78ad1a062df8068d1&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing"
        }
      ],

      page: "songs/kouishou.html"
    },


    "child": {
      title: "CH!LD",
      label: "ORIGINAL / RYK!LE",

      description: {
        ja:
          "RYK!LEによるオリジナル作品。自分の感覚や表現を音に落とし込んだ楽曲。",
        en:
          "An original work by RYK!LE, shaped by personal feelings, ideas, and musical expression."
      },

      platforms: [
        {
          type: "spotify",
          url: SPOTIFY_ARTIST_URL
        },
        {
          type: "soundcloud",
          url:
            "https://soundcloud.com/rykile/ch-ld?in=rykile/sets/ryk-le&si=6f71536add004971b4eb6942719d95ab&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing"
        }
      ],

      page: "songs/child.html"
    },


    "bara": {
      title: "Bara",
      label: "ORIGINAL / RYK!LE",

      description: {
        ja:
          "RYK!LEによるオリジナル作品。",
        en:
          "An original work by RYK!LE."
      },

      platforms: [
        {
          type: "soundcloud",
          url: SOUNDCLOUD_PROFILE_URL
        }
      ],

      page: "songs/bara.html"
    },


    "boku-no-controller": {
      title: "BokuNo_Controller",
      label: "ORIGINAL / RYK!LE",

      description: {
        ja:
          "RYK!LEによるオリジナル作品。",
        en:
          "An original work by RYK!LE."
      },

      platforms: [
        {
          type: "spotify",
          url: SPOTIFY_ARTIST_URL
        },
        {
          type: "soundcloud",
          url: SOUNDCLOUD_PROFILE_URL
        }
      ],

      page: "songs/bokuno-controller.html"
    }
  };


  /* =======================================
     05. LANGUAGE HELPERS
  ======================================= */

  let currentLanguage = getInitialLanguage();
  let activeTrackId = null;


  function getInitialLanguage() {
    try {
      const savedLanguage = localStorage.getItem(
        LANGUAGE_STORAGE_KEY
      );

      if (SUPPORTED_LANGUAGES.includes(savedLanguage)) {
        return savedLanguage;
      }
    } catch (error) {
      // Storage may be unavailable.
    }

    return "ja";
  }


  function saveLanguage(language) {
    try {
      localStorage.setItem(
        LANGUAGE_STORAGE_KEY,
        language
      );
    } catch (error) {
      // Continue without persistent storage.
    }
  }


  function translate(key) {
    return (
      translations[currentLanguage]?.[key] ??
      translations.ja[key] ??
      key
    );
  }


  function applyTranslations() {
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      const translatedText = translate(key);

      if (translatedText !== undefined) {
        element.innerHTML = translatedText;
      }
    });


    document
      .querySelectorAll("[data-i18n-aria-label]")
      .forEach((element) => {
        const key = element.dataset.i18nAriaLabel;

        element.setAttribute(
          "aria-label",
          translate(key)
        );
      });


    languageButtons.forEach((button) => {
      const isActive =
        button.dataset.language === currentLanguage;

      button.classList.toggle("is-active", isActive);

      button.setAttribute(
        "aria-pressed",
        String(isActive)
      );
    });


    if (activeTrackId) {
      renderTrackDetail(activeTrackId);
    }
  }


  function setLanguage(language) {
    if (!SUPPORTED_LANGUAGES.includes(language)) {
      return;
    }

    currentLanguage = language;

    saveLanguage(language);
    applyTranslations();
    closeLanguageMenu();
  }


  /* =======================================
     06. LANGUAGE MENU
  ======================================= */

  function openLanguageMenu() {
    if (!languageSwitcher || !languageTrigger) {
      return;
    }

    languageSwitcher.classList.add("is-open");

    languageTrigger.setAttribute(
      "aria-expanded",
      "true"
    );
  }


  function closeLanguageMenu() {
    if (!languageSwitcher || !languageTrigger) {
      return;
    }

    languageSwitcher.classList.remove("is-open");

    languageTrigger.setAttribute(
      "aria-expanded",
      "false"
    );
  }


  function toggleLanguageMenu() {
    const isOpen =
      languageSwitcher?.classList.contains("is-open");

    if (isOpen) {
      closeLanguageMenu();
    } else {
      openLanguageMenu();
    }
  }


  if (languageTrigger) {
    languageTrigger.addEventListener(
      "click",
      toggleLanguageMenu
    );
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


  /* =======================================
     07. TRACK DETAIL HELPERS
  ======================================= */

  function createPlatformLink(platform) {
    const anchor = document.createElement("a");

    anchor.href = platform.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";


    let labelKey = "platform-artist";

    if (platform.type === "spotify") {
      labelKey = "platform-spotify";
    }

    if (platform.type === "soundcloud") {
      labelKey = "platform-soundcloud";
    }

    if (platform.type === "youtube") {
      labelKey = "platform-youtube";
    }

    anchor.textContent = translate(labelKey);

    return anchor;
  }


  function createTrackPageLink(page) {
    const anchor = document.createElement("a");

    anchor.href = page;
    anchor.textContent = translate("platform-track-page");

    return anchor;
  }


  function renderTrackDetail(trackId) {
    const track = tracks[trackId];

    if (!track || !trackDetail) {
      return;
    }

    if (trackLabel) {
      trackLabel.textContent = track.label;
    }

    if (trackTitle) {
      trackTitle.textContent = track.title;
    }

    if (trackDescription) {
      trackDescription.textContent =
        track.description[currentLanguage] ??
        track.description.ja;
    }


    if (trackPlatforms) {
      trackPlatforms.replaceChildren();

      track.platforms.forEach((platform) => {
        trackPlatforms.appendChild(
          createPlatformLink(platform)
        );
      });

      if (track.page) {
        trackPlatforms.appendChild(
          createTrackPageLink(track.page)
        );
      }
    }
  }


  /* =======================================
     08. OPEN TRACK DETAIL
  ======================================= */

  function openTrack(trackId) {
    const track = tracks[trackId];

    if (!track || !trackDetail) {
      return;
    }

    activeTrackId = trackId;

    renderTrackDetail(trackId);

    trackDetail.hidden = false;

    workCards.forEach((card) => {
      const isActive =
        card.dataset.track === trackId;

      card.classList.toggle(
        "is-active",
        isActive
      );

      card.setAttribute(
        "aria-expanded",
        String(isActive)
      );
    });
  }


  /* =======================================
     09. CLOSE TRACK DETAIL
  ======================================= */
   
   
   function closeTrackDetail(options = {}) {
      const { restoreFocus = false } = options;
      const previousTrackId = activeTrackId;
      
      if (trackDetail) {
         trackDetail.hidden = true;
      }
      
      activeTrackId = null;
      workCards.forEach((card) => {
         card.classList.remove("is-active");
         
         card.setAttribute(
            "aria-expanded",
            "false"
         );
      });

  if (restoreFocus && previousTrackId) {
    const previousCard = document.querySelector(
      `.work-card[data-track="${CSS.escape(previousTrackId)}"]`
    );

    previousCard?.focus();
  }
}



  /* =======================================
     10. WORK CARD EVENTS
  ======================================= */

  workCards.forEach((card) => {
    card.addEventListener("click", () => {
      const trackId = card.dataset.track;

      if (!tracks[trackId]) {
        return;
      }

      if (activeTrackId === trackId) {
        closeTrackDetail();
        return;
      }

      openTrack(trackId);

      trackDetail?.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    });
  });


  /* =======================================
     11. CLOSE BUTTON
  ======================================= */

  if (trackClose) {
    trackClose.addEventListener("click", () => {
      closeTrackDetail();
    });
  }


  /* =======================================
     12. YEAR
  ======================================= */

  if (currentYear) {
    currentYear.textContent =
      new Date().getFullYear();
  }


  /* =======================================
     13. INITIALIZE
  ======================================= */

  applyTranslations();

});
