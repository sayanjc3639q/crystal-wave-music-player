const audio = document.getElementById("audioPlayer");
const coverImg = document.getElementById("coverImg");
const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");
const playPauseBtn = document.getElementById("playPauseBtn");

let currentIdx = 0;
let isPlaying = false;

function loadTrack(idx) {
  const track = TRACKS[idx];
  currentIdx = idx;
  audio.src = track.src;
  coverImg.src = track.cover;
  trackTitle.innerText = track.title;
  trackArtist.innerText = track.artist;
}

function playTrack() {
  audio.play();
  isPlaying = true;
  playPauseBtn.innerText = "Pause";
}

function pauseTrack() {
  audio.pause();
  isPlaying = false;
  playPauseBtn.innerText = "Play";
}

playPauseBtn.addEventListener("click", function () {
  if (isPlaying) {
    pauseTrack();
  } else {
    playTrack();
  }
});

loadTrack(0);

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function nextTrack() {
  const next = (currentIdx + 1) % TRACKS.length;
  loadTrack(next);
  playTrack();
}

function prevTrack() {
  const prev = (currentIdx - 1 + TRACKS.length) % TRACKS.length;
  loadTrack(prev);
  playTrack();
}

nextBtn.addEventListener("click", nextTrack);
prevBtn.addEventListener("click", prevTrack);

const seekBar = document.getElementById("seekBar");
const currentTimeEl = document.getElementById("currentTime");
const totalDurationEl = document.getElementById("totalDuration");

function formatTime(secs) {
  if (isNaN(secs)) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return m + ":" + (s < 10 ? "0" + s : s);
}

audio.addEventListener("timeupdate", function () {
  if (audio.duration) {
    seekBar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.innerText = formatTime(audio.currentTime);
    totalDurationEl.innerText = formatTime(audio.duration);
  }
});

seekBar.addEventListener("input", function () {
  if (audio.duration) {
    audio.currentTime = (seekBar.value / 100) * audio.duration;
  }
});

const volumeBar = document.getElementById("volumeBar");
const muteBtn = document.getElementById("muteBtn");

audio.volume = parseFloat(volumeBar.value);

volumeBar.addEventListener("input", function () {
  audio.volume = parseFloat(volumeBar.value);
  audio.muted = audio.volume === 0;
  muteBtn.innerText = audio.muted ? "Muted" : "Vol";
});

muteBtn.addEventListener("click", function () {
  audio.muted = !audio.muted;
  muteBtn.innerText = audio.muted ? "Muted" : "Vol";
});

const playlistList = document.getElementById("playlistList");

function renderPlaylist(filterText) {
  const query = (filterText || "").toLowerCase();
  playlistList.innerHTML = "";

  TRACKS.forEach(function (track, idx) {
    if (
      query &&
      !track.title.toLowerCase().includes(query) &&
      !track.artist.toLowerCase().includes(query)
    ) {
      return;
    }

    const li = document.createElement("li");
    li.className = "playlist-item" + (idx === currentIdx ? " active" : "");

    const info = document.createElement("div");
    info.innerHTML =
      '<div class="playlist-item-title">' + track.title + "</div>" +
      '<div class="playlist-item-artist">' + track.artist + "</div>";

    const dur = document.createElement("span");
    dur.className = "playlist-item-artist";
    dur.innerText = track.duration;

    li.appendChild(info);
    li.appendChild(dur);
    li.addEventListener("click", function () {
      loadTrack(idx);
      playTrack();
      renderPlaylist(document.getElementById("searchInput").value);
    });

    playlistList.appendChild(li);
  });
}

renderPlaylist("");

const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", function () {
  renderPlaylist(searchInput.value);
});

const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");

let isShuffle = false;
let isRepeat = false;

shuffleBtn.addEventListener("click", function () {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle("active-mode", isShuffle);
});

repeatBtn.addEventListener("click", function () {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle("active-mode", isRepeat);
});

audio.addEventListener("ended", function () {
  if (isRepeat) {
    audio.currentTime = 0;
    playTrack();
    return;
  }
  if (isShuffle) {
    let randIdx = Math.floor(Math.random() * TRACKS.length);
    if (TRACKS.length > 1 && randIdx === currentIdx) {
      randIdx = (randIdx + 1) % TRACKS.length;
    }
    loadTrack(randIdx);
    playTrack();
    renderPlaylist(searchInput.value);
    return;
  }
  nextTrack();
  renderPlaylist(searchInput.value);
});

const savedVolume = localStorage.getItem("crystal_wave_volume");
if (savedVolume !== null) {
  volumeBar.value = savedVolume;
  audio.volume = parseFloat(savedVolume);
}

volumeBar.addEventListener("change", function () {
  localStorage.setItem("crystal_wave_volume", volumeBar.value);
});

document.addEventListener("keydown", function (e) {
  if (document.activeElement === searchInput) return;
  if (e.code === "Space") {
    e.preventDefault();
    if (isPlaying) pauseTrack();
    else playTrack();
  } else if (e.code === "ArrowRight") {
    nextTrack();
    renderPlaylist(searchInput.value);
  } else if (e.code === "ArrowLeft") {
    prevTrack();
    renderPlaylist(searchInput.value);
  }
});

const vizBars = document.querySelectorAll("#visualizer span");
let vizTimer = null;

function startVisualizer() {
  if (vizTimer) return;
  vizTimer = setInterval(function () {
    vizBars.forEach(function (bar) {
      const h = Math.floor(Math.random() * 22) + 5;
      bar.style.height = h + "px";
    });
  }, 150);
}

function stopVisualizer() {
  clearInterval(vizTimer);
  vizTimer = null;
  vizBars.forEach(function (bar) {
    bar.style.height = "6px";
  });
}

audio.addEventListener("play", startVisualizer);
audio.addEventListener("pause", stopVisualizer);
audio.addEventListener("ended", stopVisualizer);

nextBtn.addEventListener("click", function () {
  renderPlaylist(searchInput ? searchInput.value : "");
});

prevBtn.addEventListener("click", function () {
  renderPlaylist(searchInput ? searchInput.value : "");
});

audio.addEventListener("loadedmetadata", function () {
  seekBar.value = 0;
  currentTimeEl.innerText = "0:00";
  totalDurationEl.innerText = formatTime(audio.duration);
});

const trackCountBadge = document.getElementById("trackCountBadge");
if (trackCountBadge) {
  trackCountBadge.innerText = TRACKS.length + " Tracks";
}

searchInput.addEventListener("input", function () {
  if (playlistList.children.length === 0) {
    const empty = document.createElement("li");
    empty.className = "playlist-item-artist";
    empty.style.padding = "12px";
    empty.innerText = "No matching tracks found.";
    playlistList.appendChild(empty);
  }
});

audio.addEventListener("play", function () {
  document.title = TRACKS[currentIdx].title + " - Crystal Wave";
});

audio.addEventListener("pause", function () {
  document.title = "Crystal Wave - Music Player";
});

audio.addEventListener("play", function () {
  coverImg.classList.add("playing");
});

audio.addEventListener("pause", function () {
  coverImg.classList.remove("playing");
});
