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
