/* Multi-page Sunday School app — The Journey of Faith: God’s words to Abram */

const PAGES = ["home", "worship", "story", "verse", "game", "copy"];

const STORY = [
  {
    title: "神呼召亚伯兰",
    img: "assets/new-story-1.png?v=20270102a",
    alt: "亚伯兰和撒莱抬头听神说话",
    bubble: "往我所要指示你的地去。",
    lines: [
      "神对亚伯兰说：离开本地、本族、父家。",
      "往我所要指示你的地去。",
      "我必赐福给你，地上的万族都要因你得福。",
    ],
    ask: "抬头看看：「神在对我说话。」",
    words: ["亚伯兰", "呼召"],
    teacher:
      "创世记 12:1-3。神先说话，再带路。重点：神呼召亚伯兰离开熟悉的地方，并应许赐福。不要展开咒诅的细节。",
  },
  {
    title: "亚伯兰出发",
    img: "assets/new-story-2.png?v=20270102a",
    alt: "亚伯兰一家离开家乡",
    bubble: "我们跟着神出发。",
    lines: [
      "亚伯兰不知道前面的路。",
      "他却相信神的话，带着家人出发。",
      "信心就是听神的话，跟着祂走。",
    ],
    ask: "一起踏步：「我们跟着神出发！」",
    words: ["出发", "相信"],
    teacher:
      "创世记 12:4。神没有先给地图。重点：亚伯兰信神，就迈出第一步。可问：去没去过的地方，你会害怕吗？",
  },
  {
    title: "神应许这地",
    img: "assets/new-story-3.png?v=20270102a",
    alt: "亚伯兰和撒莱站在山上观看应许之地",
    bubble: "你举目观看。",
    lines: [
      "亚伯兰来到神指示的地方。",
      "神说：你举目向四周观看。",
      "凡你所看见的地，我都要赐给你的后裔。",
    ],
    ask: "张开双手：「神应许的地好大！」",
    words: ["应许", "土地"],
    teacher:
      "创世记 12:7；13:14-17。轻轻带过与罗得分开，不要讲争闹。重点：神说话算数，祂把看见的地应许给亚伯兰。",
  },
  {
    title: "看天上的星",
    img: "assets/new-story-4.png?v=20270102a",
    alt: "亚伯兰在夜里观看满天星星",
    bubble: "你不要惧怕。",
    lines: [
      "亚伯兰还没有儿子，心里忧虑。",
      "神说：你不要惧怕，我是你的盾牌。",
      "你向天观看，数算众星。你的后裔也要这样多。",
    ],
    ask: "用手指点星星：「一颗、两颗，好多星！」",
    words: ["星星", "相信"],
    teacher:
      "创世记 15:1-6。亚伯兰信耶和华。不要讲献祭和冒烟的细节，免得吓到孩子。重点：神安慰他，亚伯兰就相信。",
  },
  {
    title: "新名字亚伯拉罕",
    img: "assets/new-story-5.png?v=20270102a",
    alt: "年老的亚伯拉罕和撒拉站在营地里",
    bubble: "你要作多国的父。",
    lines: [
      "神又对亚伯兰说：我是全能的神。",
      "你的名字不再叫亚伯兰，要叫亚伯拉罕。",
      "地上的万族都要因你得福。",
    ],
    ask: "一起说：「亚伯拉罕相信神！」",
    words: ["亚伯拉罕", "赐福"],
    teacher:
      "创世记 17:1-8。只讲改名和应许。重点：神给新名字，表示祂的应许不会改变。",
  },
  {
    title: "我们学到什么",
    img: "assets/new-lesson.png",
    alt: "小朋友走在信心的路上",
    bubble: "",
    lines: [
      "亚伯兰听神的话，就出发。",
      "他看应许的地，也看天上的星。",
      "胜了世界的，就是我们的信心。",
    ],
    ask: "一起说金句：「胜了世界的，就是我们的信心。」",
    words: ["金句", "信心"],
    teacher:
      "这是故事里的小结。请孩子用自己的话说：神呼召、亚伯兰相信、神赐福。金句是约翰一书 5:4。",
  },
];

const WORD_DETAILS = {
  亚伯兰: {
    title: "亚伯兰",
    body: "亚伯兰后来叫亚伯拉罕。神呼召他离开家乡，他因着信就跟着神走。",
  },
  呼召: {
    title: "呼召",
    body: "呼召就是神对人说话，请他跟着自己走。神呼召亚伯兰离开熟悉的地方。",
  },
  出发: {
    title: "出发",
    body: "出发就是迈出第一步。亚伯兰相信神的应许，就带着家人出发。",
  },
  相信: {
    title: "相信",
    body: "相信就是把神的话当真。亚伯兰看不见前面的路，仍相信神会带领。",
  },
  应许: {
    title: "应许",
    body: "应许就是神说了就算数的话。神应许赐福亚伯兰，也赐福地上的万族。",
  },
  土地: {
    title: "土地",
    body: "神叫亚伯兰举目观看，并把他所看见的地应许给他的后裔。",
  },
  星星: {
    title: "星星",
    body: "神叫亚伯兰数天上的星。神说，他的后裔也要像星星那样多。",
  },
  亚伯拉罕: {
    title: "亚伯拉罕",
    body: "神给亚伯兰一个新名字：亚伯拉罕，意思是多国的父。神的应许没有改变。",
  },
  赐福: {
    title: "赐福",
    body: "赐福就是神把好处给人。神赐福亚伯拉罕，也要让地上的万族得福。",
  },
  金句: {
    title: "金句",
    body: "金句是要记住的圣经话语。今天的金句是：胜了世界的，就是我们的信心。",
  },
  信心: {
    title: "信心",
    body: "信心就是相信神，跟着祂走。亚伯兰因着信出发，我们也要因信耶稣往前走。",
  },
};

const MATCH_PAIRS = [
  { id: "call", a: "亚伯兰", b: "听神呼召", ok: "亚伯兰听神的呼召！", hint: "💡 提示：亚伯兰 ❤️ 听神呼召" },
  { id: "go", a: "出发", b: "跟着神走", ok: "亚伯兰相信神，就出发！", hint: "💡 提示：出发 ❤️ 跟着神走" },
  { id: "land", a: "应许", b: "赐下土地", ok: "神应许把地赐给亚伯兰！", hint: "💡 提示：应许 ❤️ 赐下土地" },
  { id: "stars", a: "星星", b: "后裔很多", ok: "神说后裔要像星星那样多！", hint: "💡 提示：星星 ❤️ 后裔很多" },
  { id: "name", a: "亚伯拉罕", b: "新名字", ok: "神给亚伯兰新名字：亚伯拉罕！", hint: "💡 提示：亚伯拉罕 ❤️ 新名字" },
  { id: "verse", a: "金句", b: "我们的信心", ok: "胜了世界的，就是我们的信心！", hint: "💡 提示：金句 ❤️ 我们的信心" },
];

const VERSE_LEVELS = {
  young: {
    label: "啓幼級 · 1–6岁",
    zh: "「胜了世界的，就是我们的信心。」",
    zhShort: "胜了世界的就是我们的信心",
    en: "“Our faith has won the battle for us.”",
    ref: "——约翰一书五 4—— · 1 John 5:4",
    refShort: "约翰一书 5:4",
    homeEyebrow: "本周课程 · 亚伯兰的信心 · 约翰一书 5:4",
    explain1:
      "亚伯兰听神的话就出发，因着信得到神的应许（约翰一书五 4）。",
    explain2: "我们信耶稣，信心就帮助我们胜过害怕。",
    path: ["胜", "了", "世", "界", "的", "就", "是", "我", "们", "的", "信", "心"],
    decoys: ["你", "吗", "火", "鸟", "跑", "看"],
    audio: [
      "assets/audio/verse-young-zh.mp3",
      "assets/audio/verse-young-en.mp3",
      "assets/audio/verse-young-ref-zh.mp3",
      "assets/audio/verse-young-ref-en.mp3",
    ],
    completeSfx: "assets/audio/sfx-complete-young.mp3",
  },
  older: {
    label: "初小級 · 7–8岁",
    zh: "「因为凡从神生的，就胜过世界；使我们胜了世界的，就是我们的信心。」",
    zhShort: "因为凡从神生的，就胜过世界；使我们胜了世界的，就是我们的信心",
    en: "“That's because everyone who is a child of God has won the battle over the world. Our faith has won the battle for us.”",
    ref: "——约翰一书五 4—— · 1 John 5:4",
    refShort: "约翰一书 5:4",
    homeEyebrow: "本周课程 · 亚伯兰的信心 · 约翰一书 5:4",
    explain1:
      "教材金句：「因为凡从神生的，就胜过世界；使我们胜了世界的，就是我们的信心。」（约翰一书五 4）。",
    explain2: "属神的孩子不是靠自己刚强，而是靠信耶稣胜过世界。",
    path: ["因", "为", "凡", "从", "神", "生", "的", "就", "胜", "过", "世", "界", "使", "我", "们", "胜", "了", "世", "界", "的", "就", "是", "我", "们", "的", "信", "心"],
    decoys: ["你", "吗", "火", "鸟", "跑", "看"],
    audio: [
      "assets/audio/verse-older-zh.mp3",
      "assets/audio/verse-older-en.mp3",
      "assets/audio/verse-older-ref-zh.mp3",
      "assets/audio/verse-older-ref-en.mp3",
    ],
    completeSfx: "assets/audio/sfx-complete-older.mp3",
  },
};

let verseLevel = "young";
try {
  const saved = sessionStorage.getItem("verseLevel");
  if (saved === "young" || saved === "older") verseLevel = saved;
} catch (_) {
  /* ignore */
}

function getVerse() {
  return VERSE_LEVELS[verseLevel] || VERSE_LEVELS.young;
}

function currentPathAnswer() {
  return getVerse().path;
}

function currentPathDecoys() {
  return getVerse().decoys;
}

function setVerseLevel(level) {
  if (!VERSE_LEVELS[level]) return;
  verseLevel = level;
  try {
    sessionStorage.setItem("verseLevel", level);
  } catch (_) {
    /* ignore */
  }
  applyVerseLevel();
  if (document.getElementById("page-verse")?.classList.contains("is-active")) {
    setupPathGame();
  }
}

function applyVerseLevel() {
  const v = getVerse();
  document.querySelectorAll(".level-btn").forEach((btn) => {
    btn.classList.toggle("is-on", btn.dataset.level === verseLevel);
  });

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText("home-eyebrow", v.homeEyebrow);
  setText("home-verse-card", v.zhShort);
  setText("verse-zh", v.zh);
  setText("verse-en", v.en);
  setText("verse-ref", v.ref);
  setText("verse-explain-1", v.explain1);
  setText("verse-explain-2", v.explain2);
  setText("copy-zh", v.zh);
  setText("copy-en", v.en);
  setText("copy-ref", v.ref);
  setText("bible-gem-verse", v.zh);
}

document.body.addEventListener("click", (e) => {
  const btn = e.target.closest(".level-btn");
  if (!btn) return;
  e.preventDefault();
  setVerseLevel(btn.dataset.level);
});

/* ---------- routing ---------- */
const nav = document.getElementById("site-nav");
const navToggle = document.getElementById("nav-toggle");

function showPage(name) {
  if (!PAGES.includes(name)) name = "home";

  if (typeof stopKidsAudio === "function") stopKidsAudio();

  document.querySelectorAll(".page").forEach((page) => {
    const active = page.dataset.page === name;
    page.classList.toggle("is-active", active);
    page.hidden = !active;
  });

  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.nav === name);
  });

  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.toggle("is-storybook", name === "story");
  closeSectionMenu();
  closePrayerPop();
  if (name !== "story") hideBibleGem();
  window.scrollTo({ top: 0, behavior: "instant" in document.documentElement.style ? "instant" : "auto" });

  if (name === "worship") setupWorship();
  else stopWorshipVideo();

  if (name === "story") renderStory();
  if (name === "verse") setupPathGame();
  if (name === "game") setupGameHub();
}

function pageFromHash() {
  const hash = (location.hash || "#home").replace("#", "");
  if (hash === "quiz") return "game";
  return PAGES.includes(hash) ? hash : "home";
}

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

document.body.addEventListener("click", (e) => {
  const link = e.target.closest("[data-nav]");
  if (!link) return;
  e.preventDefault();
  const name = link.dataset.nav;
  location.hash = name;
  showPage(name);
});

window.addEventListener("hashchange", () => showPage(pageFromHash()));

/* ---------- worship ---------- */
const WORSHIP_SONGS = [
  {
    id: "_AEfTT4Etow",
    title: "美好的创造",
    hint: "拍手唱歌",
    embedTitle: "【美好的創造 Beautifully Made】敬拜MV - 讚美之泉兒童敬拜讚美 (10)",
    lyrics: [
      "请看影片，一起唱。",
      "神创造了我，我要欢喜赞美。",
    ],
  },
  {
    id: "0MWwOBy-zzY",
    title: "不动摇的信心",
    hint: "刚强壮胆",
    embedTitle: "【不動搖的信心 Unshakeable Faith】敬拜MV - 讚美之泉兒童敬拜讚美 (12)",
    lyrics: [
      "请看影片，一起唱。",
      "神的应许不改变，我们要坚定相信。",
    ],
  },
  {
    id: "KH7FTAeHSj4",
    title: "太阳出来了",
    hint: "微笑赞美",
    embedTitle: "【太陽出來了 The Sun Is Shining Now】敬拜MV - 讚美之泉兒童敬拜讚美 (12)",
    lyrics: [
      "请看影片，一起唱。",
      "耶稣爱我们，心里可以欢喜。",
    ],
  },
];

let worshipIndex = 0;
const worshipPicks = document.getElementById("worship-picks");
const worshipIframe = document.getElementById("worship-iframe");
const worshipLyrics = document.getElementById("worship-lyrics");
const worshipTitle = document.getElementById("worship-title");
const worshipPrev = document.getElementById("worship-prev");
const worshipNext = document.getElementById("worship-next");

const worshipFrame = document.getElementById("worship-frame");
const worshipFullscreenBtn = document.getElementById("worship-fullscreen");
const worshipYtOpen = document.getElementById("worship-yt-open");
const worshipYtThumb = document.getElementById("worship-yt-thumb");
const worshipOpenNote = document.getElementById("worship-open-note");

function canEmbedYoutube() {
  return location.protocol === "http:" || location.protocol === "https:";
}

function youtubeWatchUrl(videoId) {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

function youtubeThumbUrl(videoId) {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

function worshipEmbedUrl(videoId, autoplay = false) {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    fs: "1",
    controls: "1",
    enablejsapi: "1",
    autoplay: autoplay ? "1" : "0",
  });
  if (canEmbedYoutube() && location.origin && location.origin !== "null") {
    params.set("origin", location.origin);
  }
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

function isVideoFullscreen() {
  const el = document.fullscreenElement || document.webkitFullscreenElement;
  return el === worshipFrame || el === worshipIframe;
}

function bindWorshipLinks(song) {
  const watch = youtubeWatchUrl(song.id);
  if (worshipYtOpen) {
    worshipYtOpen.href = watch;
    worshipYtOpen.setAttribute("aria-label", `在 YouTube 播放 ${song.title}`);
  }
  if (worshipYtThumb) {
    worshipYtThumb.src = youtubeThumbUrl(song.id);
    worshipYtThumb.alt = song.title;
  }
}

function openWorshipOnYoutube() {
  const song = WORSHIP_SONGS[worshipIndex];
  if (!song) return;
  window.open(youtubeWatchUrl(song.id), "_blank", "noopener,noreferrer");
}

function loadWorshipVideo(autoplay) {
  const song = WORSHIP_SONGS[worshipIndex];
  if (!song) return;
  bindWorshipLinks(song);

  const embed = canEmbedYoutube();
  if (worshipOpenNote) worshipOpenNote.hidden = embed;
  if (worshipYtOpen) worshipYtOpen.hidden = embed;
  if (worshipIframe) worshipIframe.hidden = !embed;
  if (worshipFrame) worshipFrame.classList.toggle("is-youtube-open", !embed);
  if (worshipFullscreenBtn) {
    worshipFullscreenBtn.textContent = embed ? "全屏播放" : "在 YouTube 打开";
  }

  if (!embed) {
    if (worshipIframe) worshipIframe.removeAttribute("src");
    return;
  }

  worshipIframe.setAttribute("allowfullscreen", "");
  worshipIframe.allowFullscreen = true;
  worshipIframe.setAttribute(
    "allow",
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
  );
  worshipIframe.title = song.embedTitle;
  worshipIframe.src = worshipEmbedUrl(song.id, autoplay);
}

async function enterVideoFullscreen() {
  if (!canEmbedYoutube()) {
    openWorshipOnYoutube();
    return;
  }
  if (isVideoFullscreen()) return;
  const target = worshipIframe || worshipFrame;
  try {
    if (target.requestFullscreen) await target.requestFullscreen();
    else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen();
  } catch (_) {
    if (worshipFrame && worshipFrame.requestFullscreen) {
      try {
        await worshipFrame.requestFullscreen();
      } catch (err) {
        /* browser blocked fullscreen */
      }
    }
  }
}

function stopWorshipVideo() {
  if (worshipIframe) {
    worshipIframe.removeAttribute("src");
  }
  if (isVideoFullscreen()) {
    if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  }
}

function renderWorshipSong(index) {
  const song = WORSHIP_SONGS[index];
  if (!song || !worshipIframe || !worshipLyrics) return;
  worshipIndex = index;
  loadWorshipVideo(isVideoFullscreen());
  if (worshipTitle) worshipTitle.textContent = `${index + 1}. ${song.title}`;

  worshipLyrics.innerHTML = song.lyrics
    .map((line) => (line ? `<p>${line}</p>` : '<p class="worship-lyrics__gap" aria-hidden="true"></p>'))
    .join("");

  [...worshipPicks.querySelectorAll(".worship-pick")].forEach((btn, i) => {
    const on = i === index;
    btn.classList.toggle("is-on", on);
    btn.setAttribute("aria-selected", String(on));
    btn.tabIndex = on ? 0 : -1;
  });

  const atStart = index === 0;
  const atEnd = index === WORSHIP_SONGS.length - 1;
  if (worshipPrev) worshipPrev.disabled = atStart;
  if (worshipNext) worshipNext.textContent = atEnd ? "下一页：故事" : "下一首 →";
}

function setupWorship() {
  if (!worshipPicks) return;
  if (!worshipPicks.childElementCount) {
    WORSHIP_SONGS.forEach((song, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "worship-pick";
      btn.setAttribute("role", "tab");
      btn.innerHTML = `<strong>${i + 1}. ${song.title}</strong><em>${song.hint}</em>`;
      btn.addEventListener("click", () => renderWorshipSong(i));
      worshipPicks.appendChild(btn);
    });
  }
  renderWorshipSong(worshipIndex);
}

function worshipNextAction() {
  if (worshipIndex < WORSHIP_SONGS.length - 1) renderWorshipSong(worshipIndex + 1);
  else {
    location.hash = "story";
    showPage("story");
  }
}

function worshipPrevAction() {
  if (worshipIndex > 0) renderWorshipSong(worshipIndex - 1);
}

if (worshipPrev) worshipPrev.addEventListener("click", worshipPrevAction);
if (worshipNext) worshipNext.addEventListener("click", worshipNextAction);
if (worshipFullscreenBtn) {
  worshipFullscreenBtn.addEventListener("click", () => {
    enterVideoFullscreen();
  });
}

/* ---------- story ---------- */
let storyIndex = 0;
let flipping = false;
const storyTitle = document.getElementById("story-title");
const storyLabel = document.getElementById("story-step-label");
const storyImg = document.getElementById("story-img");
const storyText = document.getElementById("story-text");
const storyAsk = document.getElementById("story-ask");
const teacherTipBody = document.getElementById("teacher-tip-body");
const storyPrev = document.getElementById("story-prev");
const storyNext = document.getElementById("story-next");
const storyPrevBtn = document.getElementById("story-prev-btn");
const storyNextBtn = document.getElementById("story-next-btn");
const flipbookFrame = document.getElementById("flipbook-frame");
const flipDots = document.getElementById("flip-dots");
const storyPageLeft = document.getElementById("story-page-left");
const storyPageRight = document.getElementById("story-page-right");
const storyWords = document.getElementById("story-words");
const storyWordDetail = document.getElementById("story-word-detail");
const bakScroll = document.getElementById("bak-scroll");
const storyReadHint = document.getElementById("story-read-hint");
let storyTextOpen = false;

function fillStoryContent(item) {
  if (storyTitle) storyTitle.textContent = item.title;
  if (storyLabel) storyLabel.textContent = `第 ${storyIndex + 1} 页 / 共 ${STORY.length} 页`;
  storyImg.src = item.img;
  storyImg.alt = item.alt;
  if (storyPageLeft) storyPageLeft.textContent = `${storyIndex + 1} / ${STORY.length}`;
  if (storyPageRight) storyPageRight.textContent = "";

  const bubble = item.bubble
    ? `<p class="story-bubble">${item.bubble}</p>`
    : "";
  storyText.innerHTML =
    bubble + item.lines.map((line) => `<p class="story-line">${line}</p>`).join("");

  if (item.ask) {
    storyAsk.hidden = false;
    storyAsk.textContent = item.ask;
  } else {
    storyAsk.hidden = true;
    storyAsk.textContent = "";
  }

  if (teacherTipBody) teacherTipBody.textContent = item.teacher || "";

  if (storyWords) {
    const words = item.words || [];
    storyWords.hidden = words.length === 0;
    storyWords.innerHTML = words
      .map((word) => `<button type="button" class="word-chip" data-word="${word}">${word}</button>`)
      .join("");
  }
  if (storyWordDetail) {
    storyWordDetail.hidden = true;
    storyWordDetail.textContent = "";
  }

  const atStart = storyIndex === 0;
  const atEnd = storyIndex === STORY.length - 1;
  storyPrev.disabled = atStart;
  if (storyPrevBtn) storyPrevBtn.disabled = atStart;
  if (storyNextBtn) storyNextBtn.textContent = atEnd ? "圣经宝石 →" : "下一页 →";
  storyNext.setAttribute("aria-label", atEnd ? "打开圣经宝石" : "下一页");
}

function setStoryTextOpen(open) {
  storyTextOpen = open;
  if (bakScroll) bakScroll.hidden = !open;
  if (storyBookBtn) storyBookBtn.setAttribute("aria-pressed", String(open));
  if (storyReadHint) storyReadHint.hidden = open;
  document.body.classList.toggle("is-reading", open);
}

function renderStory() {
  fillStoryContent(STORY[storyIndex]);
  setStoryTextOpen(storyTextOpen);
}

function buildFlipDots() {}

function goStory(nextIndex, dir = "next") {
  if (flipping) return;
  if (nextIndex < 0 || nextIndex >= STORY.length) return;
  if (nextIndex === storyIndex) return;

  flipping = true;
  const direction = nextIndex > storyIndex ? "next" : "prev";
  const animDir = dir === "auto" ? direction : dir;

  flipbookFrame.classList.remove("is-flip-next", "is-flip-prev");
  void flipbookFrame.offsetWidth;
  flipbookFrame.classList.add(animDir === "next" ? "is-flip-next" : "is-flip-prev");

  const mid = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 280;
  window.setTimeout(() => {
    storyIndex = nextIndex;
    fillStoryContent(STORY[storyIndex]);
  }, mid);

  window.setTimeout(() => {
    flipbookFrame.classList.remove("is-flip-next", "is-flip-prev");
    flipping = false;
  }, mid + 320);
}

function storyNextAction() {
  if (storyIndex < STORY.length - 1) goStory(storyIndex + 1, "next");
  else showBibleGem();
}

function storyPrevAction() {
  if (storyIndex > 0) goStory(storyIndex - 1, "prev");
}

storyPrev.addEventListener("click", storyPrevAction);
storyNext.addEventListener("click", storyNextAction);
if (storyPrevBtn) storyPrevBtn.addEventListener("click", storyPrevAction);
if (storyNextBtn) storyNextBtn.addEventListener("click", storyNextAction);

const sectionMenu = document.getElementById("section-menu");
const floatMenuBtn = document.getElementById("float-menu");
const storyMenuBtn = document.getElementById("story-menu-btn");
const sectionMenuClose = document.getElementById("section-menu-close");
const storyBookBtn = document.getElementById("story-book-btn");
const prayerPop = document.getElementById("prayer-pop");
const prayerPopClose = document.getElementById("prayer-pop-close");
const openPrayerBtn = document.getElementById("open-prayer");
const bibleGem = document.getElementById("bible-gem");
const bibleGemClose = document.getElementById("bible-gem-close");
const bibleGemContinue = document.getElementById("bible-gem-continue");
const bibleGemVerse = document.getElementById("bible-gem-verse");

function openSectionMenu() {
  if (!sectionMenu) return;
  sectionMenu.hidden = false;
}

function closeSectionMenu() {
  if (!sectionMenu) return;
  sectionMenu.hidden = true;
}

function openPrayerPop() {
  closeSectionMenu();
  if (prayerPop) prayerPop.hidden = false;
}

function closePrayerPop() {
  if (prayerPop) prayerPop.hidden = true;
}

function showBibleGem() {
  if (!bibleGem) return;
  if (bibleGemVerse) bibleGemVerse.textContent = getVerse().zh;
  bibleGem.hidden = false;
}

function hideBibleGem() {
  if (!bibleGem) return;
  bibleGem.hidden = true;
}

if (floatMenuBtn) floatMenuBtn.addEventListener("click", openSectionMenu);
if (storyMenuBtn) storyMenuBtn.addEventListener("click", openSectionMenu);
if (sectionMenuClose) sectionMenuClose.addEventListener("click", closeSectionMenu);
if (sectionMenu) {
  sectionMenu.addEventListener("click", (e) => {
    if (e.target === sectionMenu) closeSectionMenu();
  });
}
if (storyBookBtn) {
  storyBookBtn.addEventListener("click", () => setStoryTextOpen(!storyTextOpen));
}
if (openPrayerBtn) openPrayerBtn.addEventListener("click", openPrayerPop);
if (prayerPopClose) prayerPopClose.addEventListener("click", closePrayerPop);
if (prayerPop) {
  prayerPop.addEventListener("click", (e) => {
    if (e.target === prayerPop) closePrayerPop();
  });
}
if (bibleGemClose) bibleGemClose.addEventListener("click", hideBibleGem);
if (bibleGemContinue) {
  bibleGemContinue.addEventListener("click", () => {
    hideBibleGem();
    location.hash = "verse";
    showPage("verse");
  });
}

let touchX = null;
flipbookFrame.addEventListener(
  "touchstart",
  (e) => {
    touchX = e.changedTouches[0].clientX;
  },
  { passive: true }
);
flipbookFrame.addEventListener(
  "touchend",
  (e) => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 50) return;
    if (dx < 0) storyNextAction();
    else storyPrevAction();
  },
  { passive: true }
);

document.addEventListener("keydown", (e) => {
  const storyPage = document.getElementById("page-story");
  if (!storyPage || !storyPage.classList.contains("is-active")) return;
  if (e.key === "ArrowRight") {
    e.preventDefault();
    storyNextAction();
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    storyPrevAction();
  }
});

buildFlipDots();

/* ---------- verse speech + path ---------- */
const speakBtn = document.getElementById("speak-verse");
const pathTrail = document.getElementById("path-trail");
const pathBuild = document.getElementById("path-build");
const pathFeedback = document.getElementById("path-feedback");
const pathUndo = document.getElementById("path-undo");
const pathReset = document.getElementById("path-reset");

let pathPicked = [];
let pathTiles = [];

/* Pre-recorded gentle kid-friendly neural audio only (no adult browser TTS) */
const CHAR_AUDIO = {
  因: "assets/audio/char-yin.mp3",
  为: "assets/audio/char-wei.mp3",
  凡: "assets/audio/char-fan.mp3",
  从: "assets/audio/char-cong.mp3",
  神: "assets/audio/char-shen.mp3",
  生: "assets/audio/char-sheng.mp3",
  的: "assets/audio/char-de.mp3",
  就: "assets/audio/char-jiu.mp3",
  胜: "assets/audio/char-shengwin.mp3",
  过: "assets/audio/char-guo.mp3",
  世: "assets/audio/char-shi.mp3",
  界: "assets/audio/char-jie.mp3",
  使: "assets/audio/char-shi2.mp3",
  我: "assets/audio/char-wo.mp3",
  们: "assets/audio/char-men.mp3",
  了: "assets/audio/char-le.mp3",
  是: "assets/audio/char-shi3.mp3",
  信: "assets/audio/char-xin2.mp3",
  心: "assets/audio/char-xin.mp3",
  你: "assets/audio/char-ni.mp3",
  吗: "assets/audio/char-ma.mp3",
  火: "assets/audio/char-fire.mp3",
  鸟: "assets/audio/char-niao.mp3",
  跑: "assets/audio/char-pao.mp3",
  看: "assets/audio/char-kan.mp3",
};

const SFX_OK = "assets/audio/sfx-ok.mp3";
const SFX_NO = "assets/audio/sfx-no.mp3";

const WORD_AUDIO = {
  亚伯兰: "assets/audio/word-yabolan.mp3",
  呼召: "assets/audio/word-huzhao.mp3",
  出发: "assets/audio/word-chufa.mp3",
  相信: "assets/audio/word-xiangxin.mp3",
  应许: "assets/audio/word-yingxu.mp3",
  土地: "assets/audio/word-tudi.mp3",
  星星: "assets/audio/word-xingxing.mp3",
  亚伯拉罕: "assets/audio/word-yabolahan.mp3",
  赐福: "assets/audio/word-cifu.mp3",
  金句: "assets/audio/word-jinju.mp3",
  信心: "assets/audio/word-xinxin.mp3",
};

let kidsAudioPlayer = null;
let kidsAudioToken = 0;

function stopKidsAudio() {
  kidsAudioToken += 1;
  if (kidsAudioPlayer) {
    kidsAudioPlayer.onended = null;
    kidsAudioPlayer.onerror = null;
    try {
      kidsAudioPlayer.pause();
    } catch (_) {
      /* ignore */
    }
    kidsAudioPlayer = null;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function playKidsSrc(src, onEnded) {
  const token = kidsAudioToken;
  const audio = new Audio(src);
  kidsAudioPlayer = audio;
  audio.onended = () => {
    if (token !== kidsAudioToken) return;
    kidsAudioPlayer = null;
    if (onEnded) onEnded();
  };
  audio.onerror = () => {
    if (token !== kidsAudioToken) return;
    kidsAudioPlayer = null;
    if (onEnded) onEnded();
  };
  audio.play().catch(() => {
    if (token !== kidsAudioToken) return;
    kidsAudioPlayer = null;
    if (onEnded) onEnded();
  });
}

function playKidsSequence(srcs) {
  stopKidsAudio();
  let i = 0;
  const playNext = () => {
    if (i >= srcs.length) return;
    const src = srcs[i];
    i += 1;
    playKidsSrc(src, playNext);
  };
  playNext();
}

function speakVerseKids() {
  playKidsSequence(getVerse().audio);
}

function playAnswerFeedback(ok) {
  stopKidsAudio();
  playKidsSrc(ok ? SFX_OK : SFX_NO);
}

function playCharThenFeedback(char, ok, complete = false) {
  const charSrc = CHAR_AUDIO[char];
  const sfx = !ok ? SFX_NO : complete ? getVerse().completeSfx : SFX_OK;
  if (charSrc) playKidsSequence([charSrc, sfx]);
  else {
    stopKidsAudio();
    playKidsSrc(sfx);
  }
}

speakBtn.addEventListener("click", () => {
  speakVerseKids();
});

const speakCopyBtn = document.getElementById("speak-copy");
if (speakCopyBtn) {
  speakCopyBtn.addEventListener("click", () => {
    speakVerseKids();
  });
}

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderPathBuild() {
  pathBuild.textContent = pathPicked.length ? pathPicked.join("") : "请开始点字 →";
}

function showPathFeedback(ok, msg) {
  pathFeedback.hidden = false;
  pathFeedback.textContent = msg;
  pathFeedback.className = `path-game__feedback ${ok ? "is-ok" : "is-no"}`;
}

function onPathChipClick(tile) {
  const answer = currentPathAnswer();
  if (tile.used || pathPicked.length >= answer.length) return;
  const nextExpected = answer[pathPicked.length];
  if (tile.char !== nextExpected) {
    playCharThenFeedback(tile.char, false);
    tile.btn.classList.add("is-wrong");
    showPathFeedback(false, tile.decoy ? "这是小陷阱！找正确的字～" : "顺序不对，再看看～");
    setTimeout(() => tile.btn.classList.remove("is-wrong"), 400);
    return;
  }
  const willComplete = pathPicked.length + 1 === answer.length;
  playCharThenFeedback(tile.char, true, willComplete);
  tile.used = true;
  tile.btn.classList.add("is-used");
  tile.btn.disabled = true;
  pathPicked.push(tile.char);
  renderPathBuild();
  if (willComplete) {
    showPathFeedback(true, `太棒了！${getVerse().zh}`);
  } else {
    showPathFeedback(true, "对！继续往前走～");
  }
}

function setupPathGame() {
  pathPicked = [];
  pathFeedback.hidden = true;
  pathFeedback.textContent = "";
  renderPathBuild();
  const pool = [
    ...currentPathAnswer().map((char) => ({ char, decoy: false })),
    ...currentPathDecoys().map((char) => ({ char, decoy: true })),
  ];
  pathTiles = shuffle(pool).map((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `path-chip${item.decoy ? " is-decoy" : ""}`;
    btn.textContent = item.char;
    const tile = { ...item, btn, used: false };
    btn.addEventListener("click", () => onPathChipClick(tile));
    return tile;
  });
  pathTrail.innerHTML = "";
  pathTiles.forEach((tile) => pathTrail.appendChild(tile.btn));
}

pathUndo.addEventListener("click", () => {
  if (!pathPicked.length) return;
  const removed = pathPicked.pop();
  for (let i = pathTiles.length - 1; i >= 0; i -= 1) {
    const tile = pathTiles[i];
    if (tile.used && tile.char === removed) {
      tile.used = false;
      tile.btn.disabled = false;
      tile.btn.classList.remove("is-used", "is-wrong");
      break;
    }
  }
  renderPathBuild();
  pathFeedback.hidden = true;
});

pathReset.addEventListener("click", setupPathGame);

/* ---------- words ---------- */
function speakWordKids(key) {
  const src = WORD_AUDIO[key];
  if (!src) return;
  stopKidsAudio();
  playKidsSrc(src);
}

document.body.addEventListener("click", (e) => {
  const btn = e.target.closest(".story-words .word-chip");
  if (!btn) return;
  document.querySelectorAll(".story-words .word-chip").forEach((el) => el.classList.remove("is-on"));
  btn.classList.add("is-on");
  const key = btn.dataset.word;
  const detail = WORD_DETAILS[key];
  if (detail && storyWordDetail) {
    storyWordDetail.hidden = false;
    storyWordDetail.textContent = `${detail.title}：${detail.body}`;
  }
  speakWordKids(key);
});

/* ---------- Matching pairs (Wordwall-style) ---------- */
const matchPanel = document.getElementById("match-panel");
const matchResult = document.getElementById("match-result");
const matchGrid = document.getElementById("match-grid");
const matchCount = document.getElementById("match-count");
const matchBar = document.getElementById("match-bar");
const matchBadge = document.getElementById("match-badge");
const matchFeedback = document.getElementById("match-feedback");
const matchRestart = document.getElementById("match-restart");
const matchHint = document.getElementById("match-hint");
const matchResultTitle = document.getElementById("match-result-title");
const matchResultScore = document.getElementById("match-result-score");

let matchDone = 0;
let matchLocked = false;
let matchPicked = [];
let matchCards = [];

function updateMatchProgress() {
  matchCount.textContent = `已配 ${matchDone} / ${MATCH_PAIRS.length} 对`;
  matchBar.style.width = `${(matchDone / MATCH_PAIRS.length) * 100}%`;
}

function showMatchFeedback(ok, msg, kind) {
  matchFeedback.hidden = false;
  matchFeedback.textContent = msg;
  const tone = kind || (ok ? "is-ok" : "is-no");
  matchFeedback.className = `match-feedback ${tone}`;
}

function clearMatchHints() {
  matchCards.forEach((card) => card.btn.classList.remove("is-hint"));
}

function showMatchHint() {
  if (matchLocked || matchDone >= MATCH_PAIRS.length) return;

  clearMatchHints();

  let targetPairId = null;
  if (matchPicked.length === 1) {
    targetPairId = matchPicked[0].pairId;
  } else {
    const leftover = MATCH_PAIRS.filter((pair) =>
      matchCards.some((card) => card.pairId === pair.id && !card.matched)
    );
    if (!leftover.length) return;
    targetPairId = leftover[Math.floor(Math.random() * leftover.length)].id;
  }

  const pairCards = matchCards.filter((card) => card.pairId === targetPairId && !card.matched);
  pairCards.forEach((card) => card.btn.classList.add("is-hint"));
  const pair = MATCH_PAIRS.find((p) => p.id === targetPairId);
  showMatchFeedback(true, pair ? pair.hint : "💡 看看会闪的两张～", "is-hint");
  matchBadge.textContent = "这两张是一对哦～";
}

function showMatchResult() {
  matchPanel.hidden = true;
  matchResult.hidden = false;
  matchResultScore.textContent = `配成了 ${MATCH_PAIRS.length} 对！`;
  matchResultTitle.textContent = "超级棒！";
  playAnswerFeedback(true);
}

function onMatchCardClick(card) {
  if (matchLocked || card.matched || card.btn.classList.contains("is-picked")) return;
  if (matchPicked.length >= 2) return;

  clearMatchHints();
  card.btn.classList.add("is-picked");
  matchPicked.push(card);

  if (matchPicked.length === 1) {
    matchBadge.textContent = "再点一张配对～";
    return;
  }

  matchLocked = true;
  const [first, second] = matchPicked;
  const ok = first.pairId === second.pairId;
  if (ok) {
    first.matched = true;
    second.matched = true;
    first.btn.classList.add("is-matched");
    second.btn.classList.add("is-matched");
    first.btn.classList.remove("is-picked");
    second.btn.classList.remove("is-picked");
    first.btn.disabled = true;
    second.btn.disabled = true;
    matchDone += 1;
    updateMatchProgress();
    const pair = MATCH_PAIRS.find((p) => p.id === first.pairId);
    playAnswerFeedback(true);
    showMatchFeedback(true, `⭐ ${pair ? pair.ok : "配对成功！"}`);
    matchBadge.textContent = matchDone >= MATCH_PAIRS.length ? "全部配好了！" : "全班一起找：下一对？";
    matchPicked = [];
    matchLocked = false;
    if (matchDone >= MATCH_PAIRS.length) {
      if (matchHint) matchHint.disabled = true;
      window.setTimeout(showMatchResult, 700);
    }
  } else {
    playAnswerFeedback(false);
    showMatchFeedback(false, "💪 不是一对，再看看～");
    first.btn.classList.add("is-wrong");
    second.btn.classList.add("is-wrong");
    window.setTimeout(() => {
      first.btn.classList.remove("is-picked", "is-wrong");
      second.btn.classList.remove("is-picked", "is-wrong");
      matchPicked = [];
      matchLocked = false;
      matchBadge.textContent = "全班一起找：哪两张是一对？";
      matchFeedback.hidden = true;
    }, 700);
  }
}

function renderMatch() {
  stopKidsAudio();
  matchDone = 0;
  matchLocked = false;
  matchPicked = [];
  matchPanel.hidden = false;
  matchResult.hidden = true;
  matchFeedback.hidden = true;
  matchFeedback.textContent = "";
  matchBadge.textContent = "全班一起找：哪两张是一对？";
  if (matchHint) matchHint.disabled = false;
  updateMatchProgress();

  const pool = [];
  MATCH_PAIRS.forEach((pair) => {
    pool.push({ pairId: pair.id, text: pair.a });
    pool.push({ pairId: pair.id, text: pair.b });
  });
  matchCards = shuffle(pool).map((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "match-card";
    btn.textContent = item.text;
    const card = { ...item, btn, matched: false };
    btn.addEventListener("click", () => onMatchCardClick(card));
    return card;
  });
  matchGrid.innerHTML = "";
  matchCards.forEach((card) => matchGrid.appendChild(card.btn));
}

if (matchRestart) matchRestart.addEventListener("click", renderMatch);
if (matchHint) matchHint.addEventListener("click", showMatchHint);

/* ---------- Superbook-style games ---------- */
const SEARCH_WORDS = ["信心", "星星", "应许", "出发"];
const SEARCH_SIZE = 8;
const SEARCH_FILL = ["天", "地", "山", "人", "家", "光", "云", "石", "门", "爱"];
const TRIVIA = [
  { q: "神呼召谁离开家乡？", answers: ["亚伯兰", "歌利亚", "法老"], ok: 0 },
  { q: "亚伯兰为什么出发？", answers: ["他相信神", "他想看热闹", "他迷路了"], ok: 0 },
  { q: "神叫亚伯兰观看什么？", answers: ["应许的地", "高塔", "大船"], ok: 0 },
  { q: "神叫亚伯兰数天上的什么？", answers: ["星星", "砖头", "羊"], ok: 0 },
  { q: "金句说：胜了世界的，就是我们的____。", answers: ["信心", "刀剑", "高塔"], ok: 0 },
];

const gamePicks = document.getElementById("game-picks");
const gameSearch = document.getElementById("game-search");
const gameTrivia = document.getElementById("game-trivia");
const gameScramble = document.getElementById("game-scramble");
const gameBack = document.getElementById("game-back");
const searchGrid = document.getElementById("search-grid");
const searchWordList = document.getElementById("search-word-list");
const searchFeedback = document.getElementById("search-feedback");
const searchReset = document.getElementById("search-reset");
const triviaCount = document.getElementById("trivia-count");
const triviaQuestion = document.getElementById("trivia-question");
const triviaAnswers = document.getElementById("trivia-answers");
const triviaFeedback = document.getElementById("trivia-feedback");
const scrambleBuild = document.getElementById("scramble-build");
const scrambleTrail = document.getElementById("scramble-trail");
const scrambleFeedback = document.getElementById("scramble-feedback");
const scrambleReset = document.getElementById("scramble-reset");

let searchCells = [];
let searchFound = [];
let searchStart = null;
let triviaIndex = 0;
let triviaScore = 0;
let scramblePicked = [];
let scrambleTiles = [];

function setupGameHub() {
  if (gamePicks) gamePicks.hidden = false;
  if (gameSearch) gameSearch.hidden = true;
  if (gameTrivia) gameTrivia.hidden = true;
  if (gameScramble) gameScramble.hidden = true;
  if (gameBack) gameBack.hidden = true;
}

function openGame(name) {
  if (gamePicks) gamePicks.hidden = true;
  if (gameSearch) gameSearch.hidden = name !== "search";
  if (gameTrivia) gameTrivia.hidden = name !== "trivia";
  if (gameScramble) gameScramble.hidden = name !== "scramble";
  if (gameBack) gameBack.hidden = false;
  if (name === "search") setupWordSearch();
  if (name === "trivia") setupTrivia();
  if (name === "scramble") setupScramble();
}

function randomFillChar() {
  return SEARCH_FILL[Math.floor(Math.random() * SEARCH_FILL.length)];
}

function setupWordSearch() {
  searchFound = [];
  searchStart = null;
  const grid = Array.from({ length: SEARCH_SIZE }, () => Array(SEARCH_SIZE).fill(""));
  SEARCH_WORDS.forEach((word) => {
    const chars = [...word];
    let placed = false;
    for (let tries = 0; tries < 80 && !placed; tries += 1) {
      const horizontal = Math.random() > 0.5;
      const row = Math.floor(Math.random() * SEARCH_SIZE);
      const col = Math.floor(Math.random() * SEARCH_SIZE);
      const endRow = horizontal ? row : row + chars.length - 1;
      const endCol = horizontal ? col + chars.length - 1 : col;
      if (endRow >= SEARCH_SIZE || endCol >= SEARCH_SIZE) continue;
      let fits = true;
      chars.forEach((ch, i) => {
        const r = horizontal ? row : row + i;
        const c = horizontal ? col + i : col;
        if (grid[r][c] && grid[r][c] !== ch) fits = false;
      });
      if (!fits) continue;
      chars.forEach((ch, i) => {
        const r = horizontal ? row : row + i;
        const c = horizontal ? col + i : col;
        grid[r][c] = ch;
      });
      placed = true;
    }
  });
  searchCells = [];
  if (searchGrid) searchGrid.innerHTML = "";
  for (let r = 0; r < SEARCH_SIZE; r += 1) {
    for (let c = 0; c < SEARCH_SIZE; c += 1) {
      if (!grid[r][c]) grid[r][c] = randomFillChar();
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-cell";
      btn.textContent = grid[r][c];
      btn.dataset.row = String(r);
      btn.dataset.col = String(c);
      btn.addEventListener("click", () => onSearchCell(btn));
      searchCells.push(btn);
      if (searchGrid) searchGrid.appendChild(btn);
    }
  }
  renderSearchWords();
  if (searchFeedback) searchFeedback.hidden = true;
}

function renderSearchWords() {
  if (!searchWordList) return;
  searchWordList.innerHTML = SEARCH_WORDS.map((word) => {
    const found = searchFound.includes(word);
    return `<span class="${found ? "is-found" : ""}">${word}</span>`;
  }).join("");
}

function cellsBetween(a, b) {
  const r1 = Number(a.dataset.row);
  const c1 = Number(a.dataset.col);
  const r2 = Number(b.dataset.row);
  const c2 = Number(b.dataset.col);
  if (r1 !== r2 && c1 !== c2) return [];
  const cells = [];
  if (r1 === r2) {
    const start = Math.min(c1, c2);
    const end = Math.max(c1, c2);
    for (let c = start; c <= end; c += 1) {
      cells.push(searchCells.find((cell) => Number(cell.dataset.row) === r1 && Number(cell.dataset.col) === c));
    }
    if (c1 > c2) cells.reverse();
  } else {
    const start = Math.min(r1, r2);
    const end = Math.max(r1, r2);
    for (let r = start; r <= end; r += 1) {
      cells.push(searchCells.find((cell) => Number(cell.dataset.row) === r && Number(cell.dataset.col) === c1));
    }
    if (r1 > r2) cells.reverse();
  }
  return cells.filter(Boolean);
}

function onSearchCell(btn) {
  searchCells.forEach((cell) => cell.classList.remove("is-pick"));
  if (!searchStart) {
    searchStart = btn;
    btn.classList.add("is-pick");
    return;
  }
  const path = cellsBetween(searchStart, btn);
  const text = path.map((cell) => cell.textContent).join("");
  const reverse = [...text].reverse().join("");
  const hit = SEARCH_WORDS.find((word) => word === text || word === reverse);
  if (hit && !searchFound.includes(hit)) {
    searchFound.push(hit);
    path.forEach((cell) => cell.classList.add("is-found"));
    if (searchFeedback) {
      searchFeedback.hidden = false;
      searchFeedback.className = "game-feedback is-ok";
      searchFeedback.textContent = `找到了：${hit}`;
    }
    playAnswerFeedback(true);
    renderSearchWords();
    if (searchFound.length === SEARCH_WORDS.length && searchFeedback) {
      searchFeedback.textContent = "全部找到了！真棒！";
    }
  } else {
    if (searchFeedback) {
      searchFeedback.hidden = false;
      searchFeedback.className = "game-feedback is-no";
      searchFeedback.textContent = "还不是今天的词语，再试一次。";
    }
    playAnswerFeedback(false);
  }
  searchStart = null;
}

function setupTrivia() {
  triviaIndex = 0;
  triviaScore = 0;
  renderTrivia();
}

function renderTrivia() {
  const item = TRIVIA[triviaIndex];
  if (!item) {
    if (triviaCount) triviaCount.textContent = "问答完成";
    if (triviaQuestion) triviaQuestion.textContent = `答对 ${triviaScore} / ${TRIVIA.length} 题`;
    if (triviaAnswers) triviaAnswers.innerHTML = "";
    if (triviaFeedback) {
      triviaFeedback.hidden = false;
      triviaFeedback.className = "game-feedback is-ok";
      triviaFeedback.textContent = "胜了世界的，就是我们的信心！";
    }
    return;
  }
  if (triviaCount) triviaCount.textContent = `第 ${triviaIndex + 1} 题 / 共 ${TRIVIA.length} 题`;
  if (triviaQuestion) triviaQuestion.textContent = item.q;
  if (triviaFeedback) triviaFeedback.hidden = true;
  if (!triviaAnswers) return;
  triviaAnswers.innerHTML = "";
  item.answers.forEach((answer, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "trivia-answer";
    btn.textContent = answer;
    btn.addEventListener("click", () => {
      const ok = i === item.ok;
      if (ok) triviaScore += 1;
      playAnswerFeedback(ok);
      if (triviaFeedback) {
        triviaFeedback.hidden = false;
        triviaFeedback.className = `game-feedback ${ok ? "is-ok" : "is-no"}`;
        triviaFeedback.textContent = ok ? "答对了！" : `再想想，答案是：${item.answers[item.ok]}`;
      }
      window.setTimeout(() => {
        triviaIndex += 1;
        renderTrivia();
      }, 900);
    });
    triviaAnswers.appendChild(btn);
  });
}

function setupScramble() {
  scramblePicked = [];
  if (scrambleFeedback) scrambleFeedback.hidden = true;
  if (scrambleBuild) scrambleBuild.textContent = "请开始点字 →";
  const answer = getVerse().path;
  scrambleTiles = shuffle(answer.map((char, i) => ({ char, id: `${char}-${i}` }))).map((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "path-chip";
    btn.textContent = item.char;
    const tile = { ...item, btn, used: false };
    btn.addEventListener("click", () => onScrambleChip(tile));
    return tile;
  });
  if (scrambleTrail) {
    scrambleTrail.innerHTML = "";
    scrambleTiles.forEach((tile) => scrambleTrail.appendChild(tile.btn));
  }
}

function onScrambleChip(tile) {
  const answer = getVerse().path;
  if (tile.used || scramblePicked.length >= answer.length) return;
  const nextExpected = answer[scramblePicked.length];
  if (tile.char !== nextExpected) {
    playCharThenFeedback(tile.char, false);
    tile.btn.classList.add("is-wrong");
    if (scrambleFeedback) {
      scrambleFeedback.hidden = false;
      scrambleFeedback.className = "game-feedback is-no";
      scrambleFeedback.textContent = "顺序不对，再看看～";
    }
    window.setTimeout(() => tile.btn.classList.remove("is-wrong"), 400);
    return;
  }
  playCharThenFeedback(tile.char, true, scramblePicked.length + 1 === answer.length);
  tile.used = true;
  tile.btn.classList.add("is-used");
  tile.btn.disabled = true;
  scramblePicked.push(tile.char);
  if (scrambleBuild) scrambleBuild.textContent = scramblePicked.join("");
  if (scrambleFeedback) {
    scrambleFeedback.hidden = false;
    scrambleFeedback.className = "game-feedback is-ok";
    scrambleFeedback.textContent =
      scramblePicked.length === answer.length ? `太棒了！${getVerse().zh}` : "对！继续～";
  }
}

if (gamePicks) {
  gamePicks.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-game]");
    if (!btn) return;
    openGame(btn.dataset.game);
  });
}
if (gameBack) gameBack.addEventListener("click", setupGameHub);
if (searchReset) searchReset.addEventListener("click", setupWordSearch);
if (scrambleReset) scrambleReset.addEventListener("click", setupScramble);

/* ---------- boot ---------- */
applyVerseLevel();
setupPathGame();
showPage(pageFromHash());

/* ---------- fullscreen / projector ---------- */
const fsBtn = document.getElementById("btn-fullscreen");
const fsExit = document.getElementById("fs-exit");
const fsLabel = fsBtn.querySelector(".btn-fullscreen__label");
let projectorFallback = false;

function isFullscreen() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}

function syncFullscreenUI() {
  const videoOn = typeof isVideoFullscreen === "function" && isVideoFullscreen();
  const on = (isFullscreen() && !videoOn) || projectorFallback;
  document.body.classList.toggle("is-projector", on);
  fsBtn.setAttribute("aria-pressed", String(on || videoOn));
  fsLabel.textContent = on || videoOn ? "退出全屏" : "全屏";
  fsExit.hidden = !on;
  fsExit.textContent = projectorFallback && !isFullscreen() ? "退出放大" : "退出全屏 · Esc";
}

async function enterFullscreen() {
  const root = document.documentElement;
  try {
    if (root.requestFullscreen) await root.requestFullscreen();
    else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
    else projectorFallback = true;
  } catch (_) {
    projectorFallback = true;
  }
  syncFullscreenUI();
}

async function exitFullscreen() {
  projectorFallback = false;
  try {
    if (isFullscreen()) {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
  } catch (_) {
    /* ignore */
  }
  syncFullscreenUI();
}

async function toggleFullscreen() {
  if (isFullscreen() || projectorFallback) await exitFullscreen();
  else await enterFullscreen();
}

fsBtn.addEventListener("click", toggleFullscreen);
fsExit.addEventListener("click", exitFullscreen);

document.addEventListener("fullscreenchange", () => {
  if (!isFullscreen()) projectorFallback = false;
  syncFullscreenUI();
});
document.addEventListener("webkitfullscreenchange", () => {
  if (!isFullscreen()) projectorFallback = false;
  syncFullscreenUI();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (projectorFallback) exitFullscreen();
    return;
  }
  if (e.key === "f" || e.key === "F") {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    e.preventDefault();
    if (isFullscreen() || projectorFallback) {
      exitFullscreen();
      return;
    }
    const worshipPage = document.getElementById("page-worship");
    if (worshipPage && worshipPage.classList.contains("is-active")) enterVideoFullscreen();
    else toggleFullscreen();
  }
});
