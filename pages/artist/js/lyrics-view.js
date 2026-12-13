"use strict";

/*
 * RYK!LE — Section-based Lyrics Viewer
 *
 * Expected data:
 * window.SONG_PAGE = {
 *   title: "Song Title",
 *   status: "Single",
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

  if (!lyricsContent) {
    console.warn("[Lyrics Viewer] #lyrics-content was not found.");
    return;
  }

  // Update song title
  if (titleElement && typeof song.title === "string") {
    titleElement.textContent = song.title;
  }

  // Update status when the page has a status element
  if (statusElement && typeof song.status === "string") {
    statusElement.textContent = song.status;
  }

  // Update copyright year
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }

  // Read section-based lyrics
  const sections = Array.isArray(song.sections)
    ? song.sections
    : [];

  // Render notice
  function showNotice(message) {
    const notice = document.createElement("p");

    notice.className = "lyrics-notice";
    notice.textContent = message;

    lyricsContent.replaceChildren(notice);
  }

  // Create one lyric section
  function createSection(section, index) {
    const wrapper = document.createElement("section");
    wrapper.className = "lyrics-part";

    // Section heading
    const heading = document.createElement("div");
    heading.className = "lyrics-part-heading";

    const number = document.createElement("span");
    number.className = "lyrics-part-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.className = "lyrics-part-title";
    title.textContent =
      typeof section.title === "string" && section.title.trim()
        ? section.title
        : `Part ${index + 1}`;

    heading.append(number, title);

    // Section lyrics
    const content = document.createElement("div");
    content.className = "lyrics-part-content";

    const lines = Array.isArray(section.lines)
      ? section.lines
      : [];

    lines.forEach((line) => {
      const lyricLine = document.createElement("span");
      lyricLine.className = "lyrics-line";

      lyricLine.textContent =
        typeof line === "string"
          ? line
          : "";

      content.appendChild(lyricLine);
    });

    wrapper.append(heading, content);

    return wrapper;
  }

  // Render all lyrics sections
  function renderLyrics() {
    if (sections.length === 0) {
      showNotice("歌詞は準備中です。");
      return;
    }

    const fragment = document.createDocumentFragment();

    sections.forEach((section, index) => {
      if (!section || typeof section !== "object") {
        return;
      }

      fragment.appendChild(createSection(section, index));
    });

    if (!fragment.childNodes.length) {
      showNotice("歌詞は準備中です。");
      return;
    }

    lyricsContent.replaceChildren(fragment);
  }

  renderLyrics();
});
