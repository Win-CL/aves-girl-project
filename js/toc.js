import { episodes } from "./episodes.js";

const list = document.querySelector("#episodeList");

function makeEpisodeCard(episode, index) {
  const link = document.createElement("a");
  link.className = "episode-card";
  link.href = `reader.html?episode=${encodeURIComponent(episode.id)}`;

  const number = document.createElement("span");
  number.className = "episode-card-number";
  number.textContent = `EPISODE ${episode.number ?? String(index + 1).padStart(2, "0")}`;

  const title = document.createElement("span");
  title.className = "episode-card-title";
  title.textContent = episode.title;

  const subtitle = document.createElement("span");
  subtitle.className = "episode-card-subtitle";
  subtitle.textContent = episode.subtitle ?? "READ STORY";

  const arrow = document.createElement("span");
  arrow.className = "episode-card-arrow";
  arrow.textContent = "→";
  arrow.setAttribute("aria-hidden", "true");

  link.append(number, title, subtitle, arrow);
  return link;
}

if (list) {
  list.replaceChildren();
  episodes.forEach((episode, index) => list.append(makeEpisodeCard(episode, index)));
  if (episodes.length === 0) {
    const empty = document.createElement("p");
    empty.className = "loading-message";
    empty.textContent = "公開中のエピソードはありません。";
    list.append(empty);
  }
}
