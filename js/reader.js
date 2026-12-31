import { episodes, tocPath } from "./episodes.js?v=20261231";
import { tipsData } from "./tips-data.js";

const $ = (selector) => document.querySelector(selector);
const params = new URLSearchParams(window.location.search);
const requestedId = params.get("episode");
const episodeIndex = Math.max(0, episodes.findIndex((episode) => episode.id === requestedId));
const currentEpisode = episodes[episodeIndex];

const storyScroll = $("#storyScroll");
const storyContent = $("#storyContent");
const chapterTitle = $("#chapterTitle");
const progressBar = $("#progressBar");
const shadeSelect = $("#shadeSelect");
const backgroundShade = $("#backgroundShade");
const backgroundA = $("#backgroundA");
const backgroundB = $("#backgroundB");
const bgmToggle = $("#bgmToggle");
const bgmVolume = $("#bgmVolume");
const bgmVolumeValue = $("#bgmVolumeValue");
const statusMessage = $("#statusMessage");
const tipsPanelContent = $("#tipsPanelContent");
const tipsSheetContent = $("#tipsSheetContent");
const tipsSheet = $("#tipsSheet");
const tipsBackdrop = $("#tipsBackdrop");

let backgroundFront = backgroundA;
let backgroundBack = backgroundB;
let currentBackground = "";
let shadeLevel = 50;
let lastReadingShade = 50;
let immersiveMode = false;
let activeSceneId = null;
let activeBgmPath = null;
let bgmEnabled = false;
let bgmVolumeLevel = 0.35;
let fadeToken = 0;
let statusTimer = null;

const audioOne = new Audio();
const audioTwo = new Audio();
let activeAudio = audioOne;
let standbyAudio = audioTwo;
audioOne.preload = "auto";
audioTwo.preload = "auto";
audioOne.loop = true;
audioTwo.loop = true;

function showStatus(message) {
  statusMessage.textContent = message;
  statusMessage.classList.add("visible");
  window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => statusMessage.classList.remove("visible"), 2800);
}

function safeAssetPath(path) {
  if (typeof path !== "string" || !path.trim()) return "";
  return path.trim();
}

function setBackground(path) {
  const nextPath = safeAssetPath(path) || "assets/backgrounds/demo-background.svg";
  if (nextPath === currentBackground) return;
  currentBackground = nextPath;
  backgroundBack.style.backgroundImage = `url("${nextPath.replaceAll('"', '%22')}")`;
  backgroundBack.classList.add("is-visible");
  backgroundFront.classList.remove("is-visible");
  [backgroundFront, backgroundBack] = [backgroundBack, backgroundFront];
}

function setShade(value, { fromControl = false } = {}) {
  const numeric = Math.max(0, Math.min(100, Number(value)));
  shadeLevel = numeric;
  if (numeric > 0) lastReadingShade = numeric;
  backgroundShade.style.opacity = String(numeric / 100);
  if (fromControl) shadeSelect.value = String(numeric);
  if (numeric === 0) {
    enterImmersiveMode();
  } else if (immersiveMode) {
    leaveImmersiveMode(false);
  }
}

function enterImmersiveMode() {
  if (immersiveMode) return;
  immersiveMode = true;
  document.body.classList.add("is-immersive");
  $("#immersiveReturn").hidden = false;
  backgroundShade.style.opacity = "0";
}

function leaveImmersiveMode(restoreShade = true) {
  if (!immersiveMode) return;
  immersiveMode = false;
  document.body.classList.remove("is-immersive");
  $("#immersiveReturn").hidden = true;
  if (restoreShade) {
    shadeLevel = lastReadingShade || 50;
    shadeSelect.value = String(shadeLevel);
    backgroundShade.style.opacity = String(shadeLevel / 100);
  } else {
    shadeLevel = lastReadingShade || 50;
    shadeSelect.value = String(shadeLevel);
    backgroundShade.style.opacity = String(shadeLevel / 100);
  }
}

function makeTipContent(tipId) {
  const tip = tipsData[tipId];
  const wrapper = document.createElement("div");
  if (!tip) {
    const title = document.createElement("p");
    title.className = "tips-empty-title";
    title.textContent = "情報が登録されていません";
    const copy = document.createElement("p");
    copy.className = "tips-empty-copy";
    copy.textContent = `Tips ID「${tipId}」に対応する情報が tips-data.js にありません。`;
    wrapper.append(title, copy);
    return wrapper;
  }
  const category = document.createElement("p");
  category.className = "tips-category";
  category.textContent = tip.category || "TIPS";
  const title = document.createElement("h3");
  title.className = "tips-title";
  title.textContent = tip.title || "補足情報";
  const text = document.createElement("p");
  text.className = "tips-description";
  text.textContent = tip.text || "説明はまだ登録されていません。";
  wrapper.append(category, title, text);
  if (tip.note) {
    const note = document.createElement("p");
    note.className = "tips-note";
    note.textContent = tip.note;
    wrapper.append(note);
  }
  return wrapper;
}

function openTips(tipId) {
  const desktopContent = makeTipContent(tipId);
  tipsPanelContent.replaceChildren(desktopContent);
  const mobileContent = makeTipContent(tipId);
  tipsSheetContent.replaceChildren(mobileContent);
  if (window.matchMedia("(max-width: 820px)").matches) {
    tipsSheet.hidden = false;
    tipsBackdrop.hidden = false;
    document.body.classList.add("tips-open");
  }
}

function closeTips() {
  tipsSheet.hidden = true;
  tipsBackdrop.hidden = true;
  document.body.classList.remove("tips-open");
}


function appendParsedText(container, rawText) {
  // ルビ・傍点・Tips・場面転換を解析する
  const pattern =
    /《《([\s\S]+?)》》|\[\[\|([^|《]+)《([^》]+)》\|([^\]]+)\]\]|\|([^|《]+)《([^》]+)》|\[\[([^|\]]+)\|([^\]]+)\]\]|(\[\[scene-break\]\])/g;

  let lastIndex = 0;
  let match;
  const text = String(rawText ?? "");

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      container.append(
        document.createTextNode(text.slice(lastIndex, match.index))
      );
    }

    // 場面転換
    if (match[9] !== undefined) {
      const spacer = document.createElement("span");
      spacer.className = "scene-break";
      spacer.setAttribute("aria-hidden", "true");
      container.append(spacer);

    // 傍点
    } else if (match[1] !== undefined) {
      const emphasis = document.createElement("span");
      emphasis.className = "emphasis-dots";
      emphasis.textContent = match[1];
      container.append(emphasis);

    // ルビ＋Tips
    } else if (match[2] !== undefined) {
      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "tip-trigger";
      trigger.dataset.tip = match[4].trim();

      const ruby = document.createElement("ruby");
      ruby.append(document.createTextNode(match[2]));

      const rt = document.createElement("rt");
      rt.textContent = match[3];
      ruby.append(rt);

      trigger.append(ruby);
      container.append(trigger);

    // 通常のルビ
    } else if (match[5] !== undefined) {
      const ruby = document.createElement("ruby");
      ruby.append(document.createTextNode(match[5]));

      const rt = document.createElement("rt");
      rt.textContent = match[6];
      ruby.append(rt);

      container.append(ruby);

    // 通常のTips
    } else {
      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "tip-trigger";
      trigger.dataset.tip = match[8].trim();
      trigger.textContent = match[7];
      container.append(trigger);
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    container.append(
      document.createTextNode(text.slice(lastIndex))
    );
  }
}


function renderBlock(block) {
  if (block.type === "illustration") {
    const figure = document.createElement("figure");
    figure.className = "story-illustration";
    const image = document.createElement("img");
    image.src = safeAssetPath(block.src) || "assets/backgrounds/demo-background.svg";
    image.alt = block.alt || "挿絵";
    image.loading = "lazy";
    figure.append(image);
    if (block.caption) {
      const caption = document.createElement("figcaption");
      caption.textContent = block.caption;
      figure.append(caption);
    }
    return figure;
  }

  const paragraph = document.createElement("p");
  paragraph.className = block.type === "dialogue" ? "story-line dialogue" : "story-line narration";
  if (block.type === "dialogue") {
    const portraitColumn = document.createElement("span");
    portraitColumn.className = "dialogue-portrait-column";
    if (block.face) {
      const portraitButton = document.createElement("button");
      portraitButton.type = "button";
      portraitButton.className = "dialogue-portrait-trigger";
      if (block.tip) portraitButton.dataset.tip = block.tip;
      portraitButton.setAttribute("aria-label", `${block.speaker || "キャラクター"}の情報を表示`);
      const portrait = document.createElement("img");
      portrait.className = "dialogue-portrait";
      portrait.src = safeAssetPath(block.face);
      portrait.alt = block.speaker || "キャラクター";
      portrait.loading = "lazy";
      portraitButton.append(portrait);
      portraitColumn.append(portraitButton);
    }
    const textColumn = document.createElement("span");
    textColumn.className = "dialogue-text";
    if (block.speaker) {
      const speaker = document.createElement("span");
      speaker.className = "dialogue-speaker";
      speaker.textContent = block.speaker;
      textColumn.append(speaker);
    }
    const body = document.createElement("span");
    body.className = "dialogue-body";
    appendParsedText(body, block.text);
    textColumn.append(body);
    paragraph.append(portraitColumn, textColumn);
  } else {
    appendParsedText(paragraph, block.text);
  }
  return paragraph;
}

function renderStory(story) {
  chapterTitle.textContent = story.title || currentEpisode.title;
  document.title = `${story.title || currentEpisode.title} | AVES GIRL PROJECT`;
  storyContent.replaceChildren();

  const intro = document.createElement("div");
  intro.className = "chapter-intro";
  const kicker = document.createElement("p");
  kicker.className = "chapter-kicker";
  kicker.textContent = `EPISODE ${currentEpisode.number || currentEpisode.id}`;
  const title = document.createElement("h1");
  title.className = "chapter-main-title";
  title.textContent = story.title || currentEpisode.title;
  if (story.subtitle) {
    const subtitle = document.createElement("p");
    subtitle.className = "chapter-subtitle";
    subtitle.textContent = story.subtitle;
    intro.append(kicker, title, subtitle);
  } else {
    intro.append(kicker, title);
  }
  storyContent.append(intro);

  for (const [sceneIndex, scene] of (story.scenes || []).entries()) {
    const section = document.createElement("section");
    section.className = "story-scene";
    section.dataset.sceneId = scene.id || `scene-${sceneIndex + 1}`;
    section.dataset.background = scene.background || "assets/backgrounds/demo-background.svg";
    if (Object.prototype.hasOwnProperty.call(scene, "bgm")) {
      section.dataset.bgm = scene.bgm === null ? "none" : String(scene.bgm || "none");
    }
    const inner = document.createElement("div");
    inner.className = "scene-inner";
    for (const block of scene.blocks || []) inner.append(renderBlock(block));
    section.append(inner);
    storyContent.append(section);
  }

  const hasBgm = (story.scenes || []).some((scene) => scene.bgm);
  bgmToggle.disabled = !hasBgm;
  bgmVolume.disabled = !hasBgm;
  bgmToggle.textContent = hasBgm ? (bgmEnabled ? "♫ BGM ON" : "♫ BGM OFF") : "♫ BGM準備中";
  bgmToggle.title = hasBgm ? "" : "BGMは準備中です";

  const nav = $("#chapterNavigation");
  nav.hidden = false;
  $("#chapterNumber").textContent = currentEpisode.number || currentEpisode.id;
  const previous = $("#previousEpisode");
  const next = $("#nextEpisode");
  const complete = $("#chapterComplete");
  const previousEpisode = episodes[episodeIndex - 1];
  const nextEpisode = episodes[episodeIndex + 1];

  previous.hidden = !previousEpisode;
  if (previousEpisode) {
    previous.href = `reader.html?episode=${encodeURIComponent(previousEpisode.id)}`;
    previous.querySelector(".nav-label").textContent = `← ${previousEpisode.title}`;
  }
  next.hidden = !nextEpisode;
  complete.hidden = Boolean(nextEpisode);
  if (nextEpisode) {
    next.href = `reader.html?episode=${encodeURIComponent(nextEpisode.id)}`;
    next.querySelector(".nav-label").textContent = `${nextEpisode.title} →`;
  }
}

function setAudioVolume(audio, volume) {
  audio.volume = Math.max(0, Math.min(1, volume));
}

async function switchBgm(path) {
  const nextPath = path && path !== "none" ? path : null;
  const sameTrack = nextPath === activeBgmPath;

  // BGM OFF中にシーンが進んだ場合も、曲IDだけは更新しておく。
  if (sameTrack) {
    if (!nextPath || !bgmEnabled || !activeAudio.paused) return;
    const expectedUrl = new URL(nextPath, document.baseURI).href;
    if (activeAudio.src !== expectedUrl) {
      activeAudio.src = nextPath;
      activeAudio.currentTime = 0;
    }
    const token = ++fadeToken;
    setAudioVolume(activeAudio, 0);
    try {
      await activeAudio.play();
      const startTime = performance.now();
      const duration = 500;
      const fadeInCurrent = (now) => {
        if (token !== fadeToken) return;
        const progress = Math.min(1, (now - startTime) / duration);
        setAudioVolume(activeAudio, bgmVolumeLevel * progress);
        if (progress < 1) requestAnimationFrame(fadeInCurrent);
      };
      requestAnimationFrame(fadeInCurrent);
    } catch (error) {
      showStatus("BGMを再生できませんでした。");
    }
    return;
  }

  activeBgmPath = nextPath;
  const token = ++fadeToken;
  const outgoing = activeAudio;
  const incoming = standbyAudio;

  if (!nextPath || !bgmEnabled) {
    const startVolume = outgoing.volume;
    const startTime = performance.now();
    const duration = 450;
    const fadeOut = (now) => {
      if (token !== fadeToken) return;
      const progress = Math.min(1, (now - startTime) / duration);
      setAudioVolume(outgoing, startVolume * (1 - progress));
      if (progress < 1) requestAnimationFrame(fadeOut);
      else { outgoing.pause(); outgoing.currentTime = 0; }
    };
    requestAnimationFrame(fadeOut);
    return;
  }

  incoming.pause();
  incoming.src = nextPath;
  incoming.currentTime = 0;
  setAudioVolume(incoming, 0);
  try {
    await incoming.play();
    if (token !== fadeToken) { incoming.pause(); return; }
    const startTime = performance.now();
    const duration = 650;
    const fadeIn = (now) => {
      if (token !== fadeToken) return;
      const progress = Math.min(1, (now - startTime) / duration);
      setAudioVolume(incoming, bgmVolumeLevel * progress);
      setAudioVolume(outgoing, bgmVolumeLevel * (1 - progress));
      if (progress < 1) requestAnimationFrame(fadeIn);
      else { outgoing.pause(); outgoing.currentTime = 0; }
    };
    requestAnimationFrame(fadeIn);
    [activeAudio, standbyAudio] = [standbyAudio, activeAudio];
  } catch (error) {
    showStatus("BGMを再生できませんでした。");
  }
}
async function refreshBgmForScene(scene) {
  if (!scene || !Object.prototype.hasOwnProperty.call(scene.dataset, "bgm")) return;
  const path = scene.dataset.bgm === "none" ? null : scene.dataset.bgm;
  await switchBgm(path);
}

function updateActiveScene() {
  const scenes = [...storyContent.querySelectorAll(".story-scene")];
  if (!scenes.length) return;
  const rootRect = storyScroll.getBoundingClientRect();
  const focusY = rootRect.top + rootRect.height * 0.42;
  let nearest = null;
  let nearestDistance = Infinity;
  for (const scene of scenes) {
    const rect = scene.getBoundingClientRect();
    const center = rect.top + Math.min(rect.height, rootRect.height) * 0.35;
    const distance = Math.abs(center - focusY);
    if (distance < nearestDistance) { nearestDistance = distance; nearest = scene; }
  }
  if (!nearest || nearest.dataset.sceneId === activeSceneId) return;
  activeSceneId = nearest.dataset.sceneId;
  setBackground(nearest.dataset.background);
  refreshBgmForScene(nearest);
}

function updateProgress() {
  const max = storyScroll.scrollHeight - storyScroll.clientHeight;
  const ratio = max > 0 ? storyScroll.scrollTop / max : 0;
  progressBar.style.width = `${Math.max(0, Math.min(100, ratio * 100))}%`;
}

function initNavigation() {
  // URLに未知のIDが指定された場合は先頭話に正規化する。
  if (requestedId !== currentEpisode.id) {
    history.replaceState(null, "", `reader.html?episode=${encodeURIComponent(currentEpisode.id)}`);
  }
  $(".back-to-toc").href = tocPath;
  $(".return-to-toc-bottom").href = tocPath;
}

async function init() {
  initNavigation();
  bgmVolumeLevel = Number(bgmVolume.value) / 100;
  setAudioVolume(audioOne, 0);
  setAudioVolume(audioTwo, 0);

  try {
    const response = await fetch(currentEpisode.file, { cache: "no-cache" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const story = await response.json();
    renderStory(story);
    const firstScene = storyContent.querySelector(".story-scene");
    if (firstScene) {
      setBackground(firstScene.dataset.background);
      activeSceneId = firstScene.dataset.sceneId;
      refreshBgmForScene(firstScene);
    }
  } catch (error) {
    storyContent.innerHTML = "";
    const message = document.createElement("p");
    message.className = "loading-message error-message";
    message.textContent = "本文を読み込めませんでした。時間をおいて、もう一度お試しください。";
    storyContent.append(message);
    showStatus("エピソードデータの読み込みに失敗しました。");
  }

  storyScroll.addEventListener("scroll", () => {
    updateProgress();
    requestAnimationFrame(updateActiveScene);
  }, { passive: true });
  window.addEventListener("resize", updateActiveScene);
  updateProgress();

  shadeSelect.addEventListener("change", () => setShade(shadeSelect.value, { fromControl: true }));
  $("#immersiveReturn").addEventListener("click", () => leaveImmersiveMode(true));

  bgmToggle.addEventListener("click", async () => {
    bgmEnabled = !bgmEnabled;
    bgmToggle.setAttribute("aria-pressed", String(bgmEnabled));
    bgmToggle.textContent = bgmEnabled ? "♫ BGM ON" : "♫ BGM OFF";
    bgmToggle.classList.toggle("is-on", bgmEnabled);
    if (bgmEnabled && activeBgmPath) await switchBgm(activeBgmPath);
    if (!bgmEnabled) {
      fadeToken += 1;
      for (const audio of [audioOne, audioTwo]) { audio.pause(); audio.currentTime = 0; setAudioVolume(audio, 0); }
    }
  });

  bgmVolume.addEventListener("input", () => {
    bgmVolumeLevel = Number(bgmVolume.value) / 100;
    bgmVolumeValue.value = `${bgmVolume.value}%`;
    if (bgmEnabled && !activeAudio.paused) setAudioVolume(activeAudio, bgmVolumeLevel);
  });

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-tip]");
    if (trigger) openTips(trigger.dataset.tip);
  });
  $("#tipsSheetClose").addEventListener("click", closeTips);
  tipsBackdrop.addEventListener("click", closeTips);
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeTips(); });

  shadeSelect.value = "50";
  setShade(50);
}

init();
