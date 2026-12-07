// 既存の本棚型 novel.html と episodes.js を接続するモジュール。
// novel.html の既存デザイン・ホットスポット配置はそのまま利用します。
import { episodes } from "./episodes.js";

const $ = (selector) => document.querySelector(selector);

const shelfImage = $("#shelfImage");
const hotspots = [...document.querySelectorAll(".book-hotspot")];
const bookCover = $("#bookCover");
const bookNumberBadge = $("#bookNumberBadge");
const coverTitle = $("#coverTitle");
const coverSubtitle = $("#coverSubtitle");
const bookDetailTitle = $("#bookDetailTitle");
const bookDescription = $("#bookDescription");
const readButton = $("#readButton");
const readStatus = $("#readStatus");

let selectedEpisode = null;

// novel.html の古い画像パスを、リポジトリ内に実在するパスへ補正します。
if (shelfImage) {
  shelfImage.src = "assets/backgrounds/novel_shelf.webp";
}

function selectEpisode(episode) {
  if (!episode) return;
  selectedEpisode = episode;

  hotspots.forEach((button) => {
    const active = Number(button.dataset.bookNumber) === Number(episode.number);
    button.classList.toggle("is-selected", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const number = String(episode.number).padStart(2, "0");
  bookNumberBadge.textContent = number;
  coverTitle.textContent = episode.title || "タイトル未定";
  coverSubtitle.textContent = episode.subtitle || `CHAPTER ${number}`;
  bookDetailTitle.textContent = `第${Number(episode.number)}話　${episode.title || "タイトル未定"}`;
  bookDescription.textContent = episode.description || "あらすじ未登録です。";

  bookCover.style.backgroundImage = episode.cover
    ? `linear-gradient(rgba(20,14,10,.12), rgba(20,14,10,.24)), url("${episode.cover}")`
    : "";

  // 準備中の話も reader.html?episode=XX へ進めるようにします。
  // 本文JSONはプレースホルダーなので、公開前に stories/episode-XX.json を差し替えてください。
  readButton.disabled = false;
  readStatus.textContent = episode.status === "draft"
    ? "本文準備中（読書画面の確認は可能）"
    : "サンプル本文・動作確認用";
  readButton.setAttribute("aria-label", `第${number}話「${episode.title}」を読む`);
}

hotspots.forEach((button) => {
  const number = Number(button.dataset.bookNumber);
  const episode = episodes.find((item) => Number(item.number) === number);
  if (!episode) {
    button.disabled = true;
    return;
  }
  button.title = `第${episode.number}話 ${episode.title}`;
  button.setAttribute("aria-label", `第${episode.number}話「${episode.title}」を選択`);
  button.addEventListener("click", () => selectEpisode(episode));
});

readButton.addEventListener("click", () => {
  if (!selectedEpisode) return;
  window.location.href = `reader.html?episode=${encodeURIComponent(selectedEpisode.id)}`;
});

if (episodes.length > 0) selectEpisode(episodes[0]);
