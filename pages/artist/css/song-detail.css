"use strict";

/*
 * RYK!LE — Section-based Lyrics Viewer
 *
 * Expected:
 * window.SONG_PAGE = {
 *   title: "Bara",
 *   status: "Released",
 *   sections: [
 *     {
 *       title: "Verse 1",
 *       lines: ["line 1", "line 2"]
 *     }
 *   ]
 * };
 */

document.addEventListener("DOMContentLoaded", () => {
  const song = window.SONG_PAGE || {};

  const lyricsContent = document.getElementById("lyrics-content");
  const titleElement = document.getElementById("song-title");
  const statusElement = document.getElementById("song-status");
  const yearElement = document.getElementById("current-year");

  const partButton = document.querySelector('[data-view="partial"]');
  const fullButton = document.querySelector('[data-view="full"]');

  const partSelect = document.getElementById("part-select");
  const prevButton = document.getElementById("prev-part");
  const nextButton = document.getElementById("next-part");
  const progressElement = document.getElementById("lyrics-progress");

  if (!lyricsContent) {
    console.warn("[Lyrics Viewer] #lyrics-content was not found.");
    return;
  }

  // ----------------------------------------
  // Page information
  // ----------------------------------------

  if (titleElement && typeof song.title === "string") {
    titleElement.textContent = song.title;
  }

  if (statusElement && typeof song.status === "string") {
    statusElement.textContent = song.status;
  }

  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }

  // ----------------------------------------
  // Normalize sections
  // ----------------------------------------

  const sections = Array.isArray(song.sections)
    ? song.sections
        .filter(section =>
          section &&
          typeof section === "object" &&
          !Array.isArray(section)
        )
        .map((section, index) => ({
          title:
            typeof section.title === "string" &&
            section.title.trim()
              ? section.title
              : `Part ${index + 1}`,

          lines: Array.isArray(section.lines)
            ? section.lines.map(line =>
                typeof line === "string" ? line : ""
              )
            : []
        }))
    : [];

  // ----------------------------------------
  // State
  // ----------------------------------------

  let viewMode = "partial";
  let currentPart = 0;

  // ----------------------------------------
  // Notice
  // ----------------------------------------

  function showNotice(message) {
    const notice = document.createElement("p");

    notice.className = "lyrics-notice";
    notice.textContent = message;

    lyricsContent.replaceChildren(notice);

    if (progressElement) {
      progressElement.textContent = "";
    }

    if (prevButton) {
      prevButton.disabled = true;
    }

    if (nextButton) {
      nextButton.disabled = true;
    }

    if (partSelect) {
      partSelect.disabled = true;
    }
  }

  // ----------------------------------------
  // Create section
  // ----------------------------------------

  function createSection(section, index) {
    const wrapper = document.createElement("section");
    wrapper.className = "lyrics-part";

    const heading = document.createElement("div");
    heading.className = "lyrics-part-heading";

    const number = document.createElement("span");
    number.className = "lyrics-part-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.className = "lyrics-part-title";
    title.textContent = section.title;

    heading.append(number, title);

    const content = document.createElement("div");
    content.className = "lyrics-part-content";

    section.lines.forEach(line => {
      const lyricLine = document.createElement("span");

      lyricLine.className = "lyrics-line";
      lyricLine.textContent = line;

      content.appendChild(lyricLine);
    });

    wrapper.append(heading, content);

    return wrapper;
  }

  // ----------------------------------------
  // Populate part selector
  // ----------------------------------------

  function populatePartSelect() {
    if (!partSelect) return;

    partSelect.replaceChildren();

    sections.forEach((section, index) => {
      const option = document.createElement("option");

      option.value = String(index);
      option.textContent =
        `${String(index + 1).padStart(2, "0")} / ${section.title}`;

      partSelect.appendChild(option);
    });

    partSelect.value = String(currentPart);
  }

  // ----------------------------------------
  // Render lyrics
  // ----------------------------------------

  function renderLyrics() {
    if (sections.length === 0) {
      showNotice("歌詞は準備中です。");
      return;
    }

    const fragment = document.createDocumentFragment();

    if (viewMode === "full") {
      sections.forEach((section, index) => {
        fragment.appendChild(
          createSection(section, index)
        );
      });
    } else {
      fragment.appendChild(
        createSection(
          sections[currentPart],
          currentPart
        )
      );
    }

    lyricsContent.replaceChildren(fragment);

    updateControls();
  }

  // ----------------------------------------
  // Update controls
  // ----------------------------------------

  function updateControls() {
    const isPartial = viewMode === "partial";

    if (partButton) {
      partButton.setAttribute(
        "aria-pressed",
        String(isPartial)
      );
    }

    if (fullButton) {
      fullButton.setAttribute(
        "aria-pressed",
        String(!isPartial)
      );
    }

    if (partSelect) {
      partSelect.disabled = !isPartial;
      partSelect.value = String(currentPart);
    }

    if (prevButton) {
      prevButton.disabled =
        !isPartial || currentPart === 0;
    }

    if (nextButton) {
      nextButton.disabled =
        !isPartial ||
        currentPart >= sections.length - 1;
    }

    if (progressElement) {
      progressElement.textContent = isPartial
        ? `Part ${currentPart + 1} / ${sections.length}`
        : `Full Lyrics — ${sections.length} Parts`;
    }
  }

  // ----------------------------------------
  // Change part
  // ----------------------------------------

  function selectPart(index) {
    if (!Number.isInteger(index)) return;
    if (index < 0 || index >= sections.length) return;

    currentPart = index;

    renderLyrics();
  }

  function previousPart() {
    if (viewMode !== "partial") return;

    if (currentPart > 0) {
      selectPart(currentPart - 1);
    }
  }

  function nextPart() {
    if (viewMode !== "partial") return;

    if (currentPart < sections.length - 1) {
      selectPart(currentPart + 1);
    }
  }

  // ----------------------------------------
  // View mode
  // ----------------------------------------

  function setViewMode(mode) {
    if (mode !== "partial" && mode !== "full") {
      return;
    }

    viewMode = mode;

    renderLyrics();
  }

  // ----------------------------------------
  // Event listeners
  // ----------------------------------------

  if (partButton) {
    partButton.addEventListener("click", () => {
      setViewMode("partial");
    });
  }

  if (fullButton) {
    fullButton.addEventListener("click", () => {
      setViewMode("full");
    });
  }

  if (partSelect) {
    partSelect.addEventListener("change", () => {
      selectPart(Number(partSelect.value));
    });
  }

  if (prevButton) {
    prevButton.addEventListener("click", previousPart);
  }

  if (nextButton) {
    nextButton.addEventListener("click", nextPart);
  }

  // ----------------------------------------
  // Initialize
  // ----------------------------------------

  if (sections.length === 0) {
    showNotice("歌詞は準備中です。");
    return;
  }

  populatePartSelect();
  renderLyrics();
});