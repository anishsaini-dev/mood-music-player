const moods = {
  happy: [
    { name: "Happy Song 1", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { name: "Happy Song 2", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" }
  ],
  sad: [
    { name: "Sad Song 1", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
    { name: "Sad Song 2", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" }
  ],
  energetic: [
    { name: "Energetic Song 1", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
    { name: "Energetic Song 2", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" }
  ],
  relaxed: [
    { name: "Relaxed Song 1", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
    { name: "Relaxed Song 2", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" }
  ]
};

let currentMood = null;
let currentSongIndex = 0;

const body = document.body;
const moodTitle = document.getElementById("mood-title");
const playlistEl = document.getElementById("playlist");
const audioEl = document.getElementById("audio");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

document.querySelectorAll('.mood-selector button').forEach(btn => {
  btn.addEventListener('click', () => {
    currentMood = btn.getAttribute('data-mood');
    body.className = currentMood;
    moodTitle.textContent = `${btn.textContent} Playlist`;
    loadPlaylist(currentMood);
    playSong(0);
  });
});

function loadPlaylist(mood) {
  playlistEl.innerHTML = '';
  moods[mood].forEach((song, idx) => {
    const li = document.createElement('li');
    li.textContent = song.name;
    li.addEventListener('click', () => playSong(idx));
    playlistEl.appendChild(li);
  });
}

function playSong(idx) {
  if (!currentMood) return;
  currentSongIndex = idx;
  audioEl.src = moods[currentMood][idx].src;
  audioEl.play();
  highlightSong(idx);
  // Save last played
  localStorage.setItem('lastMood', currentMood);
  localStorage.setItem('lastSongIndex', idx);
}

function highlightSong(idx) {
  Array.from(playlistEl.children).forEach((li, i) => {
    li.style.background = i === idx ? "#ffe259" : "";
  });
}

prevBtn.onclick = () => {
  if (!currentMood) return;
  let idx = (currentSongIndex - 1 + moods[currentMood].length) % moods[currentMood].length;
  playSong(idx);
};

nextBtn.onclick = () => {
  if (!currentMood) return;
  let idx = (currentSongIndex + 1) % moods[currentMood].length;
  playSong(idx);
};

// Load last played on refresh
window.onload = () => {
  let lastMood = localStorage.getItem('lastMood');
  let lastSongIndex = localStorage.getItem('lastSongIndex');
  if (lastMood && moods[lastMood]) {
    currentMood = lastMood;
    body.className = currentMood;
    moodTitle.textContent = `${document.querySelector(`[data-mood="${lastMood}"]`).textContent} Playlist`;
    loadPlaylist(currentMood);
    playSong(Number(lastSongIndex));
  }
};