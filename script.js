// ---------------- Playlist data ----------------
// Only 3 real audio files ship with this project, so tracks share them.
const songs = [
  { title: "Hate That I Made You Love Me", artist: "Ariana Grande", file: "songs/1.mp3", cover: "covers/1.jpg" },
  { title: "Reflections", artist: "Neighbourhood", file: "songs/2.mp3", cover: "covers/2.png" },
  { title: "Summertime Sadness", artist: "Lana Del Rey", file: "songs/4.mp3", cover: "covers/3.jpg" },
  { title: "The Hills", artist: "The Weeknd", file: "songs/5.mp3", cover: "covers/4.jpg" },
  { title: "Blinding Lights", artist: "The Weeknd", file: "songs/6.mp3", cover: "covers/5.jpg" },
  { title: "Lush Life", artist: "Zara Larsson", file: "songs/3.mp3", cover: "covers/6.jpg" },
  { title: "Midnight Sky", artist: "Miley Cyrus", file: "songs/7.mp3", cover: "covers/7.jpg" },
  { title: "1,2,3", artist: "Sofia reyes ft. Jason derulo and Dela Ghetto", file: "songs/8.mp3", cover: "covers/8.jpg" },
  { title: "Stuck with you", artist: "Ariana grande ft. Justin bieber", file: "songs/9.mp3", cover: "covers/9.png" },
   { title: "Hate That I Made You Love Me", artist: "Ariana Grande", file: "songs/1.mp3", cover: "covers/1.jpg" },
  { title: "Reflections", artist: "Neighbourhood", file: "songs/2.mp3", cover: "covers/2.png" },
  { title: "Summertime Sadness", artist: "Lana Del Rey", file: "songs/4.mp3", cover: "covers/3.jpg" },
  { title: "The Hills", artist: "The Weeknd", file: "songs/5.mp3", cover: "covers/4.jpg" },
  { title: "Blinding Lights", artist: "The Weeknd", file: "songs/6.mp3", cover: "covers/5.jpg" },
  { title: "Lush Life", artist: "Zara Larsson", file: "songs/3.mp3", cover: "covers/6.jpg" },
  { title: "Midnight Sky", artist: "Miley Cyrus", file: "songs/7.mp3", cover: "covers/7.jpg" },
  { title: "1,2,3", artist: "Sofia reyes ft. Jason derulo and Dela Ghetto", file: "songs/8.mp3", cover: "covers/8.jpg" },
  { title: "Stuck with you", artist: "Ariana grande ft. Justin bieber", file: "songs/9.mp3", cover: "covers/9.png" },
  
];

// ---------------- Elements ----------------
const songItemsEl = document.getElementById("songItems");
const npCover = document.getElementById("npCover");
const npTitle = document.getElementById("npTitle");
const npArtist = document.getElementById("npArtist");
const discWrap = document.getElementById("discWrap");

const heroPlayBtn = document.getElementById("heroPlayBtn");
const heroPlayIcon = document.getElementById("heroPlayIcon");

const barCover = document.getElementById("barCover");
const barTitle = document.getElementById("barTitle");
const barArtist = document.getElementById("barArtist");
const gif = document.getElementById("gif");

const masterplayBtn = document.getElementById("masterplayBtn");
const masterplay = document.getElementById("masterplay");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const progressBar = document.getElementById("myprogressbar");
const curTimeEl = document.getElementById("curTime");
const durTimeEl = document.getElementById("durTime");
const volumeBar = document.getElementById("volumeBar");

// ---------------- State ----------------
const audio = new Audio();
let currentIndex = -1;
let isSeeking = false;

const PLAY_ICON = "play-icon-white.svg";
const PAUSE_ICON = "pause-button-icon-white.svg";

// ---------------- Build playlist rows ----------------
songs.forEach((song, i) => {
  const row = document.createElement("div");
  row.className = "songitem";
  row.dataset.index = i;

  row.innerHTML = `
    <img class="cover-thumb" src="${song.cover}" alt="">
    <div class="song-meta">
      <span class="songname">${song.title}</span>
      <span class="songartist">${song.artist}</span>
    </div>
    <span class="songlistplay">
      <button class="itemplaybtn" aria-label="Play ${song.title}">
        <img src="${PLAY_ICON}" alt="">
      </button>
    </span>
  `;

  row.addEventListener("click", () => {
    if (currentIndex === i) {
      togglePlay();
    } else {
      loadSong(i);
      playSong();
    }
  });

  songItemsEl.appendChild(row);
});

const rows = Array.from(document.querySelectorAll(".songitem"));

// ---------------- Core functions ----------------
function formatTime(seconds) {
  if (!isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

function loadSong(index) {
  currentIndex = index;
  const song = songs[index];

  audio.src = song.file;

  npCover.src = song.cover;
  npTitle.textContent = song.title;
  npArtist.textContent = song.artist;

  barCover.src = song.cover;
  barTitle.textContent = song.title;
  barArtist.textContent = song.artist;

  rows.forEach((row) => row.classList.toggle("active", Number(row.dataset.index) === index));
  updateRowIcons();

  progressBar.value = 0;
  curTimeEl.textContent = "0:00";
  durTimeEl.textContent = "0:00";
}

function playSong() {
  if (currentIndex === -1) {
    loadSong(0);
  }
  audio.play();
  setPlayingUI(true);
}

function pauseSong() {
  audio.pause();
  setPlayingUI(false);
}

function togglePlay() {
  if (currentIndex === -1) {
    loadSong(0);
    playSong();
    return;
  }
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
}

function setPlayingUI(playing) {
  const icon = playing ? PAUSE_ICON : PLAY_ICON;
  masterplay.src = icon;
  heroPlayIcon.src = icon;
  gif.classList.toggle("visible", playing);
  discWrap.classList.toggle("playing", playing);
  updateRowIcons();
}

function updateRowIcons() {
  rows.forEach((row) => {
    const idx = Number(row.dataset.index);
    const img = row.querySelector(".itemplaybtn img");
    const playingThis = idx === currentIndex && !audio.paused;
    img.src = playingThis ? PAUSE_ICON : PLAY_ICON;
  });
}

function nextSong() {
  const next = currentIndex === -1 ? 0 : (currentIndex + 1) % songs.length;
  loadSong(next);
  playSong();
}

function prevSong() {
  if (currentIndex === -1) {
    loadSong(0);
    playSong();
    return;
  }
  const prev = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(prev);
  playSong();
}

// ---------------- Event wiring ----------------
masterplayBtn.addEventListener("click", togglePlay);
heroPlayBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

audio.addEventListener("play", () => setPlayingUI(true));
audio.addEventListener("pause", () => setPlayingUI(false));

audio.addEventListener("timeupdate", () => {
  if (isSeeking || !audio.duration) return;
  const progress = (audio.currentTime / audio.duration) * 100;
  progressBar.value = progress;
  curTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
  durTimeEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("ended", () => {
  nextSong();
});

progressBar.addEventListener("input", () => {
  isSeeking = true;
  curTimeEl.textContent = formatTime((progressBar.value / 100) * (audio.duration || 0));
});

progressBar.addEventListener("change", () => {
  if (audio.duration) {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
  }
  isSeeking = false;
});

volumeBar.addEventListener("input", () => {
  audio.volume = volumeBar.value / 100;
});

// Initial state
audio.volume = volumeBar.value / 100;
loadSong(0);
