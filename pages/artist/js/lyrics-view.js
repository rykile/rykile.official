"use strict";

/*
 * RYK!LE — Section-based lyrics viewer
 *
 * Each song page defines window.SONG_PAGE:
 * {
 *   title: "...",
 *   status: "...",
 *   sections: [
 *     {
 *       title: "Verse 1",
 *       lines: ["line 1", "line 2", ""]
 *     }
 *   ]
 * }
 */

document.addEventListener("DOMContentLoaded", () => {
  const song = window.SONG_PAGE || {};

  const lyricsContent = document.getElementById("lyrics-content");
  const titleElement = document.getElementById("song-title");
  const statusElement = document.getElementById("song-status");
  const yearElement = document.getElementById("current-year");

  if (!lyricsContent) return;

  if (titleElement && song.title) {
    titleElement.textContent = song.title;
  }

  if (statusElement && song.status) {
    statusElement.textContent = song.status;
  }

  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }

  const sections = Array.isArray(song.sections)
    ? song.sections
    : [];

  function showNotice(message) {
    const notice = document.createElement("p");
    notice.className = "lyrics-notice";
    notice.textContent = message;

    lyricsContent.replaceChildren(notice);
  }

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
    title.textContent = section.title || `Part ${index + 1}`;

    heading.append(number, title);

    const content = document.createElement("p");
    content.className = "lyrics-part-content";

    const lines = Array.isArray(section.lines)
      ? section.lines
      : [];

    lines.forEach((line, lineIndex) => {
      const span = document.createElement("span");
      span.className = "lyrics-line";
      span.textContent = line;

      content.appendChild(span);

      if (lineIndex < lines.length - 1) {
        content.appendChild(document.createElement("br"));
      }
    });

    wrapper.append(heading, content);

    return wrapper;
  }

  function renderLyrics() {
    if (sections.length === 0) {
      showNotice("歌詞は準備中です。");
      return;
    }

    const fragment = document.createDocumentFragment();

    sections.forEach((section, index) => {
      fragment.appendChild(createSection(section, index));
    });

    lyricsContent.replaceChildren(fragment);
  }

  renderLyrics();
});
