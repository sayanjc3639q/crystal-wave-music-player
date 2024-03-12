const audio = document.getElementById("audioPlayer");
const coverImg = document.getElementById("coverImg");
const heroCoverImg = document.getElementById("heroCoverImg");
const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");
const playPauseBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const seekBar = document.getElementById("seekBar");
const currentTimeEl = document.getElementById("currentTime");
const totalDurationEl = document.getElementById("totalDuration");
const volumeBar = document.getElementById("volumeBar");
const muteBtn = document.getElementById("muteBtn");
const playlistList = document.getElementById("playlistList");
const searchInput = document.getElementById("searchInput");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");
const trackCountBadge = document.getElementById("trackCountBadge");
const navAllBtn = document.getElementById("navAllBtn");
const navLikedBtn = document.getElementById("navLikedBtn");

let currentIdx = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let showLikedOnly = false;
let likedIds = JSON.parse(localStorage.getItem("crystal_wave_likes") || "[]");

function loadTrack(idx) {
  const track = TRACKS[idx];
  currentIdx = idx;
  audio.src = track.src;
  coverImg.src = track.cover;
  heroCoverImg.src = track.cover;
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

function nextTrack() {
  const next = (currentIdx + 1) % TRACKS.length;
  loadTrack(next);
  playTrack();
  renderPlaylist(searchInput.value);
}

function prevTrack() {
  const prev = (currentIdx - 1 + TRACKS.length) % TRACKS.length;
  loadTrack(prev);
  playTrack();
  renderPlaylist(searchInput.value);
}

playPauseBtn.addEventListener("click", function () {
  if (isPlaying) pauseTrack();
  else playTrack();
});

nextBtn.addEventListener("click", nextTrack);
prevBtn.addEventListener("click", prevTrack);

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

audio.addEventListener("loadedmetadata", function () {
  seekBar.value = 0;
  currentTimeEl.innerText = "0:00";
  totalDurationEl.innerText = formatTime(audio.duration);
});

seekBar.addEventListener("input", function () {
  if (audio.duration) {
    audio.currentTime = (seekBar.value / 100) * audio.duration;
  }
});

// Volume & localStorage persistence
const savedVolume = localStorage.getItem("crystal_wave_volume");
if (savedVolume !== null) {
  volumeBar.value = savedVolume;
}
audio.volume = parseFloat(volumeBar.value);

volumeBar.addEventListener("input", function () {
  audio.volume = parseFloat(volumeBar.value);
  audio.muted = audio.volume === 0;
  muteBtn.innerText = audio.muted ? "Muted" : "Vol";
});

volumeBar.addEventListener("change", function () {
  localStorage.setItem("crystal_wave_volume", volumeBar.value);
});

muteBtn.addEventListener("click", function () {
  audio.muted = !audio.muted;
  muteBtn.innerText = audio.muted ? "Muted" : "Vol";
});

// Render Spotify-style track rows
function renderPlaylist(filterText) {
  const query = (filterText || "").trim().toLowerCase();
  playlistList.innerHTML = "";
  let visibleCount = 0;

  TRACKS.forEach(function (track, idx) {
    if (showLikedOnly && likedIds.indexOf(track.id) === -1) return;
    if (
      query &&
      !track.title.toLowerCase().includes(query) &&
      !track.artist.toLowerCase().includes(query)
    ) {
      return;
    }

    visibleCount++;
    const isLiked = likedIds.indexOf(track.id) !== -1;
    const li = document.createElement("li");
    li.className = "playlist-item" + (idx === currentIdx ? " active" : "");

    const numEl = document.createElement("span");
    numEl.className = "track-num";
    numEl.innerText = visibleCount;

    const trackCell = document.createElement("div");
    trackCell.className = "track-cell";
    trackCell.innerHTML =
      '<img src="' + track.cover + '" alt="" class="track-thumb">' +
      '<div>' +
      '<div class="playlist-item-title">' + track.title + "</div>" +
      '<div class="playlist-item-artist">' + track.artist + "</div>" +
      "</div>";

    const likeBtn = document.createElement("button");
    likeBtn.className = "like-btn" + (isLiked ? " liked" : "");
    likeBtn.innerText = isLiked ? "Liked" : "Like";
    likeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      const pos = likedIds.indexOf(track.id);
      if (pos === -1) likedIds.push(track.id);
      else likedIds.splice(pos, 1);
      localStorage.setItem("crystal_wave_likes", JSON.stringify(likedIds));
      renderPlaylist(searchInput.value);
    });

    const durEl = document.createElement("span");
    durEl.className = "playlist-item-artist";
    durEl.innerText = track.duration;

    li.appendChild(numEl);
    li.appendChild(trackCell);
    li.appendChild(likeBtn);
    li.appendChild(durEl);

    li.addEventListener("click", function () {
      loadTrack(idx);
      playTrack();
      renderPlaylist(searchInput.value);
    });

    playlistList.appendChild(li);
  });

  if (visibleCount === 0) {
    const empty = document.createElement("li");
    empty.className = "playlist-item-artist";
    empty.style.padding = "14px";
    empty.innerText = showLikedOnly ? "No liked songs yet." : "No matching tracks found.";
    playlistList.appendChild(empty);
  }

  trackCountBadge.innerText = visibleCount + " Tracks";
}

searchInput.addEventListener("input", function () {
  renderPlaylist(searchInput.value);
});

navAllBtn.addEventListener("click", function () {
  showLikedOnly = false;
  navAllBtn.classList.add("active");
  navLikedBtn.classList.remove("active");
  renderPlaylist(searchInput.value);
});

navLikedBtn.addEventListener("click", function () {
  showLikedOnly = true;
  navLikedBtn.classList.add("active");
  navAllBtn.classList.remove("active");
  renderPlaylist(searchInput.value);
});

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
});

// Visualizer & tab title sync
const vizBars = document.querySelectorAll("#visualizer span");
let vizTimer = null;

function startVisualizer() {
  if (vizTimer) return;
  vizTimer = setInterval(function () {
    vizBars.forEach(function (bar) {
      bar.style.height = (Math.floor(Math.random() * 14) + 4) + "px";
    });
  }, 150);
}

function stopVisualizer() {
  clearInterval(vizTimer);
  vizTimer = null;
  vizBars.forEach(function (bar) {
    bar.style.height = "5px";
  });
}

audio.addEventListener("play", function () {
  startVisualizer();
  coverImg.classList.add("playing");
  document.title = TRACKS[currentIdx].title + " - Crystal Wave";
});

audio.addEventListener("pause", function () {
  stopVisualizer();
  coverImg.classList.remove("playing");
  document.title = "Crystal Wave - Music Player";
});

audio.addEventListener("ended", stopVisualizer);

document.addEventListener("keydown", function (e) {
  if (document.activeElement === searchInput) return;
  if (e.code === "Space") {
    e.preventDefault();
    if (isPlaying) pauseTrack();
    else playTrack();
  } else if (e.code === "ArrowRight") {
    nextTrack();
  } else if (e.code === "ArrowLeft") {
    prevTrack();
  }
});

loadTrack(0);
renderPlaylist("");
