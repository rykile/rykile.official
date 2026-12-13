"use strict";

/*
 * RYK!LE — Shared lyrics viewer
 * Each song page defines window.SONG_PAGE before loading this file.
 */

document.addEventListener("DOMContentLoaded", () => {
  const song = window.SONG_PAGE || {
    title: "Untitled",
    status: "Unspecified",
    lyrics: []
  };

  const lyricsContent = document.getElementById("lyrics-content");
  const progressBar = document.getElementById("lyrics-progress");
  const progressLabel = document.getElementById("line-count-label");
  const prevButton = document.getElementById("prev-lines");
  const nextButton = document.getElementById("next-lines");
  const lineCountSelect = document.getElementById("line-count");
  const navigation = document.getElementById("lyrics-navigation");
  const fullViewButton = document.querySelector('[data-view="full"]');
  const titleElement = document.getElementById("song-title");
  const statusElement = document.getElementById("song-status");
  const yearElement = document.getElementById("current-year");

  if (!lyricsContent) return;

  const lyrics = Array.isArray(song.lyrics) ? song.lyrics : [];
  let viewMode = "partial";
  let currentPage = 0;

  if (titleElement && song.title) titleElement.textContent = song.title;
  if (statusElement && song.status) statusElement.textContent = song.status;
  if (yearElement) yearElement.textContent = String(new Date().getFullYear());

  function getPages() {
    const linesPerPage = Math.max(1, Number(lineCountSelect?.value || 12));
    const pages = [];

    for (let index = 0; index < lyrics.length; index += linesPerPage) {
      pages.push(lyrics.slice(index, index + linesPerPage));
    }

    return pages;
  }

  function setMessage(message) {
    lyricsContent.replaceChildren();
    const paragraph = document.createElement("p");
    paragraph.className = "lyrics-notice";
    paragraph.textContent = message;
    lyricsContent.appendChild(paragraph);
  }

  function renderLyrics() {
    lyricsContent.classList.add("fade");

    window.requestAnimationFrame(() => {
      if (lyrics.length === 0) {
        setMessage("歌詞は準備中です。");
        if (navigation) navigation.hidden = true;
        if (progressBar) progressBar.style.width = "0%";
        if (progressLabel) progressLabel.textContent = "Lyrics pending";
        if (fullViewButton) fullViewButton.disabled = true;
        lyricsContent.classList.remove("fade");
        return;
      }

      if (fullViewButton) fullViewButton.disabled = false;

      if (viewMode === "full") {
        lyricsContent.textContent = lyrics.join("\n");
        if (navigation) navigation.hidden = true;
        if (progressBar) progressBar.style.width = "100%";
        if (progressLabel) progressLabel.textContent = "Full lyrics";
      } else {
        const pages = getPages();
        currentPage = Math.min(currentPage, pages.length - 1);
        lyricsContent.textContent = pages[currentPage].join("\n");

        if (navigation) navigation.hidden = false;
        if (progressLabel) progressLabel.textContent = `${currentPage + 1} / ${pages.length}`;
        if (progressBar) progressBar.style.width = `${((currentPage + 1) / pages.length) * 100}%`;
        if (prevButton) prevButton.disabled = currentPage === 0;
        if (nextButton) nextButton.disabled = currentPage >= pages.length - 1;
      }

      if (fullViewButton) {
        fullViewButton.textContent = viewMode === "full" ? "Return to page view" : "View full lyrics";
        fullViewButton.setAttribute("aria-pressed", String(viewMode === "full"));
      }

      lyricsContent.classList.remove("fade");
    });
  }

  prevButton?.addEventListener("click", () => {
    if (currentPage > 0) {
      currentPage -= 1;
      renderLyrics();
    }
  });

  nextButton?.addEventListener("click", () => {
    const pages = getPages();
    if (currentPage < pages.length - 1) {
      currentPage += 1;
      renderLyrics();
    }
  });

  lineCountSelect?.addEventListener("change", () => {
    currentPage = 0;
    renderLyrics();
  });

  fullViewButton?.addEventListener("click", () => {
    viewMode = viewMode === "full" ? "partial" : "full";
    currentPage = 0;
    renderLyrics();
  });

  renderLyrics();
});
