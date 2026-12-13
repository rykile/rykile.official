"use strict";

/*
 * RYK!LE — Section-based Lyrics Viewer
 *
 * Expected data:
 *
 * window.SONG_PAGE = {
 *   id: "bara",
 *   title: "Bara",
 *   status: "Released",
 *   sections: [
 *     {
 *       title: "Verse 1",
 *       lines: ["line 1", "line 2", ""]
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

  const partialButton = document.querySelector('[data-view="partial"]');
  const fullButton = document.querySelector('[data-view="full"]');

  const lineCountSelect = document.getElementById("line-count");
  const prevButton = document.getElementById("prev-lines");
  const nextButton = document.getElementById("next-lines");
  const progressElement = document.getElementById("lyrics-progress");

  if (!lyricsContent) {
    console.warn("[Lyrics Viewer] #lyrics-content was not found.");
    return;
  }

  // ----------------------------------------
  // Basic page information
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
  // Lyrics data
  // ----------------------------------------

  const sections = Array.isArray(song.sections)
    ? song.sections.filter(
        section =>
          section &&
          typeof section === "object" &&
          !Array.isArray(section)
      )
    : [];

  const normalizedSections = sections.map((section, index) => ({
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
  }));

  // ----------------------------------------
  // Viewer state
  // ----------------------------------------

  let viewMode = "partial";
  let linesPerPage = 2;
  let currentSectionIndex = 0;
  let currentLineIndex = 0;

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
  }

  // ----------------------------------------
  // Create section heading
  // ----------------------------------------

  function createSectionHeading(section, index) {
    const heading = document.createElement("div");
    heading.className = "lyrics-part-heading";

    const number = document.createElement("span");
    number.className = "lyrics-part-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.className = "lyrics-part-title";
    title.textContent = section.title;

    heading.append(number, title);

    return heading;
  }

  // ----------------------------------------
  // Create lyric line
  // ----------------------------------------

  function createLyricLine(line) {
    const lyricLine = document.createElement("span");
    lyricLine.className = "lyrics-line";
    lyricLine.textContent = line;

    return lyricLine;
  }

  // ----------------------------------------
  // Calculate current section line count
  // ----------------------------------------

  function getCurrentLines() {
    const section = normalizedSections[currentSectionIndex];

    return section ? section.lines : [];
  }

  // ----------------------------------------
  // Calculate section navigation
  // ----------------------------------------

  function getTotalPages() {
    if (viewMode === "full") {
      return 1;
    }

    const lines = getCurrentLines();

    return Math.max(
      1,
      Math.ceil(lines.length / linesPerPage)
    );
  }

  function getCurrentPage() {
    return Math.floor(currentLineIndex / linesPerPage) + 1;
  }

  function clampCurrentLine() {
    const lines = getCurrentLines();

    if (lines.length === 0) {
      currentLineIndex = 0;
      return;
    }

    const maxStart =
      Math.floor((lines.length - 1) / linesPerPage) *
      linesPerPage;

    currentLineIndex = Math.max(
      0,
      Math.min(currentLineIndex, maxStart)
    );
  }

  // ----------------------------------------
  // Render lyrics
  // ----------------------------------------

  function renderLyrics() {
    if (normalizedSections.length === 0) {
      showNotice("歌詞は準備中です。");
      return;
    }

    clampCurrentLine();

    const fragment = document.createDocumentFragment();

    normalizedSections.forEach((section, sectionIndex) => {
      const wrapper = document.createElement("section");
      wrapper.className = "lyrics-part";

      wrapper.appendChild(
        createSectionHeading(section, sectionIndex)
      );

      const content = document.createElement("div");
      content.className = "lyrics-part-content";

      const lines = section.lines;

      let visibleLines;

      if (viewMode === "full") {
        visibleLines = lines;
      } else if (sectionIndex === currentSectionIndex) {
        visibleLines = lines.slice(
          currentLineIndex,
          currentLineIndex + linesPerPage
        );
      } else {
        visibleLines = [];
      }

      visibleLines.forEach(line => {
        content.appendChild(createLyricLine(line));
      });

      if (
        viewMode === "partial" &&
        sectionIndex !== currentSectionIndex
      ) {
        wrapper.classList.add("lyrics-part-hidden");
      }

      wrapper.appendChild(content);
      fragment.appendChild(wrapper);
    });

    lyricsContent.replaceChildren(fragment);

    updateControls();
  }

  // ----------------------------------------
  // Update navigation controls
  // ----------------------------------------

  function updateControls() {
    const lines = getCurrentLines();
    const totalPages = getTotalPages();
    const currentPage = getCurrentPage();

    const isFirstPage =
      currentSectionIndex === 0 &&
      currentLineIndex === 0;

    const isLastPage =
      currentSectionIndex === normalizedSections.length - 1 &&
      (
        viewMode === "full" ||
        currentPage >= totalPages
      );

    if (prevButton) {
      prevButton.disabled =
        viewMode === "full" || isFirstPage;
    }

    if (nextButton) {
      nextButton.disabled =
        viewMode === "full" || isLastPage;
    }

    if (progressElement) {
      if (viewMode === "full") {
        progressElement.textContent =
          `${normalizedSections.length} Sections`;
      } else {
        progressElement.textContent =
          `Section ${currentSectionIndex + 1} / ` +
          `${normalizedSections.length} — ` +
          `Page ${currentPage} / ${totalPages}`;
      }
    }

    if (partialButton) {
      partialButton.setAttribute(
        "aria-pressed",
        String(viewMode === "partial")
      );
    }

    if (fullButton) {
      fullButton.setAttribute(
        "aria-pressed",
        String(viewMode === "full")
      );
    }

    if (lineCountSelect) {
      lineCountSelect.disabled = viewMode === "full";
    }
  }

  // ----------------------------------------
  // Move to previous page / section
  // ----------------------------------------

  function movePrevious() {
    if (viewMode === "full") {
      return;
    }

    if (currentLineIndex >= linesPerPage) {
      currentLineIndex -= linesPerPage;
    } else if (currentSectionIndex > 0) {
      currentSectionIndex--;

      const previousLines = getCurrentLines();

      currentLineIndex =
        Math.max(
          0,
          Math.floor(
            Math.max(0, previousLines.length - 1) /
            linesPerPage
          ) * linesPerPage
        );
    }

    renderLyrics();
  }

  // ----------------------------------------
  // Move to next page / section
  // ----------------------------------------

  function moveNext() {
    if (viewMode === "full") {
      return;
    }

    const lines = getCurrentLines();

    if (
      currentLineIndex + linesPerPage <
      lines.length
    ) {
      currentLineIndex += linesPerPage;
    } else if (
      currentSectionIndex <
      normalizedSections.length - 1
    ) {
      currentSectionIndex++;
      currentLineIndex = 0;
    }

    renderLyrics();
  }

  // ----------------------------------------
  // Partial / Full mode
  // ----------------------------------------

  function setViewMode(mode) {
    if (mode !== "partial" && mode !== "full") {
      return;
    }

    viewMode = mode;

    renderLyrics();
  }

  if (partialButton) {
    partialButton.addEventListener("click", () => {
      setViewMode("partial");
    });
  }

  if (fullButton) {
    fullButton.addEventListener("click", () => {
      setViewMode("full");
    });
  }

  // ----------------------------------------
  // Lines per page
  // ----------------------------------------

  if (lineCountSelect) {
    const initialValue = Number(lineCountSelect.value);

    if (
      initialValue === 2 ||
      initialValue === 3
    ) {
      linesPerPage = initialValue;
    }

    lineCountSelect.addEventListener("change", () => {
      const value = Number(lineCountSelect.value);

      if (value !== 2 && value !== 3) {
        return;
      }

      linesPerPage = value;
      currentLineIndex = 0;

      renderLyrics();
    });
  }

  // ----------------------------------------
  // Previous / Next
  // ----------------------------------------

  if (prevButton) {
    prevButton.addEventListener("click", movePrevious);
  }

  if (nextButton) {
    nextButton.addEventListener("click", moveNext);
  }

  // ----------------------------------------
  // Initial render
  // ----------------------------------------

  renderLyrics();
});