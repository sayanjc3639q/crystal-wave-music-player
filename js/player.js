const audio = document.getElementById("audioPlayer");
const coverImg = document.getElementById("coverImg");
const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");

let currentIdx = 0;

function loadTrack(idx) {
  const track = TRACKS[idx];
  currentIdx = idx;
  audio.src = track.src;
  coverImg.src = track.cover;
  trackTitle.innerText = track.title;
  trackArtist.innerText = track.artist;
}

loadTrack(0);
